import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import site from '../src/_data/site.js';
import states from '../data/states.js';
import services from '../data/services.js';
import localGuides from '../data/localGuides.js';

const root = process.argv[2] || '_site';
const sample = process.argv.includes('--sample');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const xml = read('sitemap.xml');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const unique = new Set(urls);
assert.equal(unique.size, urls.length, 'Duplicate sitemap URLs');
assert(urls.length <= 50000 && Buffer.byteLength(xml) <= 52428800);
assert(read('robots.txt').includes('Sitemap: ' + site.DOMAIN + '/sitemap.xml'));
const expected = new Set(['/', '/about/', '/contact/', '/privacy-policy/', '/terms/', '/services/']);
for (const svc of services) expected.add('/services/' + svc.slug + '/');
for (const state of states) {
  expected.add('/' + state.slug + '/');
  for (const city of state.cities) expected.add('/' + state.slug + '/' + city.slug + '/');
}
assert.equal(unique.size, expected.size);
for (const route of expected) assert(unique.has(site.DOMAIN + route), route);
const titles = new Set();
const descriptions = new Set();
const serviceRoutes = new Map(services.map(s => ['/services/' + s.slug + '/', s]));
const directory = read('services/index.html');
const guide = read('llms-full.txt');
for (const [route, service] of serviceRoutes) {
  assert(directory.includes('href="' + route + '"'), 'Missing category link ' + route);
  assert(guide.includes(site.DOMAIN + route), 'Missing service guide ' + route);
  assert(service.related !== service.slug && serviceRoutes.has('/services/' + service.related + '/'), route);
}
const assets = new Set();
const linksByPage = new Map();
const cityCounties = new Map();
const countySizes = new Map();
for (const state of states) {
  for (const city of state.cities) {
    const route = '/' + state.slug + '/' + city.slug + '/';
    if (cityCounties.has(route)) continue;
    const county = state.slug + '/' + city.county;
    cityCounties.set(route, county);
    countySizes.set(county, (countySizes.get(county) || 0) + 1);
  }
}
const localInbound = new Map();
let checked = 0;
for (const url of urls) {
  const route = new URL(url).pathname;
  const file = route.slice(1) + 'index.html';
  if (sample && !fs.existsSync(path.join(root, file))) continue;
  const html = read(file);
  const links = new Set();
  for (const [,target] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"?#]*)/g)) {
    if (target !== route && expected.has(target)) links.add(target);
  }
  linksByPage.set(route, links);
  if (cityCounties.has(route) || states.some(s => '/' + s.slug + '/' === route)) {
    assert(links.has('/services/commercial-plumbing/'), url + ' missing commercial service');
    assert(html.includes('Can I get a same-day or emergency plumber in '), url + ' missing availability question');
  }
  if (cityCounties.has(route)) {
    const resource = localGuides[route.slice(1, -1)];
    if (resource) assert(html.includes(resource.url) && html.includes(resource.q), url);
    for (const target of links) {
      if (!cityCounties.has(target)) continue;
      if (cityCounties.get(target) !== cityCounties.get(route)) {
        assert.equal(target.split('/')[1], route.split('/')[1], url + ' cross-state link');
        assert(html.includes('href="' + target + '" class="nearby-link" data-directory="state"'), url + ' unmarked directory link');
        continue;
      }
      localInbound.set(target, (localInbound.get(target) || 0) + 1);
    }
  }
  assert(html.includes('rel="canonical" href="' + url + '"'), url);
  assert(!html.includes('content="noindex'), url);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert(title && !titles.has(title), url + ' missing or duplicate title');
  titles.add(title);
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(!/&amp;?#(?:39|x27);/i.test(title + description), url + ' double-escaped apostrophe');
  assert(description && !descriptions.has(description), url + ' missing or duplicate description');
  descriptions.add(description);
  assert(!/Expert Drain Pros|5-Star Reviews|Same-Day Resolution|{{\s*svc\./.test(html), url);
  const service = serviceRoutes.get(route);
  if (service) {
    assert(html.includes(service.question), url + ' missing customer question');
    assert(html.includes('href="/services/' + service.related + '/"'), url + ' missing related service');
    if (service.nextStep) {
      assert(links.has('/services/' + service.nextStep.slug + '/'), url + ' missing next step');
    }
  }
  for (const [,json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    const schema = JSON.parse(json);
    if (schema['@type'] === 'FAQPage') {
      const body = html.slice(html.indexOf('</script>', html.indexOf(json)) + 9);
      for (const entry of schema.mainEntity) {
        assert(body.includes(entry.name) && body.includes(entry.acceptedAnswer.text), url + ' hidden FAQ');
      }
    }
    if (schema['@type'] === 'ItemList') assert(!json.includes('&amp;'), url);
    if (schema['@type'] === 'BreadcrumbList') assert(schema.itemListElement.length >= 2, url);
    assert(!json.includes('"PlumbingService"'), url);
  }
  for (const [,link] of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
    if (expected.has(link) || assets.has(link)) continue;
    assert(!link.endsWith('/') && fs.existsSync(path.join(root, link)), url + ' -> ' + link);
    assets.add(link);
  }
  checked++;
}
assert(checked > 0 && read('404.html').includes('content="noindex'));
if (!sample) {
  // Breadth-first traversal of actual anchors, excluding sitemap and JSON-LD.
  const depth = new Map([['/', 0]]);
  const inbound = new Map();
  for (const [route, distance] of depth) {
    for (const target of linksByPage.get(route)) {
      if (!depth.has(target)) depth.set(target, distance + 1);
      inbound.set(target, (inbound.get(target) || 0) + 1);
    }
  }
  assert.equal(depth.size, expected.size, 'Some pages are unreachable from home');
  for (const route of expected) {
    assert(inbound.get(route) >= 2, route + ' has fewer than two linking pages');
  }
  for (const [route, county] of cityCounties) {
    if (countySizes.get(county) > 1) assert(localInbound.has(route), route + ' missing local inbound link');
  }
  const rows = Array.from(expected, route => ({
    path: route, depth: depth.get(route), inbound: inbound.get(route) || 0,
    cityLinks: localInbound.get(route) || 0,
    officialGuide: localGuides[route.slice(1, -1)]?.url || ''
  }));
  const output = process.argv.find(arg => arg.startsWith('--graph='));
  if (output) fs.writeFileSync(output.slice('--graph='.length), JSON.stringify(rows));
  console.log('Maximum clicks from home', Math.max(...depth.values()), 'Cities linked by county peers', localInbound.size);
}
console.log('Verified', urls.length, 'sitemap entries and', checked, 'indexable HTML pages');

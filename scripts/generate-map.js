import fs from 'fs';
import https from 'https';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

https.get('https://unpkg.com/react-usa-map@1.5.0/src/data/usa-map-dimensions.js', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    let js = data.replace('export default data;', 'module.exports = data;');
    fs.writeFileSync('./scripts/temp.cjs', js);
    const mapData = require('./temp.cjs')();
    let paths = '';
    for (let state in mapData) {
      paths += `<path class="${state} state" data-name="${state}" fill="#E2E8F0" stroke="#FFFFFF" stroke-width="1.5" d="${mapData[state].dimensions}" />\n`;
    }
    const svg = `<svg class="interactive-usa-map-svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="auto" viewBox="0 0 959 593">
<style>
.state { cursor: pointer; transition: fill 0.2s ease, transform 0.2s ease; }
.state:hover { fill: var(--primary); }
</style>
<g class="outlines">
${paths}
<g class="DC state" data-name="DC">
  <path class="DC1" fill="#E2E8F0" d="M801.8,253.8 l-1.1-1.6 -1-0.8 1.1-1.6 2.2,1.5z" />
  <circle class="DC2" data-name="DC" fill="#E2E8F0" stroke="#FFFFFF" stroke-width="1.5" cx="801.3" cy="251.8" r="5" opacity="1" />
</g>
</g>
</svg>

<script>
document.addEventListener("DOMContentLoaded", function() {
  const locations = {
    {% for region in states %}
    "{{ region.abbr }}": "/{{ region.slug }}/"{% if not loop.last %},{% endif %}
    {% endfor %}
  };
  document.querySelectorAll('.interactive-usa-map-svg .state').forEach(node => {
    const code = node.getAttribute('data-name');
    const target = locations[code] || '/contact/';
    node.setAttribute('role', 'link');
    node.setAttribute('tabindex', '0');
    node.setAttribute('aria-label', locations[code] ? 'Browse locations in ' + code : 'Ask about availability in ' + code);
    node.addEventListener('click', () => window.location.assign(target));
    node.addEventListener('keydown', event => {
      if (event.key === 'Enter') window.location.assign(target);
    });
  });
});
</script>
`;
    fs.writeFileSync('src/_includes/usa-map.njk', svg);
    fs.unlinkSync('temp.cjs');
    console.log('SVG Map Created!');
  });
});

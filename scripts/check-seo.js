import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_DIR = path.resolve(__dirname, '../_site');

function getAllHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.resolve(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllHtmlFiles(filePath));
    } else if (filePath.endsWith('.html')) {
      results.push(filePath);
    }
  }
  return results;
}

const htmlFiles = getAllHtmlFiles(SITE_DIR);

const validPaths = new Set();
// Map physical paths to absolute URL paths
for (const file of htmlFiles) {
  let relPath = file.substring(SITE_DIR.length).replace(/\\/g, '/');
  if (relPath.endsWith('index.html')) {
    relPath = relPath.substring(0, relPath.length - 'index.html'.length);
  }
  validPaths.add(relPath);
}

// Global trackers for duplicates
const titleCounts = new Map();
const descCounts = new Map();
const canonicalCounts = new Map();

let totalIssues = 0;

function reportIssue(file, issue) {
  const relPath = file.substring(SITE_DIR.length).replace(/\\/g, '/');
  console.error(`❌ [${relPath}] ${issue}`);
  totalIssues++;
}

console.log('🔍 Auditing all built HTML files in _site...');

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8');

  // Title exactly 1
  const titleMatches = content.match(/<title[^>]*>([^<]*)<\/title>/g) || [];
  if (titleMatches.length !== 1) {
    reportIssue(file, `Expected 1 <title>, found ${titleMatches.length}`);
  } else {
    const titleVal = titleMatches[0];
    titleCounts.set(titleVal, (titleCounts.get(titleVal) || 0) + 1);
  }

  // Description exactly 1
  const descMatches = content.match(/<meta\s+name="description"\s+content="([^"]*)"/g) || [];
  if (descMatches.length !== 1) {
    reportIssue(file, `Expected 1 meta description, found ${descMatches.length}`);
  } else {
    const descVal = descMatches[0];
    descCounts.set(descVal, (descCounts.get(descVal) || 0) + 1);
  }

  // Canonical exactly 1
  const canonicalMatches = content.match(/<link\s+rel="canonical"\s+href="([^"]*)"/g) || [];
  if (canonicalMatches.length !== 1) {
    reportIssue(file, `Expected 1 canonical link, found ${canonicalMatches.length}`);
  } else {
    const canVal = canonicalMatches[0];
    canonicalCounts.set(canVal, (canonicalCounts.get(canVal) || 0) + 1);
    
    // Check if canonical uses trailing slash
    if (!canVal.endsWith('/"') && !canVal.endsWith('.html"')) {
       reportIssue(file, `Canonical does not end with a trailing slash: ${canVal}`);
    }
  }

  // H1 exactly 1
  const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  if (h1Matches.length !== 1) {
    reportIssue(file, `Expected 1 <h1>, found ${h1Matches.length}`);
  }

  // Internal Links scan
  const hrefMatches = content.matchAll(/href="([^"]*)"/g);
  for (const match of hrefMatches) {
    let url = match[1];
    
    // ignore external, hash, tel, mailto, etc.
    if (url.startsWith('http') && !url.includes('masterplumbingrepair.com')) continue;
    if (url.startsWith('#') || url.startsWith('tel:') || url.startsWith('mailto:') || url.startsWith('javascript:')) continue;
    
    // Strip domain if present
    if (url.includes('masterplumbingrepair.com')) {
      const urlObj = new URL(url);
      url = urlObj.pathname;
    }

    if (url.startsWith('/')) {
       // Check for trailing slash if it's a page link
       if (!url.endsWith('/') && !url.match(/\.[a-z0-9]+$/i)) {
          reportIssue(file, `Internal link missing trailing slash: ${url}`);
       }

       // Check if path exists
       let cleanPath = url.split('#')[0].split('?')[0];
       
       if (cleanPath.startsWith('/')) {
         // Resolve physical path (remove leading slash so it joins relative to SITE_DIR)
         let relativePath = cleanPath.substring(1);
         let physicalPath = path.join(SITE_DIR, relativePath);
         
         if (!fs.existsSync(physicalPath)) {
            // Check if it's an html route (no extension)
            if (!cleanPath.match(/\.[a-z0-9]+$/i)) {
              let indexPath = path.join(SITE_DIR, relativePath, 'index.html');
              if (!fs.existsSync(indexPath)) {
                 // For the mock build which only builds alabama, ignore missing states
                 const isStateRoute = cleanPath.match(/^\/(texas|california|florida|new-york|illinois|pennsylvania)\//) || ['/texas/', '/california/', '/florida/', '/new-york/', '/illinois/', '/pennsylvania/'].includes(cleanPath);
                 if (!isStateRoute) {
                    reportIssue(file, `Broken internal link (404): ${url}`);
                 }
              }
            } else {
               reportIssue(file, `Broken internal link (404): ${url}`);
            }
         }
       }
    }
  }
}

// Check for duplicates
console.log('Checking for duplicates across site...');

for (const [title, count] of titleCounts.entries()) {
  if (count > 1 && title !== '<title>Master Plumbing Repair</title>') { // add exceptions if needed
    console.error(`⚠️ Duplicate Title found ${count} times: ${title}`);
    totalIssues++;
  }
}

for (const [desc, count] of descCounts.entries()) {
  if (count > 1) {
    console.error(`⚠️ Duplicate Description found ${count} times: ${desc}`);
    totalIssues++;
  }
}

for (const [canonical, count] of canonicalCounts.entries()) {
  if (count > 1) {
    console.error(`⚠️ Duplicate Canonical URL found ${count} times: ${canonical}`);
    totalIssues++;
  }
}

console.log(`\n✅ AUDIT SUMMARY:`);
console.log(`   - Total HTML Files Scanned: ${htmlFiles.length}`);
console.log(`   - Total Issues Found: ${totalIssues}`);
if (totalIssues > 0) {
    process.exit(1);
}

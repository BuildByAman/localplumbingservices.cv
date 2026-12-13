const fs = require('fs');
const path = require('path');
const siteDir = 'c:/Amir Sohail Sites/Saqlain masterplumbingrepair.com/_site';
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if(file.endsWith('.html')) results.push(file);
    }
  });
  return results;
}
console.log('Walking _site...');
const files = walk(siteDir);
console.log(`Found ${files.length} html files.`);

const uniqueLinks = new Set();
let uppercaseIssues = [];
let trailingSlashIssues = [];

files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  let match;
  const regex = /href=(["'])(\/[^"']*)(["'])/gi;
  while ((match = regex.exec(c)) !== null) {
    let url = match[2];
    if (url.startsWith('//')) continue;
    
    // Check uppercase
    if (url !== url.toLowerCase() && !url.includes('?')) {
        uppercaseIssues.push({file: f, url: url});
    }
    
    // Check trailing slash (ignore extensions and hashes)
    if (url.length > 1 && !url.includes('.') && !url.includes('#') && !url.endsWith('/')) {
        trailingSlashIssues.push({file: f, url: url});
    }
    
    uniqueLinks.add(url);
  }
});

console.log(`Found ${uniqueLinks.size} unique internal links.`);

let brokenLinks = [];
let redirectChains = [];

uniqueLinks.forEach(url => {
    let localPath = path.join(siteDir, url);
    
    if (url.endsWith('/')) {
        localPath = path.join(localPath, 'index.html');
    } else if (!url.includes('.')) {
        if (!fs.existsSync(localPath + '.html')) {
            if (fs.existsSync(path.join(localPath, 'index.html'))) {
                redirectChains.push(url);
            }
        }
    }
    
    if (url.includes('?')) {
        let clean = url.split('?')[0];
        localPath = path.join(siteDir, clean);
        if (clean.endsWith('/')) localPath = path.join(localPath, 'index.html');
    }

    if (!fs.existsSync(localPath)) {
        brokenLinks.push(url);
    }
});

console.log(`Uppercase Issues: ${uppercaseIssues.length}`);
console.log(`Trailing Slash Issues: ${trailingSlashIssues.length}`);
console.log(`Broken Links: ${brokenLinks.length}`);
console.log(`Redirect Chains: ${redirectChains.length}`);

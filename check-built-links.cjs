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
let brokenLinks = [];
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  let match;
  const regex = /href=(["'])(\/[^"']*)(["'])/gi;
  while ((match = regex.exec(c)) !== null) {
    let url = match[2];
    if (url.startsWith('//')) continue;
    // Map URL to local file path
    let localPath = path.join(siteDir, url);
    // If it's a directory (ends with slash), it should map to index.html
    if (url.endsWith('/')) {
        localPath = path.join(localPath, 'index.html');
    } else if (!url.includes('.')) {
        // e.g. /about (missing trailing slash) -> should exist as /about.html or /about/index.html
        if (fs.existsSync(localPath + '.html')) {
            // exists
        } else if (fs.existsSync(path.join(localPath, 'index.html'))) {
            // this would redirect to trailing slash!
            brokenLinks.push({ file: f, url: url, reason: 'Redirect chain to trailing slash' });
            continue;
        }
    }
    
    // Allow query parameters? Static site doesn't have them in generated files
    if (url.includes('?')) {
        url = url.split('?')[0];
        localPath = path.join(siteDir, url);
        if (url.endsWith('/')) localPath = path.join(localPath, 'index.html');
    }

    if (!fs.existsSync(localPath)) {
        brokenLinks.push({ file: f, url: url, reason: '404 Not Found' });
    }
  }
});
if (brokenLinks.length > 0) {
    console.log(`Found ${brokenLinks.length} broken/redirect links.`);
    console.log(brokenLinks.slice(0, 10)); // print first 10
} else {
    console.log('No broken links found!');
}

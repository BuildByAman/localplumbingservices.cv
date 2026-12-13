const fs = require('fs');
const path = require('path');
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if(file.endsWith('.njk')) results.push(file);
    }
  });
  return results;
}
const files = walk('c:/Amir Sohail Sites/Saqlain masterplumbingrepair.com/src');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  let match;
  // Look for any internal link starting with /
  const regex = /href=(["'])(\/[^"']*)(["'])/gi;
  while ((match = regex.exec(c)) !== null) {
    const url = match[2];
    // Ignore /, urls with extensions, and anchors.
    if (url.length > 1 && !url.includes('.') && !url.includes('#')) {
      if (!url.endsWith('/')) {
        console.log('Missing trailing slash in ' + f + ': ' + url);
      }
    }
  }
});
console.log('Done checking links');

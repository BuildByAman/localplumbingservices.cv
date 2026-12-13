const fs = require('fs');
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
console.log('Walking _site for duplicates check...');
const files = walk(siteDir);
const titles = new Set();
const descriptions = new Set();
const canonicals = new Set();
let hasDup = false;

files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  
  const titleMatch = c.match(/<title>(.*?)<\/title>/i);
  if (titleMatch) {
      if (titles.has(titleMatch[1])) {
          console.log('Duplicate title in ' + f + ': ' + titleMatch[1]);
          hasDup = true;
      }
      titles.add(titleMatch[1]);
  }
  
  const descMatch = c.match(/<meta name=["']description["'] content=["'](.*?)["']/i);
  if (descMatch) {
      if (descriptions.has(descMatch[1])) {
          console.log('Duplicate description in ' + f + ': ' + descMatch[1]);
          hasDup = true;
      }
      descriptions.add(descMatch[1]);
  }
  
  const canonicalMatch = c.match(/<link rel=["']canonical["'] href=["'](.*?)["']/i);
  if (canonicalMatch) {
      if (canonicals.has(canonicalMatch[1])) {
          console.log('Duplicate canonical in ' + f + ': ' + canonicalMatch[1]);
          hasDup = true;
      }
      canonicals.add(canonicalMatch[1]);
  }
});
if (!hasDup) {
    console.log('SUCCESS: No duplicate titles, descriptions, or canonicals found!');
}

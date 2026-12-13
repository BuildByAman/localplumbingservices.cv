const fs = require('fs');
const files = ['404.njk', 'about.njk', 'contact.njk', 'index.njk', 'privacy-policy.njk', 'services/index.njk', 'terms.njk'];
for (const file of files) {
  let p = 'c:/Amir Sohail Sites/Saqlain masterplumbingrepair.com/src/' + file;
  let c = fs.readFileSync(p, 'utf8');
  c = c.replace(/^---layout: layout.njk/, '---\nlayout: layout.njk');
  c = c.replace(/(layout: layout.njk)(title:)/, '$1\n$2');
  c = c.replace(/(title: ".*?")(description:)/, '$1\n$2');
  c = c.replace(/(description: ".*?")(permalink:)/, '$1\n$2');
  c = c.replace(/(description: ".*?")(---)/, '$1\n$2');
  c = c.replace(/(permalink: ".*?")(---)/, '$1\n$2');
  c = c.replace(/---({#)/, '---\n$1');
  c = c.replace(/---(<)/, '---\n$1');
  fs.writeFileSync(p, c);
}
console.log('Done');

const fs = require('fs');
const path = require('path');

const p = path.join(__dirname, '..', 'data', 'services.js');
let data = fs.readFileSync(p, 'utf-8');

data = data.replace(/image: '([^']+)'/g, (match, p1) => {
  if (p1.startsWith('master-plumbing-')) return match;
  return `image: 'master-plumbing-${p1.replace(/\.(png|jpg|jpeg)$/, '.webp')}'`;
});

fs.writeFileSync(p, data);
console.log('Updated services.js');

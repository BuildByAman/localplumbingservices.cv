const fs = require('fs');

let content = fs.readFileSync('src/cities/city-page.11tydata.js', 'utf8');
content = content.replace(/titleVariation: \(data\) => \{[\s\S]*?return Math\.floor\(rand\(\) \* 2\);\s*\}/, "titleVariation: (data) => {\n      const city = data.item.city;\n      const state = data.item.state;\n      const rand = getSeededRandom(city.slug + '-' + state.slug);\n      return Math.floor(rand() * 4);\n    }");

content = content.replace(/titleSuffix: \(data\) => \{[\s\S]*?return data\.titleVariation === 0 \? 'Same Day Service' : 'Emergency Service';\s*\}/, "titleSuffix: (data) => {\n      const suffixes = [\n        '24/7 Emergency Dispatch',\n        'Fast & Reliable',\n        'Local Drain Experts',\n        'Upfront Flat Pricing'\n      ];\n      return suffixes[data.titleVariation];\n    }");

fs.writeFileSync('src/cities/city-page.11tydata.js', content, 'utf8');

let stateData = fs.readFileSync('src/states/state-page.11tydata.js', 'utf8');
stateData = stateData.replace(/titleVariation: \(data\) => \{[\s\S]*?return Math\.floor\(rand\(\) \* 2\);\s*\}/, "titleVariation: (data) => {\n      const state = data.state;\n      const rand = getSeededRandom(state.slug);\n      return Math.floor(rand() * 4);\n    }");
stateData = stateData.replace(/titleSuffix: \(data\) => \{[\s\S]*?return data\.titleVariation === 0 \? 'Same Day Service' : 'Emergency Service';\s*\}/, "titleSuffix: (data) => {\n      const suffixes = [\n        '24/7 Emergency Dispatch',\n        'Fast & Reliable',\n        'Local Drain Experts',\n        'Upfront Flat Pricing'\n      ];\n      return suffixes[data.titleVariation];\n    }");
fs.writeFileSync('src/states/state-page.11tydata.js', stateData, 'utf8');


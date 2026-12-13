const fs = require('fs');

function updateFile(path) {
    let content = fs.readFileSync(path, 'utf8');
    
    // Change Math.floor(rand() * 4) to Math.floor(rand() * 3)
    content = content.replace(/Math\.floor\(rand\(\) \* 4\)/g, 'Math.floor(rand() * 3)');
    
    // Update the suffixes array
    const oldSuffixes = const suffixes = [
        '24/7 Emergency Dispatch',
        'Fast & Reliable',
        'Local Drain Experts',
        'Upfront Flat Pricing'
      ];;
    
    const newSuffixes = const suffixes = [
        '24/7 Emergency Service',
        'Fast & Reliable',
        'Local Drain Experts'
      ];;
      
    content = content.replace(oldSuffixes, newSuffixes);
    
    fs.writeFileSync(path, content, 'utf8');
}

updateFile('src/cities/city-page.11tydata.js');
updateFile('src/states/state-page.11tydata.js');

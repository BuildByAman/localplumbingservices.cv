import os
import re

def update_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # We need to completely rewrite the eleventyComputed block for both files
    if 'city-page' in filepath:
        content = re.sub(r'titleVariation: \(data\) => \{.*?\},', 
"""titleVariation: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(city.slug + '-' + state.slug);
      return Math.floor(rand() * 3);
    },""", content, flags=re.DOTALL)
    
        content = re.sub(r'titleSuffix: \(data\) => \{.*?\},', 
"""titleSuffix: (data) => {
      const suffixes = [
        '24/7 Emergency Service',
        'Fast & Reliable',
        'Local Drain Experts'
      ];
      return suffixes[data.titleVariation];
    },""", content, flags=re.DOTALL)

    elif 'state-page' in filepath:
        content = re.sub(r'titleVariation: \(data\) => \{.*?\},', 
"""titleVariation: (data) => {
      const state = data.state;
      const rand = getSeededRandom(state.slug);
      return Math.floor(rand() * 3);
    },""", content, flags=re.DOTALL)
    
        content = re.sub(r'titleSuffix: \(data\) => \{.*?\},', 
"""titleSuffix: (data) => {
      const suffixes = [
        '24/7 Emergency Service',
        'Fast & Reliable',
        'Local Drain Experts'
      ];
      return suffixes[data.titleVariation];
    },""", content, flags=re.DOTALL)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

update_file('src/cities/city-page.11tydata.js')
update_file('src/states/state-page.11tydata.js')
print("Done")

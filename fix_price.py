import os
import re

files = []
for root, _, filenames in os.walk('src'):
    for filename in filenames:
        if filename.endswith('.njk'):
            files.append(os.path.join(root, filename))

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content
    content = re.sub(r'"priceRange": ""', '"priceRange": ""', content)
    
    if original != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated priceRange in {filepath}")


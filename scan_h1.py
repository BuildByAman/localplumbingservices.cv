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
    
    h1_count = len(re.findall(r'<h1\b', content, re.IGNORECASE))
    
    # Exclude components or layout files where h1 might not be relevant or is injected
    if 'layout.njk' in filepath or 'usa-map.njk' in filepath:
        continue
        
    print(f"{filepath}: {h1_count} H1(s)")

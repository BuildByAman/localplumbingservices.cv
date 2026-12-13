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
    content = re.sub(r'"image": "\{\{ site.DOMAIN \}\}/assets/images/\{\{ service.image \}\}"', '"image": "{{ site.DOMAIN }}/assets/images/drain-cleaning.webp"', content)
    content = re.sub(r'"image": "\{\{ site.DOMAIN \}\}/assets/images/water-heater-repair-tech-1.webp"', '"image": "{{ site.DOMAIN }}/assets/images/drain-cleaning.webp"', content)
    
    if original != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated images in {filepath}")


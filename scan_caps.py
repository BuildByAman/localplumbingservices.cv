import os
import re

files = []
for root, _, filenames in os.walk('src'):
    for filename in filenames:
        if filename.endswith('.njk') or filename.endswith('.js'):
            files.append(os.path.join(root, filename))

print("Scanning for uppercase characters in internal links...")
found = False

link_pattern = re.compile(r'href=["\'](/[^"\']+)["\']')

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    for i, line in enumerate(lines):
        matches = link_pattern.findall(line)
        for match in matches:
            if any(c.isupper() for c in match):
                print(f"{filepath}:{i+1} -> {match}")
                found = True

if not found:
    print("No uppercase internal links found!")

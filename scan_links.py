import os
import re

files = []
for root, _, filenames in os.walk('src'):
    for filename in filenames:
        if filename.endswith('.njk') or filename.endswith('.js'):
            files.append(os.path.join(root, filename))

print("Scanning for internal links without trailing slashes...")
found = False

link_pattern = re.compile(r'href=["\'](/[^"\']+)["\']')

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    for i, line in enumerate(lines):
        matches = link_pattern.findall(line)
        for match in matches:
            # ignore files with extensions
            if '.' in match.split('/')[-1]:
                continue
            # ignore root
            if match == '/':
                continue
            
            if not match.endswith('/'):
                print(f"{filepath}:{i+1} -> {match}")
                found = True

if not found:
    print("No mismatching internal links found!")

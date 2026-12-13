import os
import re

for root, _, files in os.walk('src'):
    for f in files:
        if not f.endswith('.njk'): continue
        filepath = os.path.join(root, f)
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Replace literal › with &rsaquo;
        content = content.replace('›', '&rsaquo;')
        # Replace literal — with &mdash;
        content = content.replace('—', '&mdash;')
        
        with open(filepath, 'w', encoding='utf-8') as file:
            file.write(content)
        
print("Replaced literals with HTML entities.")

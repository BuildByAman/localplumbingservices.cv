import os
import glob

replacements = {
    'Need a Plumber?': 'Need a Drain Expert?',
    'plumbing clogs': 'drain clogs',
    'plumbing needs': 'drain cleaning needs',
    "family's plumbing safely": "family's drains safely",
    'Licensed plumbers providing': 'Licensed drain specialists providing',
    'local plumbing technicians': 'local drain cleaning technicians'
}

files = glob.glob('src/**/*.njk', recursive=True) + glob.glob('src/**/*.js', recursive=True) + glob.glob('data/**/*.js', recursive=True)

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    original = content
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    if original != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

print("Done!")

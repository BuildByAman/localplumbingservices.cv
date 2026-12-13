import os
import glob

replacements = {
    'Plumbing Pros &bull;': 'Drain Cleaning Pros &bull;',
    'Plumbing Specialists': 'Drain Cleaning Specialists',
    'plumbing specialists': 'drain cleaning specialists',
    'Plumbing Services': 'Drain Cleaning Services',
    'plumbing services': 'drain cleaning services',
    'plumbing technicians': 'drain cleaning technicians',
    'plumbing blockage': 'drain blockage',
    'plumbing emergencies': 'drain emergencies',
    'plumbing emergency': 'drain emergency',
    'plumbing issues': 'drain issues',
    'plumbing issue': 'drain issue',
    'plumbing best practices': 'drain cleaning best practices',
    'plumbing questions': 'drain cleaning questions',
    'plumbing assistance': 'drain cleaning assistance',
    'genuine plumbing expertise': 'genuine drain cleaning expertise',
    'plumbing repairs': 'drain repairs',
    'plumbing flow': 'drainage flow',
    'plumbing and drain cleaning requests': 'drain cleaning requests',
    'plumbing and drain cleaning company': 'drain cleaning company',
    'direct plumbing services': 'direct drain cleaning services',
    'restore your plumbing': 'restore your drains',
    "restore your family's plumbing": "restore your family's drains",
    'commercial plumbing': 'commercial drain cleaning',
    'dedicated plumbing company': 'dedicated drain cleaning company'
}

files = glob.glob('src/**/*.njk', recursive=True) + glob.glob('data/**/*.js', recursive=True)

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

import os

def fix_mojibake(text):
    # We only want to fix the mojibake. 
    # But since there might be valid characters, we'll manually replace the known corrupted sequences to be perfectly safe.
    replacements = {
        'â€”': '—',
        'â€“': '–',
        'â€º': '›',
        'â€™': '’',
        'â€œ': '“',
        'â€': '”',
        'â€¢': '•',
        'â€¦': '…',
        'â€ ': ' ',  # sometimes non-breaking spaces get mangled
        'Â': '',     # non-breaking spaces often become Â
    }
    
    # Actually, a safer robust way to do this is string replacement for the exact sequences we found.
    # Let's do explicit replacement.
    for wrong, right in replacements.items():
        text = text.replace(wrong, right)
    
    # Just in case there are others, let's also fix the ones in the previous output.
    text = text.replace('â€º', '›')
    text = text.replace('â€”', '—')
    text = text.replace('â€“', '–')
    text = text.replace('â€™', '’')
    
    return text

for root, _, files in os.walk('src'):
    for f in files:
        if not f.endswith('.njk') and not f.endswith('.js'): continue
        filepath = os.path.join(root, f)
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        fixed = fix_mojibake(content)
        if content != fixed:
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(fixed)
            print(f"Fixed Mojibake in {filepath}")

# Also fix the data folder
for root, _, files in os.walk('data'):
    for f in files:
        if not f.endswith('.js'): continue
        filepath = os.path.join(root, f)
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        fixed = fix_mojibake(content)
        if content != fixed:
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(fixed)
            print(f"Fixed Mojibake in {filepath}")

print("Done fixing mojibake.")

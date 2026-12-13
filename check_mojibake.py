import os

for filepath in ['src/about.njk', 'src/cities/city-page.njk', 'src/services/index.njk', 'src/services/services-single.njk']:
    with open(filepath, 'r', encoding='utf-8') as file:
        lines = file.readlines()
        for i, line in enumerate(lines):
            if 'â€' in line:
                print(f"{filepath}:{i+1} -> {line.strip()}")

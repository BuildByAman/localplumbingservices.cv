import json
import re

def fix_schema_urls(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # ensure PlumbingService replaces Plumber
    content = content.replace('"@type": ["HomeAndConstructionBusiness", "Plumber"]', '"@type": "PlumbingService"')

    # Write it back
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

fix_schema_urls('src/index.njk')
fix_schema_urls('src/about.njk')
fix_schema_urls('src/cities/city-page.njk')
fix_schema_urls('src/states/state-page.njk')
fix_schema_urls('src/services/index.njk')
fix_schema_urls('src/services/services-single.njk')

print("Updated Plumber to PlumbingService")

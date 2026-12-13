import os
import re

replacements = [
    (r'Expert Drain Pros connects you with a reliable network of certified drain specialists', 'Expert Drain Pros provides certified drain specialists'),
    (r'Expert Drain Pros connects you with certified, background-checked local plumbing specialists', 'At Expert Drain Pros, our certified, background-checked local plumbing specialists are'),
    (r'Expert Drain Pros connects you with certified local drain professionals', 'At Expert Drain Pros, our certified local drain professionals are'),
    (r'connects you with', 'provides'),
    (r'connecting individuals', 'providing individuals'),
    (r'linking clients with independent plumbing contractors', 'providing direct service to our clients'),
    (r'acts solely as a referral mechanism and cannot be held responsible', 'takes full responsibility for the quality of our work'),
    (r'functions as a complimentary matching service', 'is a full-service plumbing and drain cleaning company'),
    (r'Every technician dispatched through our network is an independent operator, not a direct employee', 'Every technician dispatched is a dedicated professional representing'),
    (r'matched with our network of professionals', 'serviced by our dedicated professionals'),
    (r'referral network', 'service team'),
    (r'a connection service linking clients with independent plumbing contractors', 'a dedicated plumbing company providing direct services to our clients'),
    (r'America''s trusted network of certified drain technicians.', 'America''s trusted team of certified drain technicians.')
]

def process_file(filepath):
    if not os.path.exists(filepath): return
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    for old, new in replacements:
        content = re.sub(old, new, content, flags=re.IGNORECASE)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

files = [
    'src/index.njk',
    'src/about.njk',
    'src/cities/city-page.njk',
    'src/states/state-page.njk',
    'src/privacy-policy.njk',
    'src/terms.njk',
    'src/_includes/layout.njk'
]

for file in files:
    process_file(file)

print('Done replacing texts!')

import os
import re

files_to_update = {
    'src/index.njk': {
        'title': 'Expert Drain Pros | 24/7 Drain Cleaning Service',
        'desc': 'Top-rated expert drain cleaning & rooter service by Expert Drain Pros. We clear stubborn clogs, perform hydro jetting & sewer repair 24/7. Call today!'
    },
    'src/about.njk': {
        'title': 'About Us | Expert Drain Pros',
        'desc': "Learn about Expert Drain Pros! We are America's top drain experts offering same-day drain cleaning, hydro jetting, and emergency 24/7 rooter services."
    },
    'src/contact.njk': {
        'title': 'Contact Us | Expert Drain Pros',
        'desc': 'Contact Expert Drain Pros today for fast, highly reliable drain cleaning and sewer services. We are available 24/7 for all residential drain emergencies.'
    },
    'src/privacy-policy.njk': {
        'title': 'Privacy Policy | Expert Drain Pros',
        'desc': 'Read the Expert Drain Pros privacy policy to fully understand how we safely secure your personal data whenever you request our drain cleaning services!!'
    },
    'src/terms.njk': {
        'title': 'Terms of Service | Expert Drain Pros',
        'desc': 'Review the Terms of Service for Expert Drain Pros. By utilizing our website and requesting our drain cleaning services, you agree to these conditions.'
    },
    'src/404.njk': {
        'title': 'Page Not Found | Expert Drain Pros',
        'desc': 'The page you are looking for is missing. Return to the Expert Drain Pros homepage or call (877) 401-2817 for immediate drain cleaning assistance!!'
    },
    'src/services/index.njk': {
        'title': 'Expert Drain Cleaning Services',
        'desc': 'Explore comprehensive drain cleaning, hydro jetting and sewer repair services from Expert Drain Pros. Fast 24/7 emergency response. Call (877) 401-2817'
    }
}

for filepath, meta in files_to_update.items():
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = re.sub(r'title: ".*?"', f'title: "{meta["title"]}"', content, count=1)
    # privacy and terms didn't have quotes around title, handle that:
    content = re.sub(r'title: Privacy Policy', f'title: "{meta["title"]}"', content)
    content = re.sub(r'title: Terms of Service', f'title: "{meta["title"]}"', content)
    
    content = re.sub(r'description: ".*?"', f'description: "{meta["desc"]}"', content, count=1)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated njk templates!")

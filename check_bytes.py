with open('src/about.njk', 'rb') as file:
    content = file.read()
    idx = content.find(b'bc-sep')
    if idx != -1:
        print(content[idx:idx+20])

with open('frontend/sentinelApp.js', 'r', encoding='utf-8') as f:
    text = f.read()

import re
tabs = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"],\s*label:\s*[\'"]([^\'"]+)[\'"]', text)
print('Tabs found:')
for t in tabs:
    print(' -', t)

print('\nModule comments / sections:')
for m in re.findall(r'.*Module \d:.*', text):
    print(' *', m.strip())

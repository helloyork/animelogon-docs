# Writes every whole component the docs site's Components pages show (a code block starting with
# <meta>, or one titled <folder>/<file>) into <out>/<lang>/<folder>/, for parser check.
# usage: python scripts/extract-components.py <out folder> zh|en, then parser check <out>/<lang>/<folder>/component.alc
import io
import os
import re
import sys

# The Components pages of the checkout this script is in, so that it works from a worktree too.
docs = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'content', 'docs', 'create', 'components')
out, lang = sys.argv[1], sys.argv[2]
count = 0
for name in sorted(os.listdir(docs)):
    if not name.endswith('.' + lang + '.mdx'):
        continue
    page = name.split('.')[0]
    s = io.open(os.path.join(docs, name), encoding='utf-8').read()
    n = 0
    for head, body in re.findall(r'```svelte([^\n]*)\n(.*?)```', s, re.S):
        title = re.search(r'title="([^"]+)"', head)
        if title and '/' in title.group(1):
            folder, file = title.group(1).split('/', 1)
        elif body.lstrip().startswith('<meta'):
            n += 1
            folder, file = '%s-%d' % (page, n), 'component.alc'
        else:
            continue
        d = os.path.join(out, lang, folder)
        os.makedirs(d, exist_ok=True)
        io.open(os.path.join(d, file), 'w', encoding='utf-8', newline='\n').write(body)
        count += 1
# The settings page's first block is a whole component without its <meta>.
s = io.open(os.path.join(docs, 'settings.' + lang + '.mdx'), encoding='utf-8').read()
first = re.findall(r'```svelte[^\n]*\n(.*?)```', s, re.S)[0]
d = os.path.join(out, lang, 'settings')
os.makedirs(d, exist_ok=True)
io.open(os.path.join(d, 'component.alc'), 'w', encoding='utf-8', newline='\n').write('<meta format="2" name="Settings"/>\n' + first)
print('wrote', count + 1, 'files')

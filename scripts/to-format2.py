# Builds skills/animelogon-components/reference/format-2.md from the English pages of the docs site's
# Components section: one Markdown file, each page a section, links and anchors made local.
# usage: python scripts/to-format2.py <AnimeLogon>/skills/animelogon-components/reference/format-2.md
import io
import os
import re
import sys

# The Components pages of the checkout this script is in, so that it works from a worktree too.
DOCS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'content', 'docs', 'create', 'components')
PAGES = ['quick-start', 'file', 'markup', 'graphics', 'expressions', 'motion', 'interaction', 'settings', 'data',
         'runtime-data', 'frontend', 'backend', 'network', 'namespace', 'permissions', 'translation', 'packaging', 'tools', 'examples']


def read(page):
    s = io.open(os.path.join(DOCS, page + '.en.mdx'), encoding='utf-8').read().replace('\r\n', '\n')
    m = re.match(r'---\n(.*?)\n---\n', s, re.S)
    title = re.search(r'^title:\s*(.*)$', m.group(1), re.M).group(1).strip()
    return title, s[m.end():]


def links(text, page):
    def fix(m):
        target = m.group(2)
        if target.startswith('../themes/package.mdx'):
            return '[%s](theme-package.md)' % m.group(1)
        if target.startswith('./css.mdx'):
            return '[%s](css.md)' % m.group(1)
        mm = re.match(r'\./([a-z-]+)\.mdx(?:#([a-z0-9-]+))?$', target)
        if mm:
            return '[%s](#%s)' % (m.group(1), mm.group(1) + ('-' + mm.group(2) if mm.group(2) else ''))
        mm = re.match(r'#([a-z0-9-]+)$', target)
        if mm:
            return '[%s](#%s-%s)' % (m.group(1), page, mm.group(1))
        if target.startswith('../') or target.startswith('/'):
            return m.group(1)  # elsewhere on the site: the words alone
        return m.group(0)
    return re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', fix, text)


def convert(page, body):
    out = []
    fence = False
    for line in body.split('\n'):
        if line.startswith('```'):
            if not fence:
                t = re.search(r'title="([^"]+)"', line)
                lang = line[3:].split()[0] if line[3:].strip() else ''
                if t:
                    out.append('`%s`:' % t.group(1))
                    out.append('')
                out.append('```' + lang)
            else:
                out.append('```')
            fence = not fence
            continue
        if fence:
            out.append(line)
            continue
        if re.match(r'^!\[[^\]]*\]\([^)]*\)\s*$', line):
            continue  # pictures are the site's
        h = re.match(r'^(#{2,4}) (.*?)(?: \[#([a-z0-9-]+)\])?$', line)
        if h:
            if h.group(3):
                out.append('<a id="%s-%s"></a>' % (page, h.group(3)))
                out.append('')
            out.append('#' + h.group(1) + ' ' + h.group(2))
            continue
        out.append(links(line, page))
    text = '\n'.join(out)
    text = re.sub(r'<Callout>\n(.*?)\n</Callout>', lambda m: '\n'.join('> ' + l for l in m.group(1).split('\n')), text, flags=re.S)
    return re.sub(r'\n{3,}', '\n\n', text).strip('\n')


title, intro = read('index')
parts = ['<!-- The English text of AnimeLogon\'s documentation on components, in one file. Change the two together. -->',
         '', '# Format 2: component.alc', '', convert('index', intro), '', '## Contents', '']
for page in PAGES:
    parts.append('- [%s](#%s)' % (read(page)[0], page))
parts.append('- [CSS reference](css.md)')
for page in PAGES:
    t, body = read(page)
    parts += ['', '<a id="%s"></a>' % page, '', '## ' + t, '', convert(page, body)]
text = '\n'.join(parts) + '\n'
text = text.replace('This section describes', 'This reference describes').replace('format this section describes', 'format this reference describes')
# Headings inside a page were ## and ###: now ### and ####.
io.open(sys.argv[1], 'w', encoding='utf-8', newline='\r\n').write(text)
print('wrote', sys.argv[1], len(text.splitlines()), 'lines')

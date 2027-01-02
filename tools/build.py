#!/usr/bin/env python3
"""Build the Kill Team Tracker from src/ (the source of truth). See CLAUDE.md for the workflow.

  python3 tools/build.py                       assemble source/artifact.html (the page for the Claude artifact) and src/MAP.md
  python3 tools/build.py release --artifact-version <id> --note "text"
                                               also build the standalone app as the next version vN:
                                               index.html, sw.js, version.json, download/, CHANGELOG.md, versions/vN/
  --keep-version  rebuild the app without raising the version number
  --app --out FILE  test build of the app page (with the Menu), writes only FILE
  --all-killzones / --killzones a,b  test build with archived killzones (writes only the file given with --out)
"""
import argparse, base64, datetime, hashlib, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
ap = argparse.ArgumentParser()
ap.add_argument('cmd', nargs='?', default='assemble', choices=['assemble', 'release'])
ap.add_argument('--artifact-version')
ap.add_argument('--note', default='')
ap.add_argument('--keep-version', action='store_true')
ap.add_argument('--all-killzones', action='store_true')
ap.add_argument('--killzones')
ap.add_argument('--app', action='store_true')
ap.add_argument('--out')
args = ap.parse_args()
if args.cmd == 'release' and not args.artifact_version:
    sys.exit('release needs --artifact-version (the version id the artifact got when it was published)')
if (args.all_killzones or args.killzones) and (args.cmd == 'release' or not args.out):
    sys.exit('Test builds with other killzones need --out and cannot be released. To switch a killzone on, see archive/killzones/README.md')


def read(*a):
    with open(P(*a), encoding='utf-8') as f:
        return f.read()


def write(path, text):
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)


ORDER = json.loads(read('src', 'order.json'))
KZS = ORDER['killzones']
if args.all_killzones:
    KZS = ['volkus', 'gallowdark', 'tombworld', 'bheta', 'octarius', 'generic', 'armageddon', 'hivesprawl']
elif args.killzones:
    KZS = args.killzones.split(',')


def kz_file(k):
    p = ('src', 'killzones', k + '.js')
    return p if os.path.exists(P(*p)) else ('archive', 'killzones', k + '.js')


def look_check():
    """One look: only the text sizes and corners listed at the top of src/style.css."""
    sizes, corners = set('12 13 14 15 16 18 20 22 24 30 40 44'.split()), set('0 2px 4px 6px 8px 10px 12px 16px 99px 50%'.split())
    bad = []
    for d, _, fs in os.walk(P('src')):
        for f in fs:
            if not f.endswith(('.js', '.css', '.html')):
                continue
            with open(os.path.join(d, f), encoding='utf-8') as h:
                for n, line in enumerate(h, 1):
                    bad += [f'{f}:{n} font-size {v}px' for v in re.findall(r'font-size:\s*([\d.]+)px', line) if v not in sizes]
                    bad += [f'{f}:{n} border-radius {v}' for v in re.findall(r'border-radius:\s*([^;}"$!]+)', line) if not set(v.split()) <= corners]
    if bad:
        sys.exit('Build stopped: text sizes and corners outside the fixed set (top of src/style.css):\n  ' + '\n  '.join(bad[:20]))


look_check()


def page(app=None):
    """The whole page. app = {'__APPVER__': .., ..} adds the standalone parts (Menu, backup, offline)."""
    sub = lambda s: re.sub(r'__(APPVER|ARTVER|DATE)__', lambda m: app[m.group(0)], s)
    html = read('src', 'page.html')
    main = []
    for m in ORDER['main']:
        if app and m == 'core/boot':
            main.append(sub(read('src', 'app', 'app.js')))
        main.append(read('src', m + '.js'))
        if m == 'data/terrain-traits':
            main += [read(*kz_file(k)) for k in KZS]
    if app:
        anchor = '    <div class="box tt-ex" id="mn-new"></div>\n'
        if html.count(anchor) != 1:
            sys.exit('Build stopped: the box for beginners in the menu of src/page.html was not found, backup goes before it, the version after it.')
        html = html.replace(anchor, sub(read('src', 'app', 'menu.html')).replace('__NEWBOX__', anchor))
    fonts = '<link rel="stylesheet" href="fonts/fonts.css">\n' if app else read('src', 'fonts.html')
    return ''.join([
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n',
        '<meta name="viewport" content="width=device-width,initial-scale=1' + (',viewport-fit=cover' if app else '') + '">\n',
        '<title>Kill Team Tracker</title>\n', read('src', 'description.html'),
        sub(read('src', 'app', 'head.html')) if app else '', fonts,
        '<style>\n', read('src', 'style.css'), read('src', 'app', 'app.css') if app else '', '</style>\n</head>\n<body>\n', html,
        '<script>\n', *[read('src', m + '.js') for m in ORDER['shared']], '</script>\n',
        '<script>\n{\n', *main, '}\n</script>\n',
        "<script>\n(function () {\n'use strict';\n", *[read('src', m + '.js') for m in ORDER['example']], '})();\n</script>\n',
        '</body>\n</html>\n'])


art = page()
if args.out:
    write(args.out, page({'__APPVER__': 'test', '__ARTVER__': '-', '__DATE__': '-'}) if args.app else art)
    sys.exit(0)
os.makedirs(P('source'), exist_ok=True)
write(P('source', 'artifact.html'), art)

# src/MAP.md: one line per file, so a change can be located without reading the code
rows = []
for m in ORDER['shared'] + ORDER['main'] + ['killzones/' + k for k in KZS] + ORDER['example']:
    p = ('src', m + '.js') if not m.startswith('killzones/') else kz_file(m[10:])
    s = read(*p)
    first = s.split('\n', 1)[0].strip('/* ')
    rows.append(f"| {m}.js | {s.count(chr(10))} | {first.split(': ', 1)[-1]} |")
write(P('src', 'MAP.md'), '# Source map (generated by tools/build.py)\n\nFind a function with `grep -rn "name" src`. Files are joined in this order.\n\n'
      '| File | Lines | What |\n|---|---|---|\n' + '\n'.join(rows) + '\n')
sha = hashlib.sha256(art.encode('utf-8')).hexdigest()
print(f'source/artifact.html: {len(art.encode("utf-8")) // 1024} KB')
if args.cmd == 'assemble':
    sys.exit(0)

vfile = P('version.json')
old = json.loads(read('version.json')) if os.path.exists(vfile) else {'app_version': 0}
ver = old['app_version'] if args.keep_version else old['app_version'] + 1
today = datetime.date.today().isoformat()
vinfo = {'app_version': ver, 'tag': f'v{ver}', 'artifact_version': args.artifact_version, 'artifact_sha256': sha, 'built': today}
app = page({'__APPVER__': f'v{ver}', '__ARTVER__': args.artifact_version, '__DATE__': today})
write(P('index.html'), app)

# single-file download for PC (fonts and favicon inlined, no service worker)
b64 = lambda *a: base64.b64encode(open(P(*a), 'rb').read()).decode()
css = re.sub(r'url\((.*?\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + b64('fonts', m.group(1)) + ')', read('fonts', 'fonts.css'))
one = app.replace('<link rel="stylesheet" href="fonts/fonts.css">', '<style>' + css + '</style>')
one = one.replace('href="favicon-32.png"', 'href="data:image/png;base64,' + b64('favicon-32.png') + '"')
one = one.replace('<link rel="manifest" href="manifest.webmanifest">\n', '').replace('<link rel="apple-touch-icon" href="apple-touch-icon.png">\n', '')
os.makedirs(P('download'), exist_ok=True)
write(P('download', 'KillTeamTracker.html'), one)
write(P('sw.js'), read('tools', 'sw.template.js').replace('__VERSION__', f'kt-v{ver}'))
write(vfile, json.dumps(vinfo, indent=2) + '\n')

# archive: every version keeps its own copy, so it can be restored without git
arch = P('versions', f'v{ver}')
os.makedirs(arch, exist_ok=True)
shutil.copyfile(P('source', 'artifact.html'), os.path.join(arch, 'artifact.html'))
shutil.copyfile(P('download', 'KillTeamTracker.html'), os.path.join(arch, 'KillTeamTracker.html'))
shutil.copyfile(vfile, os.path.join(arch, 'version.json'))

if not args.keep_version:
    HEAD = '# Changelog\n\nNewest first. Each version is archived in versions/vN/ and its commit message starts with "vN:".\n\n'
    body = read('CHANGELOG.md')
    i = body.find('## v')
    entry = f'## v{ver} ({today})\n- Artifact version: `{args.artifact_version}`\n- Artifact SHA-256: `{sha[:16]}…`\n' + (f'- {args.note}\n' if args.note else '')
    write(P('CHANGELOG.md'), HEAD + entry + ('\n' + body[i:] if i >= 0 else ''))
print(json.dumps(vinfo))

#!/usr/bin/env python3
"""Are the rule texts of the app based on the current official documents? Compares src/data/sources.js with a list of the official downloads.

  python3 tools/sources.py STATE.json                    lists every document with a newer version, and all without a link there; fails if there are any
  python3 tools/sources.py STATE.json --accept KEY ...   after our texts were compared with the new version and corrected: writes its date, its file and
                                                         today as the date of the check (--date YYYY-MM-DD for another day)
  python3 tools/sources.py STATE.json --links            the same without a date of the check, for the kill teams without rules in the app (nothing to compare)

STATE.json = {"pdfs": [{"title": ..., "updated": "YYYY-MM-DD", "url": ...}]}, written by the refresh script of the rules backup (outside of this repository).
A document is recognised by the title in its file name, because the site gives every version a new address.
"""
import datetime, json, os, re, sys

FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'data', 'sources.js')
ROW = re.compile(r"^  (?:'([\w-]+)'|(\w+)): \['([^']*)', '([\d-]*)', '([^']*)', '([^']*)', '([\d-]*)'\],$", re.M)
# title of the download by the key of the table; the kill teams have their own name as title
TITLES = {
    'core': 'Core Rules: Update Log', 'prelim': 'Core Rules: Update Log', 'joint': 'Core Rules: Update Log', 'volkus': 'Core Rules: Update Log',
    'equip': 'Universal Equipment', 'ao24': 'Approved Ops: Update Log', 'ao25': 'Approved Ops: Update Log',
    'ao26': 'Approved Ops 2026 Tournament Companion', 'nemo': 'Mission Packs Update Log', 'ambull': 'Ambull Mission Pack',
    'archivist': 'The Archivist Mission Pack',
}


def main():
    args = sys.argv[1:]
    if not args or args[0].startswith('-'):
        sys.exit(__doc__)
    pdfs = {p['title'].replace("'", '’'): p for p in json.load(open(args[0], encoding='utf-8'))['pdfs']}
    day = args[args.index('--date') + 1] if '--date' in args else datetime.date.today().isoformat()
    accept = [a for a in args[args.index('--accept') + 1:] if a not in ('--date', day)] if '--accept' in args else []
    src = open(FILE, encoding='utf-8').read()
    rows = {m[1] or m[2]: m for m in ROW.finditer(src)}
    unknown = [k for k in accept if k not in rows]
    if unknown:
        sys.exit('Not in src/data/sources.js: ' + ', '.join(unknown))
    old, links = [], []
    for key, m in rows.items():
        title = TITLES.get(key) or re.sub(' team rules$', '', m[3])
        p = pdfs.get(title)
        if not p:
            old.append(f'{key}: no download called "{title}" any more')
            continue
        file = p['url'].split('/', 3)[3]
        if key in accept:
            src = src.replace(m[0], m[0].replace(f"'{m[4]}', '{m[5]}'", f"'{p['updated']}', '{file}'").replace(f"'{m[7]}'],", f"'{day}'],"))
        elif not m[7] and '--links' in args:
            links.append(key)
            src = src.replace(m[0], m[0].replace(f"'{m[4]}', '{m[5]}'", f"'{p['updated']}', '{file}'"))
        elif (m[4], m[5]) != (p['updated'], file):
            old.append(f"{key}: {title}, ours {m[4]}, now {p['updated']}" + ('' if m[7] else ' (no rules of it in the app, only the link)'))
    if accept or links:
        open(FILE, 'w', encoding='utf-8').write(src)
        print('Written: ' + ', '.join(accept + links))
    if old:
        print('\n'.join(old))
        sys.exit(1)
    print(f'OK: {len(rows)} documents, all in their current version')


main()

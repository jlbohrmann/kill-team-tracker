#!/usr/bin/env python3
"""Official facts for the stress test, taken from the rules pages on Wahapedia, not from the tracker.

Stores only facts (names, numbers, weapon rules) and marks ("flags") what kind of effect a rule has, never the rule texts.
Use it when a kill team is added or its rules change:

  python3 tools/stress/official.py angel-of-death plague-marines    these teams
  python3 tools/stress/official.py --known                          every team that already has a file
  python3 tools/stress/official.py --npo                            NPO datacards of the Nemesis Dossier
  --from DIR   read saved pages (<slug>.html) instead of downloading them
"""
import html
import json
import os
import re
import sys
import urllib.request

BASE = 'https://wahapedia.ru/kill-team3/'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'official')
NEM = 'the-rules/nemesis-operatives'

# mark -> pattern in the rule text. They decide what the tracker has to be able to do with the rule (see coverage.cjs).
FLAGS = {
    'token': r'\btokens?\b',
    'marker': r'\bmarkers?\b(?! action)',
    'apl': r'(add|subtract)[^.]{0,20}\b1\b[^.]{0,40}APL|APL stat',
    'damage': r'inflict[^.]*damage',
    'heal': r'regains?\b',
    'once_tp': r'once per turning point',
    'once_battle': r'once per battle|for the remainder of the battle|times? per battle|per battle',
    'until': r'until the (end|start) of',
    'reroll': r're-?roll',
    'weaponrule': r'(have|has) the [^.]*weapon rules?',
    'stat': r'(improve|worsen|add|subtract)[^.]*\b(Hit|Save|Move|Atk|Dmg|Normal|Critical)\b[^.]*(stat|Dmg)',
    'dice': r'retain|success|attack dice|defence dice|obscured|cover save',
    'ignore': r'\bignore\b',
    'free': r'for free|free \S+ action',
    'zero_cp': r'\b0CP\b',
    'cp': r'gain 1CP|additional CP',
    'order': r'change (its|the) order|change .* order',
    'counteract': r'counteract',
    'gambit': r'STRATEGIC GAMBIT',
    'action': r'^\s*$a',  # set for unique actions
    'limit': r'cannot|must be|once during',
    # conditions of an action: not within control range of an enemy operative, not with a Conceal order
    'near': r'cannot perform this action[^.]*within control range of an enemy operative',
    'enemy': r'cannot perform this action unless an enemy operative is within its control range',
    'hidden': r'cannot perform this action[^.]*has a Conceal order',
}


def fetch(page, src):
    if src:
        for name in (page.split('/')[-1], page.replace('/', '_'), 'kill-teams_' + page.split('/')[-1]):
            p = os.path.join(src, name + '.html')
            if os.path.exists(p):
                return open(p, encoding='utf-8', errors='replace').read()
        sys.exit('no saved page for ' + page)
    req = urllib.request.Request(BASE + page.rstrip('/') + '/', headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=60).read().decode('utf-8', 'replace')


def text(s):
    s = re.sub(r'<(br|/p|/li|/div|/tr|/h\d)[^>]*>', '\n', s)
    s = html.unescape(re.sub(r'<[^>]+>', '', s)).replace('\xa0', ' ').replace('’', "'")
    return re.sub(r'\s+', ' ', s).strip()


def flags(s, extra=()):
    s = text(s)
    return sorted({k for k, p in FLAGS.items() if re.search(p, s, re.I)} | set(extra))


def title(s):
    s = text(s)
    small = {'of', 'the', 'and', 'in', 'a', 'to', 'for'}
    if s.upper() != s:
        return s
    w = [x.capitalize() if i == 0 or x.lower() not in small else x.lower() for i, x in enumerate(s.split(' '))]
    return ' '.join(w)


ROW = re.compile(
    r'<td class="wTable2_short wsData(Ranged|Melee)"></td><td class="[^"]*"><span>(.*?)</span></td>'
    r'<td><div[^>]*>(.*?)</div></td><td><div[^>]*>(.*?)</div></td><td><div[^>]*>(.*?)</div></td>'
    r'(?:<td colspan="2"[^>]*>(.*?)</td>)?', re.S)


# weapons that come with equipment are printed in another table
RELIC = re.compile(
    r'<td class="wsData(Ranged|Melee)"></td><td class="pad2626"><span>(.*?)</span></td>'
    r'<td><div[^>]*>(.*?)</div></td><td><div[^>]*>(.*?)</div></td><td><div[^>]*>(.*?)</div></td></tr>'
    r'(?:<tr><td colspan="5">.*?</tr><tr><td colspan="2"[^>]*>(.*?)</td>)?', re.S)


def weapons(s):
    out = []
    for ty, n, atk, hit, dmg, wr in ROW.findall(s) + RELIC.findall(s):
        nd, _, cd = text(dmg).partition('/')
        r = re.sub(r'(?<=[a-z])\d+(?=,|$)', '', text(wr).replace('*', ''))  # without the marks of footnotes
        out.append([text(n), 'R' if ty == 'Ranged' else 'M', num(atk), num(hit), num(nd), num(cd), '' if r == '-' else r])
    return out


def num(s):
    s = text(str(s))
    m = re.search(r'\d+(\.\d+)?', s)
    if not m:
        return None
    v = float(m.group())
    return int(v) if v == int(v) else v


def datacards(page, bold=False):
    cards = []
    for part in page.split('class="dsOuterFrame')[1:]:
        part = part.split('tooltip_templates')[0]  # texts of the pop-ups at the end of the page
        m = re.search(r'<h3 class="pTable_h3"><div>(.*?)<', part, re.S)
        if not m:
            continue
        c = {'n': text(m.group(1))}
        for k, v in re.findall(r'<td class="pCell[^"]*">\s*(APL|CONTROL|MOVE|SAVE|WOUNDS|POINTS)\s*<div class="dsStat">(.*?)</div>', part, re.S):
            c[{'APL': 'apl', 'CONTROL': 'control', 'MOVE': 'mv', 'SAVE': 'sv', 'WOUNDS': 'w', 'POINTS': 'pts'}[k]] = num(v)
        # diameter of the base in mm; '25/32' = depends on the model, '75x42' = oval
        m = re.search(r'class="ShowBaseSize">(.*?)</td>', part, re.S)
        m = m and re.search(r'\d+(?:[x/]\d+)?', text(m.group(1)))
        if m:
            c['base'] = m.group()
        c['wp'] = weapons(part)
        ab, act = [], []
        # abilities: name in the "redfont" style (some pages of kill teams: in bold type), text until the next block
        found = list(re.finditer(r'<span class="redfont">(?:<span class="ast">[^<]*</span>)?(.*?)</span>(.*?)(?=<span class="redfont">|<h3 |<table class="keyw|class="dsKeywords|$)', part, re.S))
        if bold and not found:
            found = re.finditer(r'<b>([^<]{2,60}):</b>(.*?)(?=<b>[^<]{2,60}:</b>|<h3 |<table class="keyw|class="dsKeywords|$)', part, re.S)
        for a in found:
            n = re.sub(r'^\d+(?=[A-Z])', '', text(a.group(1)).rstrip(':'))
            if n == 'Behaviour':
                c['beh'] = re.match(r'\W*([\w ]*)', text(a.group(2))).group(1).strip()
            elif n and n != 'Weapon Options':
                ab.append([n, flags(a.group(2))])
        for a in re.finditer(r'<h3[^>]*class="h_actions_ds">(.*?)<span>\s*(\S+?)\s*</span></h3>(.*?)(?=<h3 |<span class="redfont">|$)', part, re.S):
            act.append([title(a.group(1)), text(a.group(2)), flags(a.group(3), ['action'])])
        c['ab'], c['act'] = ab, act
        cards.append(c)
    return cards


def section(page, start, ends):
    i = page.find('id="' + start + '"')
    if i < 0:
        return ''
    j = min([x for x in (page.find('id="' + e + '"', i + 5) for e in ends) if x > 0] or [len(page)])
    return page[i:j]


def wrapped(sec, cls):
    out = []
    for part in sec.split('class=" stratWrapper')[1:]:
        m = re.search(r'class="stratName ' + cls + r'"><span>(.*?)</span>', part, re.S)
        if m:
            body = re.sub(r'<p class="ShowFluff.*?</p>', '', part[m.end():], flags=re.S)
            out.append([title(m.group(1)), flags(body, ['action'] if 'h_actions' in body else ()), weapons(body)])
    return out


def team(slug, src):
    page = fetch('kill-teams/' + slug, src)
    order = ['Faction-Rules', 'Strategy-Ploys', 'Firefight-Ploys', 'Faction-Equipment', 'Datacards']
    sec = {k: section(page, k, order[i + 1:]) for i, k in enumerate(order)}
    fac = []
    for m in re.finditer(r'<h3 [^>]*>(.*?)</h3>(.*?)(?=<h3 |$)', sec['Faction-Rules'], re.S):
        fac.append([re.sub(r'\s*(\d ?ap|\(\d\))$', '', title(m.group(1)), flags=re.I), flags(re.sub(r'<p class="ShowFluff.*?</p>', '', m.group(2), flags=re.S))])
    st, ff = wrapped(sec['Strategy-Ploys'], 'stratStrategicPloy'), wrapped(sec['Firefight-Ploys'], 'stratTacticalPloy')
    eq = wrapped(sec['Faction-Equipment'], 'stratEquipment')
    arch = re.search(r'Archetypes?:\s*(.*?)(?:Kill Team|Below|$)', text(re.sub(r'<br', ' ¦ <br', page[page.find('Archetype'):][:600])))
    ops = datacards(sec['Datacards'], True)
    pick, most = composition(page, ops)
    upd = re.findall(r'((?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d)', text(page[page.find('Last update'):][:3000]))
    return {
        'team': slug,
        'source': BASE + 'kill-teams/' + slug + '/',
        'updated': upd[0] if upd else '',
        'size': size(page),
        'pick': pick,
        'most': most,
        'tokens': tokens(page),
        'arch': [x for x in ('Infiltration', 'Recon', 'Security', 'Seek & Destroy') if arch and x in arch.group(1)],
        'fac': fac,
        'ploys': [[n, 'S', f] for n, f, _ in st] + [[n, 'F', f] for n, f, _ in ff],
        'eq': [[n, f] for n, f, _ in eq],
        'xw': [w for x in eq for w in x[2]],
        'ops': ops,
    }


def cells(row):
    return [text(x) for x in re.findall(r'<td[^>]*>(.*?)</td>', row, re.S)]


def nemesis(page):
    """weapons and traits a NEMESIS operative can select"""
    wp, al, tr = [], [], []
    kind = None
    i = page.find('NEMESIS TRAIT</b>')
    for row in re.findall(r'<tr[^>]*>(.*?)</tr>', page[:i], re.S):
        c = cells(row)
        if len(c) == 6 and c[:2] == ['NAME', 'ATK']:
            kind = 'M' if any(w[1] == 'R' for w in wp) else 'R'
        elif len(c) == 6 and kind and c[0]:
            nd, _, cd = c[3].partition('/')
            sel = re.search(r'Selection (\d)', c[4])
            rules = ', '.join(x for x in c[4].split(', ') if x != '-' and not x.startswith('Selection'))
            wp.append([c[0].replace('Muti-melta', 'Multi-melta'), kind, num(c[1]), num(c[2]), num(nd), num(cd), rules if num(c[1]) else '', int(sel.group(1)) if sel else 1])
        elif len(c) == 3 and c[0].isupper() and wp and len(c[1]) < 40:
            al.append([c[0], c[1], flags(c[2])])
    for row in re.findall(r'<tr[^>]*>(.*?)</tr>', page[i:page.find('</table>', i)], re.S):
        c = cells(row)
        if len(c) == 2 and c[0]:
            tr.append([c[0], flags(c[1])])
    return {'weapons': wp, 'allegiances': al, 'traits': tr}


def size(page):
    """number of operatives in a kill team"""
    i = page.find('id="Operative-Selection"')
    t = text(page[i if i > 0 else page.find('Archetype'):page.find('id="Datacards"')])
    m = re.search(r'\bOperatives\b(.*)', t)
    # two operatives that count as one selection are part of the selections above them
    return sum(int(x) for x in re.findall(r'(?<![\w"])(\d+) [A-Z][A-Z ‑-]+ (?:operatives?|with one)\b(?! \(still)', m.group(1) if m else ''))


def composition(page, ops):
    """who may be in the kill team: groups [number, [operatives]] and how often one operative may be taken (default once)"""
    i = page.find('id="Operatives"')
    t = text(page[i:min(x for x in (page.find('id="' + k + '"', i) for k in ('Marker-Token-Guide', 'Faction-Rules')) if x > 0)])
    names = [o['n'] for o in ops]
    full = lambda s: [n for n in names if re.search(r'\b' + re.escape(' '.join(n.upper().split()[-len(s.split()):])) + r'$', s)]
    parts = re.split(r'(?<![\w"])(\d+) ([A-Z][A-Z ‑-]+?) (?:operatives?|with one)\b', t)
    pick = []
    for n, name, body in zip(parts[1::3], parts[2::3], parts[3::3]):
        name = name.replace('-', '‑')
        one = [x for x in names if name.endswith(x.upper().replace('-', '‑').split(' ', 1)[-1]) or name.endswith(x.upper())]
        # "CANOPTEK CIRCLE ACCELERATOR" is the Canoptek Macrocyte Accelerator: the last word, if only one operative has it
        if not one:
            one = [x for x in names if x.upper().split()[-1] == name.split()[-1]]
            one = one if len(one) == 1 else []
        inside = [x for x in names if any(re.search(r'\b' + re.escape(y) + r'\b', body) for y in (x.upper(), x.upper().split(' ', 1)[-1], ' '.join(x.upper().split(' ')[2:])) if y)]
        pick.append([int(n), one if one and 'selected from' not in body[:20] else inside])
    most = {}

    def ends(x):
        """operatives with this title; WARRIOR is the Hearthkyn Warrior, not the Hearthkyn Jump Pack Warrior"""
        l = [n for n in names if n.upper().endswith(x)]
        return [n for n in l if not any(m != n and n.upper().startswith(m.upper()[:-len(x)]) for m in l)]

    word = {'two': 2, 'three': 3, 'four': 4, 'five': 5}
    m = re.search(r'Other than ([A-Z](?:[A-Z ,]| and )*?)(?: operatives)?, your kill team can only include each', t)
    for x in re.split(r', | OR | AND | and ', m.group(1)) if m else []:
        for n in ends(x.strip()):
            most[n] = 99
    for c, x in re.findall(r'up to (\w+) ([A-Z][A-Z ]+?) operatives', t):
        for n in ends(x):
            most[n] = word.get(c, most.get(n, 1))
    for n in names:
        entries = len(re.findall(r'\b' + re.escape(n.upper().split(' ', 1)[-1]) + r' with one of', t))
        if entries > 1 and n not in most:
            most[n] = entries
    # "3 WARRIOR operatives": always that many of the same operative
    for n, l in pick:
        if n > 1 and len(l) == 1:
            most.setdefault(l[0], n)
    # the Wolf Scouts page leaves out the word "operative"
    one = next((n for n in names if n.endswith('Fenrisian Wolf')), None)
    if one:
        pick.insert(0, [1, [one]])
    return pick, most


def tokens(page):
    """the tokens and markers that belong to the team, by name"""
    i = page.find('<h2 id="Marker-Token-Guide"')
    if i < 0:
        return []
    return [text(x) for x in re.findall(r'text-align:center">(.*?)</div>', page[i:page.find('id="Faction-Rules"', i)])]


def fmt(x, ind=0):
    """JSON with short lists and objects on one line"""
    one = json.dumps(x, ensure_ascii=False)
    if len(one) + ind <= 150 or not isinstance(x, (list, dict)):
        return one
    pad = ' ' * (ind + 1)
    if isinstance(x, list):
        return '[\n' + ',\n'.join(pad + fmt(y, ind + 1) for y in x) + '\n' + ' ' * ind + ']'
    return '{\n' + ',\n'.join(pad + json.dumps(k) + ': ' + fmt(v, ind + 1) for k, v in x.items()) + '\n' + ' ' * ind + '}'


def dump(path, data):
    s = fmt(data)
    open(path, 'w', encoding='utf-8').write(s + '\n')
    print('wrote', os.path.relpath(path), len(s), 'characters')


def main(a):
    src = None
    if '--from' in a:
        i = a.index('--from')
        src = a[i + 1]
        del a[i:i + 2]
    os.makedirs(OUT, exist_ok=True)
    if '--known' in a:
        a.remove('--known')
        a += [f[5:-5] for f in sorted(os.listdir(OUT)) if f.startswith('team-')]
    if '--npo' in a:
        a.remove('--npo')
        page = fetch(NEM, src)
        cards = [c for c in datacards(page) if c.get('w')]
        dump(os.path.join(OUT, 'npo.json'), dict(source=BASE + NEM + '/', cards=cards, **nemesis(page)))
    for slug in a:
        t = team(slug, src)
        if not t['ops']:
            sys.exit('no datacards found for ' + slug + ': has the page changed?')
        dump(os.path.join(OUT, 'team-' + slug + '.json'), t)
        print('  %d operatives, %d weapons, %d ploys, %d equipment, %d faction rules, %s' % (
            len(t['ops']), sum(len(o['wp']) for o in t['ops']), len(t['ploys']), len(t['eq']), len(t['fac']), ', '.join(t['arch'])))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1:])

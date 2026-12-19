#!/usr/bin/env python3
"""Build the standalone Kill Team Tracker from the Claude artifact.

Usage (from the repository root):
    python3 tools/build.py --artifact-version <id> [--note "text"]

Reads   source/artifact.html  (the artifact's index.html, unchanged)
Writes  index.html, sw.js, version.json, download/KillTeamTracker.html, CHANGELOG.md
Each run increases the app version by 1 and archives it in versions/vN/. See RECOVERY.md.
"""
import argparse, base64, datetime, hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)

ap = argparse.ArgumentParser()
ap.add_argument('--artifact-version', required=True)
ap.add_argument('--note', default='')
ap.add_argument('--keep-version', action='store_true', help='rebuild without bumping the app version')
args = ap.parse_args()

src = open(P('source', 'artifact.html'), encoding='utf-8').read()
sha = hashlib.sha256(src.encode('utf-8')).hexdigest()
vfile = P('version.json')
old = json.load(open(vfile)) if os.path.exists(vfile) else {'app_version': 0}
ver = old['app_version'] if args.keep_version else old['app_version'] + 1
today = datetime.date.today().isoformat()
vinfo = {'app_version': ver, 'tag': f'v{ver}', 'artifact_version': args.artifact_version,
         'artifact_sha256': sha, 'built': today}

def rep(a, b, many=False):
    global src
    n = src.count(a)
    if (n < 1) if many else (n != 1):
        sys.exit(f'Build stopped: expected exactly one match for:\n{a[:120]}\n(found {src.count(a)}). '
                 'The artifact layout changed; adjust tools/build.py.')
    src = src.replace(a, b)

rep('<meta name="viewport" content="width=device-width,initial-scale=1">',
'''<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#121411">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="Kill Team">
<meta name="kt-app-version" content="''' + f"v{ver} · {args.artifact_version} · {today}" + '''">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">''')
rep('''<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&display=swap">''',
'<link rel="stylesheet" href="fonts/fonts.css">')
rep('#top .sp{flex:1}', '#top .sp{flex:1}\n#top{padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}\nbody{padding-bottom:env(safe-area-inset-bottom)}\n#appmenu{position:relative}#appmenu summary{list-style:none;cursor:pointer;border:1px solid var(--line);background:var(--pan2);border-radius:8px;padding:6px 12px;min-height:40px;display:flex;align-items:center}#appmenu summary::-webkit-details-marker{display:none}\n#appmenu .mn{position:absolute;right:0;top:46px;z-index:30;background:var(--pan);border:1px solid var(--line);border-radius:10px;padding:10px;display:grid;gap:6px;width:260px;box-shadow:0 8px 24px rgba(0,0,0,.5)}\n#appmenu .mn button{text-align:left}#appmenu .mn p{margin:0;font-size:13px;color:var(--mut)}#appmenu .mn .vv{color:var(--ink);font-weight:600}')
rep('''  <button id="b-setup" data-a="tosetup">Aufstellung</button>''',
'''  <button id="b-setup" data-a="tosetup">Aufstellung</button>
  <details id="appmenu"><summary aria-label="Menü">⋯</summary><div class="mn">
    <button data-x="export">Backup speichern</button>
    <button data-x="import">Backup laden…</button>
    <input type="file" id="x-file" accept="application/json,.json" hidden>
    <button data-ex="open" id="x-ex">▶ Beispielspiel</button>
    <p id="x-msg">Sichert laufendes Spiel, Aufstellung, Roster, Ploys und gemerkte Waffen als Datei.</p>
    <p class="vv">Version ''' + f'v{ver}' + '''</p>
    <p>Claude ''' + args.artifact_version + ''' · Build ''' + today + '''</p>
    <p id="x-ver"></p>
  </div></details>''')
rep('''window.claude?.hot?.snapshot?.(()=>S);''', '''/* ================= STANDALONE: BACKUP & OFFLINE ================= */
(()=>{const EN=typeof KT_LANG!=='undefined'&&KT_LANG==='en';const T=(de,en)=>EN?en:de;const msg=t=>{$('x-msg').textContent=t;};
 try{document.querySelector('[data-x=export]').textContent=T('Backup speichern','Save backup');document.querySelector('[data-x=import]').textContent=T('Backup laden…','Load backup…');$('x-ex').textContent=T('▶ Beispielspiel','▶ Example game');$('x-msg').textContent=T('Sichert laufendes Spiel, Aufstellung, Roster, Ploys und gemerkte Waffen als Datei.','Saves the current game, setup, rosters, ploys and saved weapons as a file.');}catch(e){}
 document.addEventListener('click',e=>{if(e.target.closest('#x-ex'))$('appmenu').open=false;const b=e.target.closest('[data-x]');if(!b)return;
  if(b.dataset.x==='export'){const data={app:'kt-tracker',v:1,appVersion:''' + f"'v{ver}'" + ''',at:new Date().toISOString(),state:S,lib:LIB};const blob=new Blob([JSON.stringify(data)],{type:'application/json'});
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='killteam-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);msg(T('Backup erstellt.','Backup saved.'));}
  if(b.dataset.x==='import')$('x-file').click();});
 $('x-file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!=='kt-tracker'||!d.state||!d.state.cfg)throw 0;
   S=Object.assign(defS(),d.state);LIB=d.lib||{};ls.set(LK,LIB);if(!S.g&&S.view==='game')S.view='setup';K.build(true);render();msg(T('Backup geladen.','Backup loaded.'));$('appmenu').open=false;}catch(err){msg(T('Die Datei ist kein gültiges Backup.','This file is not a valid backup.'));}e.target.value='';};r.readAsText(f);});
 if('serviceWorker' in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('sw.js').then(()=>{$('x-ver').textContent=T('Offline verfügbar.','Available offline.');}).catch(()=>{});}
})();
window.claude?.hot?.snapshot?.(()=>S);''', many=True)
open(P('index.html'), 'w', encoding='utf-8').write(src)

# single-file download for PC (fonts and favicon inlined, no service worker)
css = open(P('fonts', 'fonts.css')).read()
css = re.sub(r'url\((.*?\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode(open(P('fonts', m.group(1)), 'rb').read()).decode() + ')', css)
one = src.replace('<link rel="stylesheet" href="fonts/fonts.css">', '<style>' + css + '</style>')
one = one.replace('href="favicon-32.png"', 'href="data:image/png;base64,' + base64.b64encode(open(P('favicon-32.png'), 'rb').read()).decode() + '"')
one = one.replace('<link rel="manifest" href="manifest.webmanifest">\n', '').replace('<link rel="apple-touch-icon" href="apple-touch-icon.png">\n', '')
os.makedirs(P('download'), exist_ok=True)
open(P('download', 'KillTeamTracker.html'), 'w', encoding='utf-8').write(one)

# service worker with versioned cache
sw = open(P('tools', 'sw.template.js')).read().replace('__VERSION__', f'kt-v{ver}')
open(P('sw.js'), 'w').write(sw)

json.dump(vinfo, open(vfile, 'w'), indent=2); open(vfile, 'a').write('\n')

# archive: every version keeps its own copy, so it can be restored without git
arch = P('versions', f'v{ver}')
os.makedirs(arch, exist_ok=True)
import shutil
shutil.copyfile(P('source', 'artifact.html'), os.path.join(arch, 'artifact.html'))
shutil.copyfile(P('download', 'KillTeamTracker.html'), os.path.join(arch, 'KillTeamTracker.html'))
shutil.copyfile(vfile, os.path.join(arch, 'version.json'))

if not args.keep_version:
    cl = P('CHANGELOG.md')
    body = open(cl).read() if os.path.exists(cl) else '# Changelog\n\nNewest first. Each version is archived in versions/vN/ and its commit message starts with "vN:".\n'
    head, _, rest = body.partition('\n\n')
    rest = rest.split('\n', 1)[1] if rest.startswith('Newest first') else rest
    entry = f'## v{ver} ({today})\n- Artifact version: `{args.artifact_version}`\n- Artifact SHA-256: `{sha[:16]}…`\n' + (f'- {args.note}\n' if args.note else '')
    open(cl, 'w').write(head + '\n\nNewest first. Each version is archived in versions/vN/ and its commit message starts with "vN:".\n\n' + entry + ('\n' + rest.lstrip('\n') if rest.strip() else ''))
print(json.dumps(vinfo))

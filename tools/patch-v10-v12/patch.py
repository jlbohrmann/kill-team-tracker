import re,sys,json,os
path=sys.argv[1]
s=open(path,encoding='utf-8').read()
A=s.index("if(KT_LANG==='en')\n{")
B=s.index("\nelse\n{",A)
E=s.index("</script>",B)
head,en,de,tail=s[:A],s[A:B],s[B:E],s[E:]
mod=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mod.js'),encoding='utf-8').read()

SSL={
'en':r"""{gen:'General',tabs:'Setup sections',secret:'Secret selection on one device',
 secOff:'Off: both players see everything. Use this when you set up together or on two devices.',
 secOn:it=>'On: each player fills in their own section alone and hides it again before handing the device over. Hidden until the game starts: '+it.map(k=>({ops:'operatives for the battle',equip:'equipment',tac:'Tac Op (stays hidden until its reveal)',strat:'strategy'})[k]||k).join(', ')+'. The selections are revealed together when the game starts.',
 stOk:'confirmed ✓',stOpen:'not confirmed yet',
 next:t=>'Next: '+t+' →',back:'← Back to General',
 handTo:n=>'This section is private. Hand the device to <b>'+n+'</b>.',
 open:n=>'I am '+n+': show my selection',
 done:'Selection confirmed. Opening it again lets the player change it; it then has to be confirmed again.',
 priv:n=>'🔒 Private: '+n+' should not look at the screen now.',
 doneNext:n=>'✓ Done: hide and hand over to '+n,doneEnd:'✓ Done: hide my selection',
 hidden:n=>'Selection of '+n+' hidden.',
 confirm:(n,k)=>n+' must confirm their selection (section '+k+').',
 revealed:'Both selections revealed. Tac Ops stay hidden until their reveal.',
 eqMax:(n,c)=>'Too much equipment for '+n+': '+c+' of max. 4 options.',
 noTac:'No Tac Op selected yet: in Approved Ops it is selected secretly before the battle.',
 size:(a,b)=>a+' operatives entered; this kill team normally fields '+b+'. Check the team selection rules.',
 lead:n=>n?'More than one leader selected.':'No leader selected.',
 needCrit:'Determine the Crit Op first: select it here in the step or in Setup → General.',critLab:'Crit Op',critSel:'Select…',
 needTac:n=>'Tac Op missing for '+n+'. Each player selects it privately: Setup → their own section → Tac Op (the game in progress is kept).',
 legR:'red',legB:'blue',legG:'green',dzOr:'orange map zone',dzTbd:'drop zones: chosen in the game by the player with the initiative',
 dzT:'Drop zones',dzP:(w,o)=>'<b>'+w+'</b> has the initiative and selects a drop zone. '+o+' gets the other one.',
 dzO:'Orange drop zone',dzG:'Grey drop zone',dzRes:(a,b)=>a+': orange drop zone · '+b+': grey drop zone.',
 dzH:'Orange and grey as on the map card. In the 3D view each drop zone then shows its owner\'s colour.',
 dzLog:(n,z)=>n+' selects the '+z.toLowerCase(),needDz:n=>n+' (initiative) must select a drop zone first.',
 selT:'Select operatives, equipment and Tac Op',selS:'Each player opens their own section alone, selects and confirms. Both selections are revealed together when you continue.',selO:'Each player selects operatives, equipment and Tac Op in their section.',
 selBtn:'Select privately',selEd:'Edit',nOps:n=>n+' operatives',needOps:n=>'No operatives selected for '+n+' yet.',
 logRev:'Operatives and equipment revealed',
 later:'Operatives, equipment and Tac Op can also be selected later: the game asks for them after the drop zones are allocated, as in the official sequence.',
 abil:'Abilities',dc:'Datacard',dcFull:'Full datacard',mv:'Move',sv:'Save',noAb:'No abilities stored.',noTpl:'No stored stats for this operative: see your team\'s datacards.',
 abOnT:'Operative abilities are on: the tracker applies them where it can.',abOffT:'Operative abilities are off: shown for reference only (turn them on in Setup → General).',
 noFac:'No faction rules stored for this team. See the official team rules.',sPl:'Strategy Ploys',fPl:'Firefight Ploys',
 frOnT:'Faction rules are on: the tracker applies them.',frOffT:'Faction rules are off (quick game): shown for reference only.',pdf:'Official team rules (PDF)',wah:'Full text on Wahapedia',
 frT:'Faction rules',frBtn:'Faction rules',active:'Ploys this TP'}""",
'de':r"""{gen:'Allgemein',tabs:'Bereiche der Aufstellung',secret:'Geheime Auswahl auf einem Gerät',
 secOff:'Aus: Beide sehen alles. Passt, wenn ihr gemeinsam oder auf zwei Geräten aufstellt.',
 secOn:it=>'An: Jeder füllt seinen Bereich allein aus und verbirgt ihn wieder, bevor er das Gerät weitergibt. Verdeckt bis zum Spielstart: '+it.map(k=>({ops:'Operatoren für die Schlacht',equip:'Ausrüstung',tac:'Tac Op (bleibt bis zu ihrem Aufdecken verdeckt)',strat:'Strategie'})[k]||k).join(', ')+'. Beim Spielstart werden die Auswahlen gleichzeitig aufgedeckt.',
 stOk:'bestätigt ✓',stOpen:'noch nicht bestätigt',
 next:t=>'Weiter: '+t+' →',back:'← Zurück zu Allgemein',
 handTo:n=>'Dieser Bereich ist privat. Gib das Gerät an <b>'+n+'</b>.',
 open:n=>'Ich bin '+n+': meine Auswahl zeigen',
 done:'Auswahl bestätigt. Wer sie wieder öffnet, kann sie ändern; danach muss sie neu bestätigt werden.',
 priv:n=>'🔒 Privat: '+n+' schaut jetzt bitte nicht auf den Bildschirm.',
 doneNext:n=>'✓ Fertig: verbergen und an '+n+' übergeben',doneEnd:'✓ Fertig: meine Auswahl verbergen',
 hidden:n=>'Auswahl von '+n+' verborgen.',
 confirm:(n,k)=>n+' muss die eigene Auswahl bestätigen (Bereich '+k+').',
 revealed:'Beide Auswahlen aufgedeckt. Tac Ops bleiben bis zu ihrem Aufdecken verdeckt.',
 eqMax:(n,c)=>'Zu viel Ausrüstung bei '+n+': '+c+' von max. 4 Optionen.',
 noTac:'Noch keine Tac Op gewählt: In den Approved Ops wird sie vor der Schlacht verdeckt gewählt.',
 size:(a,b)=>a+' Operatoren eingetragen; dieses Kill Team stellt normalerweise '+b+'. Prüfe die Auswahlregeln des Teams.',
 lead:n=>n?'Mehr als ein Anführer gewählt.':'Kein Anführer gewählt.',
 needCrit:'Lege zuerst die Crit Op fest: hier im Schritt wählen oder in Aufstellung → Allgemein.',critLab:'Crit Op',critSel:'Wählen…',
 needTac:n=>'Tac Op fehlt bei '+n+'. Jeder wählt sie privat: Aufstellung → eigener Bereich → Tac Op (das laufende Spiel bleibt erhalten).',
 legR:'rot',legB:'blau',legG:'grün',dzOr:'orange Kartenzone',dzTbd:'Drop Zones: wählt im Spiel, wer die Initiative hat',
 dzT:'Drop Zones',dzP:(w,o)=>'<b>'+w+'</b> hat die Initiative und wählt eine Drop Zone. '+o+' bekommt die andere.',
 dzO:'Orange Drop Zone',dzG:'Graue Drop Zone',dzRes:(a,b)=>a+': orange Drop Zone · '+b+': graue Drop Zone.',
 dzH:'Orange und grau wie auf der Karte. In der 3D-Ansicht zeigt jede Drop Zone danach die Farbe ihres Besitzers.',
 dzLog:(n,z)=>n+' wählt die '+z,needDz:n=>n+' (Initiative) muss zuerst eine Drop Zone wählen.',
 selT:'Operatoren, Ausrüstung und Tac Op wählen',selS:'Jeder öffnet allein seinen Bereich, wählt und bestätigt. Beim Weitergehen werden beide Auswahlen gleichzeitig aufgedeckt.',selO:'Jeder wählt in seinem Bereich Operatoren, Ausrüstung und Tac Op.',
 selBtn:'Privat wählen',selEd:'Bearbeiten',nOps:n=>n+' Operatoren',needOps:n=>'Für '+n+' sind noch keine Operatoren gewählt.',
 logRev:'Operatoren und Ausrüstung aufgedeckt',
 later:'Operatoren, Ausrüstung und Tac Op können auch später gewählt werden: Das Spiel fragt danach, sobald die Drop Zones verteilt sind, wie im offiziellen Ablauf.',
 abil:'Fähigkeiten',dc:'Datenkarte',dcFull:'Ganze Datenkarte',mv:'Move',sv:'Save',noAb:'Keine Fähigkeiten hinterlegt.',noTpl:'Keine hinterlegten Werte für diesen Operator: siehe Datenkarten des Teams.',
 abOnT:'Operator-Fähigkeiten sind an: Der Tracker wendet sie an, wo er kann.',abOffT:'Operator-Fähigkeiten sind aus: nur zum Nachlesen (in Aufstellung → Allgemein einschalten).',
 noFac:'Für dieses Team sind keine Fraktionsregeln hinterlegt. Siehe offizielle Teamregeln.',sPl:'Strategy Ploys',fPl:'Firefight Ploys',
 frOnT:'Fraktionsregeln sind an: Der Tracker wendet sie an.',frOffT:'Fraktionsregeln sind aus (schnelles Spiel): nur zum Nachlesen.',pdf:'Offizielle Teamregeln (PDF)',wah:'Volltext auf Wahapedia',
 frT:'Fraktionsregeln',frBtn:'Fraktionsregeln',active:'Ploys in diesem TP'}"""}

REG_TOP="""/* ===== Registries (future-proof): modes, packs, killzones. Built-in modes map to themselves; an added mode says which built-in flow it follows (like). See EXTENDING.md ===== */
const MODES={pvp:{like:'pvp',secret:true,secretItems:['ops','equip','tac']},pve:{like:'pve'},njo:{like:'njo'},nvs:{like:'nvs',secret:true,secretItems:['ops','equip','strat']}};
const ML=m=>{const d=MODES[m];return d&&d.like||m;};
const PACKLIST=['ao26','ao25','ao24','prelim'],KZ3D=['volkus','gallowdark','tombworld','bheta','armageddon','hivesprawl'];
"""
EXT="""/* ===== Extensions: window.KTX (EXTENSIONS block at the top of the file) adds kill teams, mission packs, killzones, equipment and modes without changing the engine ===== */
const xL=v=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length&&Object.keys(v).every(k=>k==='de'||k==='en')?(v[KT_LANG]??v.en??v.de):v;
function applyExt(){const X=window.KTX;if(!X||typeof X!=='object')return;
 const run=(n,f)=>{try{f();}catch(e){console.warn('KTX '+n,e);}};
 run('teams',()=>(X.teams||[]).forEach(t0=>{const t=xL(t0);if(!t||!t.slug||TEAM[t.slug])return;let g0=TEAMS.find(x=>x[0]===t.group);if(!g0){g0=[t.group||'Other',[]];TEAMS.push(g0);}g0[1].push([xL(t.name)||t.slug,t.slug]);g0[1].sort((a,b)=>a[0].localeCompare(b[0]));TEAM[t.slug]=xL(t.name)||t.slug;if(t.data){const d=Object.assign({upd:'',arch:[],size:0,sel:'',ops:[],ploys:[],eq:[]},xL(t.data));d.ops.forEach(o=>{o.wp=o.wp||[];o.ab=o.ab||[];});TD[t.slug]=d;}if(t.pdf)GWPDF[t.slug]=t.pdf;}));
 run('packs',()=>Object.entries(X.packs||{}).forEach(([k,p0])=>{if(PACKS[k])return;const p=xL(p0);PACKS[k]=Object.assign({url:'the-rules/the-missions',kill:KT_A,prim:true,cards:true,crit:[],tac:null},p);if(!p.hidden)PACKLIST.push(k);}));
 run('killzones',()=>Object.entries(X.killzones||{}).forEach(([k,z])=>{if(KZ[k])return;KZ[k]=Object.assign({url:'the-rules/killzones',d:'',act:[],rules:[]},xL(z));}));
 run('equip',()=>(X.equip||[]).forEach(e0=>{const e=xL(e0);if(Array.isArray(e)&&e.length>=4&&!EQUIP.find(x=>x[0]===e[0]))EQUIP.push(e);}));
 run('modes',()=>Object.entries(X.modes||{}).forEach(([k,m0])=>{const m=xL(m0);if(MODES[k]||!m||!MODES[m.like])return;MODES[k]=Object.assign({},m);MODEOPT.push([k,m.n||k]);}));}
function ktMigrate(){const C=S.cfg;if(!MODES[C.mode])C.mode='pvp';if(!PACKS[C.pack]||!PACKLIST.includes(C.pack))C.pack='ao26';if(!KZ[C.kz]){C.kz='volkus';C.layout='';}
 if(!Array.isArray(C.ok))C.ok=[false,false];if(!Array.isArray(C.p)||C.p.length<2)C.p=[defP(0),defP(1)];C.p.forEach((p,i)=>{const d=defP(i);Object.keys(d).forEach(k=>{if(p[k]==null)p[k]=d[k];});});
 if(S.stab!=='p0'&&S.stab!=='p1')S.stab='gen';}
"""

def one(src,a,b,cnt=1):
    n=src.count(a)
    assert n==cnt,(a[:80],n,cnt)
    return src.replace(a,b)

TXT={'en':[
 ("How the tracker helps: the current step with a checklist is shown on the left.","How the tracker helps: the current step with a checklist is shown in the step card (next to the tools on a wide screen, above them on a phone)."),
 ("<li>The current step with a checklist is always on the left. <b>Next</b> takes you to the next one.</li><li>The tools are on the right: 3D killzone,","<li>The step card always shows the current step with a checklist. <b>Next</b> takes you to the next one.</li><li>The tool tabs sit next to it on a wide screen and below it on a phone: 3D killzone,"),
 ("The bar at the top left shows which TP you are in.","The bar in the header at the top shows which TP you are in."),
],'de':[
 ("So hilft dir der Tracker: Links steht der aktuelle Schritt mit Checkliste.","So hilft dir der Tracker: Die Schrittkarte zeigt den aktuellen Schritt mit Checkliste (auf breiten Bildschirmen neben den Werkzeugen, auf dem Handy darüber)."),
 ("<li>Links steht immer der aktuelle Schritt mit Checkliste. Mit <b>Weiter</b> geht es zum nächsten.</li><li>Rechts liegen die Werkzeuge: Killzone in 3D,","<li>Die Schrittkarte zeigt immer den aktuellen Schritt mit Checkliste. Mit <b>Weiter</b> geht es zum nächsten.</li><li>Die Werkzeug-Tabs liegen auf breiten Bildschirmen daneben, auf dem Handy darunter: Killzone in 3D,"),
 ("Der Balken oben links zeigt, in welchem TP ihr seid.","Der Balken in der Kopfzeile oben zeigt, in welchem TP ihr seid."),
]}

def patch(src,lang):
    src=one(src,"/* ================= DATA ================= */\n","/* ================= DATA ================= */\n"+REG_TOP)
    src=re.sub(r"\b(S\.cfg|C)\.mode([!=]==)'(pvp|pve|njo|nvs)'",r"ML(\1.mode)\2'\3'",src)
    src=one(src,"const PK=()=>PACKS[pve()?'joint':ML(S.cfg.mode)==='nvs'?'nemo':S.cfg.pack];","const PK=()=>PACKS[(MODES[S.cfg.mode]||{}).pack||(pve()?'joint':ML(S.cfg.mode)==='nvs'?'nemo':S.cfg.pack)]||PACKS.ao26;")
    src=one(src,"['ao26','ao25','ao24','prelim'].map","PACKLIST.map")
    src=one(src,"['volkus','gallowdark','tombworld','bheta','armageddon','hivesprawl'].includes(k)","KZ3D.includes(k)")
    src=one(src,"const MODEOPT=","const MODEOPT=")
    i=src.index("const MODEOPT=");j=src.index("\n",src.index("const modeOpts=",i))+1
    src=src[:j]+EXT+src[j:]
    src=one(src,"if(saved&&saved.cfg&&saved.v===1){S=Object.assign(defS(),saved);}","if(saved&&saved.cfg&&saved.v===1){S=Object.assign(defS(),saved);}\n try{ktMigrate();}catch(e){console.warn(e);}")
    src=one(src,"function start(data){\n","function start(data){\n try{applyExt();}catch(e){console.warn(e);}\n")
    src=one(src,"if(tu)renderTut();else if(sv)renderSetup();else renderStep();","if(tu)renderTut();else if(sv){renderSetup();ssApply();}else{renderStep();ssStepApply();ssActApply();}")
    src=one(src,"function setupProblem(){{const f=frProblem();if(f)return f;}","function setupProblem(){if(lateSel())return ssEqProblem()||frProblem()||'';return ssEqProblem()||setupProblem0()||ssPost();}\nfunction setupProblem0(){{const f=frProblem();if(f)return f;}")
    src=one(src,'<div class="sec"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">','<div class="sec" data-ss="gen"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">',2)
    src=one(src,'<div class="sec"><h2 style="color:var(--p0)">','<div class="sec" data-ss="p0"><h2 style="color:var(--p0)">',2)
    src=one(src,'<div class="sec"><h2 style="color:${col(1)}">','<div class="sec" data-ss="p1"><h2 style="color:${col(1)}">',2)
    for a,b in TXT[lang]: src=one(src,a,b)
    src=one(src,"function canAdvance(){","function canAdvance(){const w0=ssAdv();if(w0)return w0;return canAdvance0();}\nfunction canAdvance0(){")
    src=one(src,"])+iniBox;}","])+iniBox+ssCritPick();}")
    src=one(src,"function enter(st){const G=g();G.step=st;G.ck={};","function enter(st){if(st==='pre-deploy')ssLoad();const G=g();G.step=st;G.ck={};")
    src=one(src,"ca=dz.sw?c1:c0,cb=dz.sw?c0:c1","ca=(!!dz.sw!==dzFl())?c1:c0,cb=(!!dz.sw!==dzFl())?c0:c1")
    src,n=re.subn(r"' · (?:red|rot): '\+pname\(dz\.sw\?1:0\)\+' · '\+\(pve\(\)\?'[a-zü]+':'[a-z]+'\)\+': '\+pname\(dz\.sw\?0:1\)","dzLeg(dz)",src);assert n==1
    src=one(src,"function render(){renderTop();renderScore();","function render(){renderTop();renderScore();ssScoreApply();")
    src=one(src,"function infoContent(k){","function infoContent(k){{const x0=ssInfo(k);if(x0)return x0;}")
    src=one(src,"kwObserve();requestAnimationFrame(kwRun);","window.KT_KW=kwify;kwObserve();requestAnimationFrame(kwRun);")
    i=src.index("function opExtra(");j=src.index("\n return h;}",i);src=src[:j]+"\n return h+ssDcRow(s,o,t);}"+src[j+len("\n return h;}"):]
    m=mod.replace('__SSL__',SSL[lang])
    src=one(src,"/* ================= BOOT ================= */","%s\n/* ================= BOOT ================= */"%m)
    return src
en=patch(en,'en');de=patch(de,'de')
CSS="""<style>
.sstabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 16px}
.sstabs button{display:flex;align-items:center;justify-content:center;gap:6px;padding:6px 8px;font-family:var(--hd);font-size:17px;font-weight:600;line-height:1.1;border-bottom:3px solid var(--c);text-align:center}
.sstabs button.on{background:#3b4036;border-color:var(--ink);border-bottom-color:var(--c)}
.sstabs .ssn{display:inline-grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;border:1px solid currentColor;font-size:13px}
.sstabs .ssl{overflow:hidden;text-overflow:ellipsis}
.sstabs .sst{font-size:14px}
@media(max-width:520px){.sstabs button{flex-direction:column;gap:2px;font-size:15px;padding:6px 4px}.sstabs .ssl{white-space:normal}}
.sscover{text-align:center;padding:36px 14px;border:2px dashed var(--c);border-radius:12px;margin:8px 0 16px;display:grid;gap:10px;justify-items:center}
.sscover .sslock{font-size:44px;line-height:1}.sscover h2{color:var(--c)}.sscover p{margin:0;max-width:46ch}
.sshint{font-size:14px;background:#2a1f1d;border:1px solid #8a3a33;border-radius:8px;padding:6px 10px;margin:8px 0}
.sslockbar{position:sticky;bottom:0;z-index:5;background:var(--pan);border-top:1px solid var(--line);padding:10px 0 4px;margin-top:12px;display:grid;gap:6px}
.ssnext{justify-content:flex-end;margin-top:14px}
.acts button i{white-space:nowrap;flex:none}
#info{z-index:10001}
.pl .ssx{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-top:4px}
.ssdc{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
</style>
"""
EXTB="""<script>
/* EXTENSIONS: add new kill teams, mission packs, killzones, equipment or game modes here without touching the engine.
   Format and examples: EXTENDING.md in the app repository. Texts can be given as {de:'…',en:'…'}. Empty by default. */
window.KTX=window.KTX||{teams:[],packs:{},killzones:{},equip:[],modes:{}};
</script>
"""
k=head.rindex("<script>\nvar KT_LANG=")
head=head[:k]+CSS+EXTB+head[k:]
tail=one(tail,"${st.b}`;\n","${st.b}`;window.KT_KW&&KT_KW($x('kx-step'));\n")
tail=one(tail,"+h;p.hidden=false;p.scrollTop=0;}","+h;p.hidden=false;p.scrollTop=0;window.KT_KW&&KT_KW(p);}")
open(path,'w',encoding='utf-8').write(head+en+de+tail)
print('patched')

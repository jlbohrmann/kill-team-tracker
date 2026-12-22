"""v15: AO2024 maps (Volkus, Gallowdark, Bheta-Decima 1-6) built from Herbert's photos of the
printed AO2024 map sheet + 'preliminary map' marking for maps with missing information.
Usage: python3 apply.py <artifact.html>  (edits in place, both language branches)"""
import json,sys,os
H=os.path.dirname(os.path.abspath(__file__))
f=sys.argv[1];s=open(f).read()
def rep(a,b,n=2):
    c=s.count(a)
    assert c==n,(a[:80],c)
    return s.replace(a,b)
V=json.load(open(H+'/vol24.json'));B=json.load(open(H+'/bheta24.json'))
def body(d): return json.dumps(d,separators=(',',':'))[1:-1]
s=rep('const OFFL={','const OFFL={'+body(V)+',')
s=rep('const OFFL2={','const OFFL2={'+body(B)+',')
# AO2024 Gallowdark maps 1-6 are identical to the AO2025 ones (checked wall by wall against the photos):
# alias them, with neutral objective markers as printed on the AO2024 sheet.
dec=json.JSONDecoder();pos=0;out=[]
while True:
    i=s.find('const OFFL2={',pos)
    if i<0: break
    j=i+len('const OFFL2=');_,end=dec.raw_decode(s[j:]);end+=j
    assert s[end]==';'
    out.append(s[pos:end+1]+"\n['1','2','3','4','5','6'].forEach(n=>{const a=OFFL2['ao25-gallowdark-'+n];if(a)OFFL2['ao24-gallowdark-'+n]=Object.assign({},a,{mk:a.mk.map(m=>[m[0],m[1],'or'])});});")
    pos=end+1
out.append(s[pos:]);s=''.join(out)
assert s.count("OFFL2['ao24-gallowdark-'+n]")==2
s=rep("const OFFX=id=>!!(OFFL[id]||(typeof OFFL2!=='undefined'&&OFFL2[id]));",
 "const OFFX=id=>!!(OFFL[id]||(typeof OFFL2!=='undefined'&&OFFL2[id]));\n/* maps with missing information: shown as 'preliminary map' (italic) */\nconst PRELIM={'ao25-octarius':1,'ao24-generic':1};const isPre=id=>!!id&&!!PRELIM[String(id).replace(/-\\d+$/,'')];")
EN,DE=s.split('Beispiel-Aufbau',1) if False else (None,None)
# language-specific parts: split at German layoutSel
i=s.index("Beispiel-Aufbau':'Keine Karte'}</option>")
en,de=s[:i],s[i:]
def r1(t,a,b):
    assert t.count(a)==1,(a[:70],t.count(a));return t.replace(a,b)
opt_a="'selected':''}>${esc(x[1])}${layTag(x[0])}</option>"
en=r1(en,opt_a,"'selected':''}${isPre(x[0])?' style=\"font-style:italic\"':''}>${esc(x[1])}${isPre(x[0])?' – preliminary map':layTag(x[0])}</option>")
de=r1(de,opt_a,"'selected':''}${isPre(x[0])?' style=\"font-style:italic\"':''}>${esc(x[1])}${isPre(x[0])?' – vorläufige Karte':layTag(x[0])}</option>")
en=r1(en," if(pk==='ao24'&&n)h+=' The AO 2024 maps aren\\'t available as images on Wahapedia. If needed, recreate them in the killzone tab with “Edit layout” (drop zones and markers; on Volkus also the terrain).';",
 " if(pk==='ao24'&&n)h+=C.kz==='generic'?' The general AO 2024 maps (no set killzone) aren\\'t built yet. If needed, set up drop zones and markers in the killzone tab with “Edit layout”.':' The AO 2024 maps are built from the printed Approved Ops 2024 map sheet: terrain, drop zones and objective markers, in the killzone tab in 3D and as a map view.';\n if(isPre(C.layout))h+='<br><i>Preliminary map:</i> '+(C.kz==='octarius'?'the official terrain layout is missing; only drop zones and objective markers are shown.':'this map hasn\\'t been built yet.');")
de=r1(de," if(pk==='ao24'&&n)h+=' Die Karten aus AO 2024 gibt es auf Wahapedia nicht als Bild. Stelle sie bei Bedarf im Killzone-Tab mit „Layout bearbeiten“ nach (Drop Zones und Marker; auf Volkus auch das Gelände).';",
 " if(pk==='ao24'&&n)h+=C.kz==='generic'?' Die allgemeinen AO-2024-Karten (ohne festgelegte Killzone) sind noch nicht nachgebaut. Drop Zones und Marker kannst du bei Bedarf im Killzone-Tab mit „Layout bearbeiten“ setzen.':' Die AO-2024-Karten sind nach dem gedruckten Approved-Ops-2024-Kartenbogen nachgebaut: Gelände, Drop Zones und Ziel-Marker, im Killzone-Tab in 3D und als Kartenansicht.';\n if(isPre(C.layout))h+='<br><i>Vorläufige Karte:</i> '+(C.kz==='octarius'?'das offizielle Gelände-Layout fehlt, gezeigt werden nur Drop Zones und Ziel-Marker.':'diese Karte ist noch nicht nachgebaut.');")
en=r1(en,"layName(effLay())+(S.cfg.layout&&!hasLay(S.cfg.layout)?' (not built yet)':'')","layName(effLay())+(isPre(effLay())?' (preliminary map)':'')+(S.cfg.layout&&!hasLay(S.cfg.layout)?' (not built yet)':'')")
de=r1(de,"layName(effLay())+(S.cfg.layout&&!hasLay(S.cfg.layout)?' (noch nicht nachgebaut)':'')","layName(effLay())+(isPre(effLay())?' (vorläufige Karte)':'')+(S.cfg.layout&&!hasLay(S.cfg.layout)?' (noch nicht nachgebaut)':'')")
s=en+de
# italic legend for preliminary maps
s=rep("$('kzleg').textContent=(ED?","$('kzleg').style.fontStyle=!ED&&isPre(effLay())?'italic':'';$('kzleg').textContent=(ED?")
open(f,'w').write(s);print('ok',len(s))

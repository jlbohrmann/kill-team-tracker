"""v16: Preliminary Ops may use every official Approved Ops map layout (all packs) in the layout dropdown."""
import sys
f=sys.argv[1];s=open(f).read()
a="const sl=laySlots(C.kz).filter(x=>x[2]===pk||"
assert s.count(a)==2
s=s.replace(a,"const sl=laySlots(C.kz).filter(x=>x[2]===pk||(pk==='prelim'&&!!PKS[x[2]])||")
i=s.index("Beispiel-Aufbau':'Keine Karte'}</option>");en,de=s[:i],s[i:]
def r1(t,a,b):
    assert t.count(a)==1,a;return t.replace(a,b)
en=r1(en,"\n return h+'</p>';}"," if(pk==='prelim')h=`<p class=\"hint\">Preliminary Ops has no maps of its own. You can play on any official map layout from Approved Ops 2024, 2025 and 2026 for ${esc(KZ[C.kz].n)}.`+(isPre(C.layout)?'<br><i>Preliminary map:</i> '+(C.kz==='octarius'?'the official terrain layout is missing; only drop zones and objective markers are shown.':'this map hasn\\'t been built yet.'):'');\n return h+'</p>';}")
de=r1(de,"\n return h+'</p>';}"," if(pk==='prelim')h=`<p class=\"hint\">Preliminary Ops hat keine eigenen Karten. Du kannst auf jedem offiziellen Karten-Layout aus Approved Ops 2024, 2025 und 2026 für ${esc(KZ[C.kz].n)} spielen.`+(isPre(C.layout)?'<br><i>Vorläufige Karte:</i> '+(C.kz==='octarius'?'das offizielle Gelände-Layout fehlt, gezeigt werden nur Drop Zones und Ziel-Marker.':'diese Karte ist noch nicht nachgebaut.'):'');\n return h+'</p>';}")
open(f,'w').write(en+de);print('ok')

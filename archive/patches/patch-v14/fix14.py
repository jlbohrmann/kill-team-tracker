import re
p='/tmp/w/v14.js';s=open(p).read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a)); s=s.replace(a,b)
def block(head):
    k="h:T('"+head+"'"
    i=s.index(k); a=s.rfind('\nst({',0,i)+1
    m=re.compile(r'\n(st\(\{|chap\(|/\* )').search(s,i)
    return a,m.start()+1
def repblock(head,new):
    global s
    a,b=block(head); s=s[:a]+new.strip('\n')+'\n'+s[b:]

# visibility for control range in mv
one("foes.forEach(q=>{if(!cr&&Math.hypot(q.x-x,q.y-y)-2*BR<=1&&Math.abs((q.z||0)-z)<2){",
    "foes.forEach(q=>{if(!cr&&Math.hypot(q.x-x,q.y-y)-2*BR<=1&&Math.abs((q.z||0)-z)<2&&seen(x,y,q.x,q.y)){")
one("const CEIL=v=>Math.ceil(v-0.005);",
    "const CEIL=v=>Math.ceil(v-0.005);\nfunction seen(ax,ay,bx,by){const n=40;for(let k=1;k<n;k++){if(hitsWall(ax+(bx-ax)*k/n,ay+(by-ay)*k/n,0.05))return false;}return true;}")
one("if(!cr&&!(o.charge&&last))foes","if(!cr&&!o.charge)foes")

# TP1 Warrior: rounding rule box
one("+P(T('He has APL 3, so 2AP are left, but there is nothing in reach yet.",
    "+R(T('Measuring moves:','Bewegung messen:'),T('each straight part of a move is rounded up to the next full inch: 5.9\" counts as 6\". The number on each arrow is the distance that counts.','jede gerade Teilstrecke wird auf den nächsten vollen Zoll aufgerundet: 5,9\" zählen als 6\". Die Zahl an jedem Pfeil ist die Strecke, die zählt.'))\n  +P(T('He has APL 3, so 2AP are left, but there is nothing in reach yet.")
# TP1 Heavy Gunner 4.9 -> 5
one("(Engage, Reposition 4.9\")","(Engage, Reposition 5\")")
one("(Engage, Reposition 4,9\")","(Engage, Reposition 5\")")

# TP1 Icon: Reposition + Dash
repblock('Icon Bearer behind the rubble',r"""
st({ph:PH(1,FP),who:PM,h:T('Icon Bearer: Reposition','Icon Bearer: Reposition'),fn:()=>{act('icn','E');mv('icn',[[23.2,11.7],[21.0,13.5]],{max:5});},
 b:()=>P(T(`The ${N('icn')} (Icon Bearer) also comes through the gap between ruins C and E.`,`Auch der ${N('icn')} (Icon Bearer) kommt durch die Lücke zwischen den Ruinen C und E.`))
  +R(T('Movement:','Bewegung:'),T('a move can be split into straight parts, and each part is rounded up on its own. Here he goes around the corner of ruin C: 1.7" + 2.8" count as 2" + 3" = 5", his full Move.','eine Bewegung darf aus mehreren geraden Teilstrecken bestehen, jede wird für sich aufgerundet. Hier geht er um die Ecke von Ruine C: 1,7" + 2,8" zählen als 2" + 3" = 5", sein voller Move.')),
 f:()=>fo('icn',20,{yaw:0.3})});
st({ph:PH(1,FP),who:PM,h:T('Icon Bearer: Dash behind the rubble','Icon Bearer: Dash hinter den Schutt'),fn:()=>{mv('icn',[[20.6,14.8]],{max:3});ex('icn');
  note('op:icn',T('In cover: heavy rubble H lies between him and anyone shooting from the west, within 1" of him.','In Deckung: Heavy Rubble H liegt zwischen ihm und jedem Schützen im Westen, bis 1" von ihm.'));},
 b:()=>P(T(`2nd action, <b>Dash</b> (1AP, up to 3"): 1.4", counted as 2". He now stands north of the heavy rubble ${LK('tr:H','H')}, in cover from the west and a step closer to stronghold A for the next turn.`,`2. Aktion, <b>Dash</b> (1AP, bis 3"): 1,4", gezählt als 2". Er steht jetzt nördlich der Heavy Rubble ${LK('tr:H','H')}, in Deckung gegen Westen und einen Schritt näher an Stronghold A für den nächsten Zug.`)),
 f:()=>fo('icn',20,{yaw:0.3})});
""")
# TP1 Plaguecaster to the ladder
one("mv('mpc',[[24.6,11.4],[22.8,11.2]],{max:5})","mv('mpc',[[22.9,11.8]],{max:5})")
# TP2 Icon
one("mv('icn',[[19.6,14.85],[17.05,13.25]],{max:5})","mv('icn',[[18.75,15.0],[17.1,13.1]],{max:5})")
one("1st action, <b>Reposition</b> (1AP): 5\" around the rubble to the door of stronghold A.","1st action, <b>Reposition</b> (1AP): 1.9\" + 2.5\", counted as 2\" + 3\" = 5\", past the rubble to the door of stronghold A.")
one("1. Aktion, <b>Reposition</b> (1AP): 5\" um den Schutt herum zur Tür von Stronghold A.","1. Aktion, <b>Reposition</b> (1AP): 1,9\" + 2,5\", gezählt als 2\" + 3\" = 5\", am Schutt vorbei zur Tür von Stronghold A.")
one("mv('icn',[[16.25,13.6],[16.25,14.25],[15.75,15.35]],{max:3,nochk:1})","mv('icn',[[15.75,15.35]],{max:3,nochk:1})")
one("up to 3\" (here 2.7\") through the door into the stronghold.","up to 3\": 2.6\" in one straight line through the door into the stronghold, counted as 3\".")
one("bis 3\" (hier 2,7\") durch die Tür in den Stronghold.","bis 3\": 2,6\" in einer geraden Linie durch die Tür in den Stronghold, gezählt als 3\".")
# TP2 Warrior text 5.6 -> counted 6
one("He makes a <b>Reposition</b> of 5.6\" along the corridor","He makes a <b>Reposition</b> of 5.6\" (counts as 6\", his full Move) along the corridor")
one("Er macht ein <b>Reposition</b> von 5,6\" durch den Gang zur Tür","Er macht ein <b>Reposition</b> von 5,6\" (zählt als 6\", sein voller Move) durch den Gang zur Tür")
# TP2 Plaguecaster climb
one("mv('mpc',[[21.8,12.2],[21.8,13.9,2.85]],{max:5,climb:1,nochk:1})","mv('mpc',[[22.8,13.9,2.85]],{max:5,climb:1,nochk:1})")
one("Normally the climb would count 2.85\"; next to a ladder it counts only 1\". Move used: 1.3\" + 1\" climb + 1.9\" = 4.2\".`",
    "Move used: 2.1\" across, rounded up to 3\", plus the climb. The ladder makes the 2.85\" climb count as 1\", but every climb counts at least 2\": 3\" + 2\" = 5\", his full Move. Without the ladder it would be 3\" + 3\" = 6\", too far.`")
one("Normal würde das Klettern 2,85\" zählen, an einer Leiter nur 1\". Verbrauchte Bewegung: 1,3\" + 1\" Klettern + 1,9\" = 4,2\".`",
    "Verbrauchte Bewegung: 2,1\" quer, aufgerundet 3\", plus das Klettern. Die Leiter macht die 2,85\" Kletterhöhe zu 1\", aber jedes Klettern zählt mindestens 2\": 3\" + 2\" = 5\", sein voller Move. Ohne Leiter wären es 3\" + 3\" = 6\", zu weit.`")
one("f:()=>fo('mpc',18,{yaw:0.6,p:0.8})});\nst({ph:PH(2,FP),who:PM,h:T('Plaguecaster: Poisonous Miasma'",
    "f:()=>fo('mpc',18,{yaw:0.6,p:0.8})});\nst({ph:PH(2,FP),who:PM,h:T('Plaguecaster: Poisonous Miasma'")
one("note('eq:lad2',T('Used just now: climbing the 2.85\" floor next to the ladder counted as only 1\".','Gerade benutzt: Das Klettern auf die 2,85\" hohe Ebene neben der Leiter zählte nur als 1\".'));",
    "note('eq:lad2',T('Used just now: the 2.85\" climb counted as 1\", raised to the 2\" minimum for a climb.','Gerade benutzt: Die 2,85\" Kletterhöhe zählte als 1\", angehoben auf das Minimum von 2\" fürs Klettern.'));")
# add climbing/drop/jump rule box to the climb step
one("Ohne Leiter wären es 3\" + 3\" = 6\", zu weit.`)),",
    "Ohne Leiter wären es 3\" + 3\" = 6\", zu weit.`))\n  +R(T('Climb, drop, jump:','Klettern, Fallen, Springen:'),T('climbing needs terrain within 1\" horizontally and 3\" vertically, and its height is added to the move (at least 2\"). Dropping down costs nothing for the first 2\" in an action. Jumping is only allowed from Vantage terrain more than 2\" high, up to 4\" across in one straight line. Dash may drop and jump, but never climb.','Klettern braucht Gelände bis 1\" waagrecht und 3\" senkrecht, die Höhe kommt zur Bewegung dazu (mindestens 2\"). Herunterfallen kostet die ersten 2\" pro Aktion nichts. Springen geht nur von Vantage-Gelände höher als 2\", bis 4\" weit in einer geraden Linie. Dash darf fallen und springen, aber nie klettern.')),")
# TP2 Heavy Gunner: no move needed
repblock('Heavy Gunner moves up','')
one("fn:()=>{shot('hg','war','Plague spewer');dmg('war',9);ex('hg');},\n b:()=>P(T('<b>Shoot</b> with the plague spewer",
    "fn:()=>{act('hg','E');shot('hg','war','Plague spewer');dmg('war',9);ex('hg');},\n b:()=>P(T(`The ${N('hg')} wants to finish the Warrior. The plague spewer only reaches 7\", but the Warrior is 5.3\" away, so he does not need to move. The heavy rubble H right next to him does not obscure the target, because it is within 1\" of the shooter.`,`Der ${N('hg')} will den Warrior erledigen. Der Plague spewer reicht nur 7\", aber der Warrior ist 5,3\" entfernt, er muss sich also nicht bewegen. Die Heavy Rubble H direkt neben ihm verdeckt das Ziel nicht, weil sie bis 1\" am Schützen liegt.`))\n  +P(T('<b>Shoot</b> with the plague spewer")
one("<b>Shoot</b> mit dem Plague spewer (Atk 5, Hit 2+, Dmg 3/3, Saturate, Severe, Torrent 2\", Poison).'))\n  +R('Torrent 2\":'",
    "<b>Shoot</b> mit dem Plague spewer (Atk 5, Hit 2+, Dmg 3/3, Saturate, Severe, Torrent 2\", Poison).'))\n  +R('Torrent 2\":'")
one("The Heavy Gunner has the light rubble ${LK('tr:I','I')} just in front of him: cover.`","The Heavy Gunner has the heavy rubble ${LK('tr:H','H')} right in front of him: cover, but not obscured, because it is within 1\" of him.`")
one("Vor dem Heavy Gunner liegt die Light Rubble ${LK('tr:I','I')}: Deckung.`","Direkt vor dem Heavy Gunner liegt die Heavy Rubble ${LK('tr:H','H')}: Deckung, aber nicht obscured, weil sie bis 1\" an ihm liegt.`")
one("note('tr:I',T('Light rubble: it gave the Heavy Gunner cover against the Heavy Intercessor (one cover save), but Light terrain never makes a target obscured.','Light Rubble: Sie gab dem Heavy Gunner Deckung gegen den Heavy Intercessor (ein Cover Save), aber Light-Gelände macht nie obscured.'));",
    "note('tr:H',T('Heavy rubble within 1\" of the Heavy Gunner: cover (one cover save), but not obscured.','Heavy Rubble bis 1\" am Heavy Gunner: Deckung (ein Cover Save), aber nicht obscured.'));")
# TP2 positions
one("mv('ftr',[[18.7,19.3],[18.5,16.0]],{max:5})","mv('ftr',[[18.5,19.0],[18.5,16.0]],{max:5})")
one("mv('sgt',[[11.9,10.9],[11.68,8.5]],{max:6})","mv('sgt',[[11.75,11.5],[11.68,8.5]],{max:6})")
one("mv('bom',[[18.2,5.0]],{max:5})","mv('bom',[[20.5,6.0],[18.2,5.0]],{max:5})")
one("goes south around ruin E towards his own","goes south around ruin E towards his own")
one("mv('bom',[[18.2,5.0]],{max:5});},","mv('bom',[[18.2,5.0]],{max:5});},") if False else None
one("mv('cha',[[18.9,19.6],[18.9,17.9]],{max:5})","mv('cha',[[20.4,20.7]],{max:5})")
one("h:T('Champion rounds ruin C','Champion umrundet Ruine C')","h:T('Champion waits north of ruin C','Champion wartet nördlich von Ruine C')")
one("rounds the west end of ruin C, ready to strike at the centre (Reposition).`","moves only 1.3\" (counted as 2\") and waits north of ruin C. Any closer and he would block the Angels of Death path into his territory, but he could not reach the centre this turn anyway.`")
one("umrundet das Westende von Ruine C, bereit für einen Angriff aufs Zentrum (Reposition).`","geht nur 1,3\" (gezählt als 2\") und wartet nördlich von Ruine C. Ins Zentrum käme er in diesem Zug ohnehin nicht.`")
one("mv('grn',[[16.2,20.9]],{max:6})","mv('grn',[[16.3,20.8]],{max:6})")
# TP3 Grenadier
one("mv('grn',[[17.9,20.0],[17.9,16.4]],{max:6})","mv('grn',[[17.9,19.7],[17.9,15.7]],{max:6})")
one("makes a <b>Reposition</b> of 5.5\" along the east side of stronghold A, into Plague Marine territory.`","makes a <b>Reposition</b> of 1.9\" + 4\" (counted 2\" + 4\" = 6\") along the east side of stronghold A, into Plague Marine territory. He stays more than 1\" away from the Champion, as a Reposition must.`")
one("macht ein <b>Reposition</b> von 5,5\" an der Ostseite von Stronghold A entlang, ins Gebiet der Plague Marines.`","macht ein <b>Reposition</b> von 1,9\" + 4\" (gezählt 2\" + 4\" = 6\") an der Ostseite von Stronghold A entlang, ins Gebiet der Plague Marines. Er bleibt mehr als 1\" vom Champion entfernt, wie es ein Reposition verlangt.`")
s=s.replace("eqAdd({id:'banner',t:'banner',x:17.7,y:15.2})","eqAdd({id:'banner',t:'banner',x:17.7,y:14.3})")
# TP3 Champion charge (no Lumbering Death)
one("mv('cha',[[19.4,15.9]],{max:3,charge:1})","mv('cha',[[18.7,19.3],[19.5,15.4]],{max:7,charge:1})")
one("makes a <b>Charge</b> of only 2.1\" into control range of the Grenadier. Because he moved no more than 3\", <b>Lumbering Death</b> will give his weapons Ceaseless.`",
    "makes a <b>Charge</b> (Move + 2\" = 7\"): 1.9\" + 3.2\", counted 2\" + 4\" = 6\", around ruin C into control range of the Grenadier. He moved more than 3\", so <b>Lumbering Death</b> does not help him. He also ends within 1\" of the banner.`")
one("macht einen <b>Charge</b> von nur 2,1\" in die Kontrollreichweite des Grenadiers. Weil er sich höchstens 3\" bewegt hat, gibt <b>Lumbering Death</b> seinen Waffen Ceaseless.`",
    "macht einen <b>Charge</b> (Move + 2\" = 7\"): 1,9\" + 3,2\", gezählt 2\" + 4\" = 6\", um Ruine C herum in die Kontrollreichweite des Grenadiers. Er hat sich mehr als 3\" bewegt, Lumbering Death hilft ihm also nicht. Er steht danach auch bis 1\" am Banner.`")
one("[[T('Champion: 5, 4, 2, 2, 1. Ceaseless: he re-rolls both 2s → 6 and 3','Champion: 5, 4, 2, 2, 1. Ceaseless: Er würfelt beide 2en neu → 6 und 3'),'n5 n4 r2>c6 r2>n3 f1']",
    "[[T('Champion: 6, 5, 4, 3, 1','Champion: 6, 5, 4, 3, 1'),'c6 n5 n4 n3 f1']")
# TP3 Bombardier
one("mv('bom',[[19.6,7.0],[19.9,9.4]],{max:5})","mv('bom',[[19.9,9.4]],{max:5})")
one("makes a <b>Reposition</b> along ruin D until he can see the Sergeant.`","makes a <b>Reposition</b> of 4.7\" (counted 5\") past ruin D until he can see the Sergeant.`")
one("macht ein <b>Reposition</b> an Ruine D entlang, bis er den Sergeant sieht.`","macht ein <b>Reposition</b> von 4,7\" (gezählt 5\") an Ruine D vorbei, bis er den Sergeant sieht.`")
# TP3 Sniper: no Optics needed
a,b=block('Sniper: Optics again'); s=s[:a]+s[b:]
one("fn:()=>{shot('snp','cha','Executioner');cp(0,-1);dmg('cha',2);ex('snp');",
    "fn:()=>{act('snp','C');shot('snp','cha','Executioner');cp(0,-1);dmg('cha',2);ex('snp');\n  note('tr:I',T('Light rubble between the sniper and the Champion: Light terrain never obscures, so no Optics was needed.','Light Rubble zwischen Sniper und Champion: Light-Gelände macht nie obscured, Optics war also nicht nötig.'));")
one("b:()=>P(T('Then <b>Shoot</b>. Vantage + Sharpshooter: Accurate 2.','Dann <b>Shoot</b>. Vantage + Sharpshooter: Accurate 2.'))",
    "b:()=>P(T(`The ${N('snp')} aims at the Champion. This time only the light rubble ${LK('tr:I','I')} lies in between, and Light terrain never obscures, so he does not need Optics. <b>Shoot</b> (1AP). Vantage + Sharpshooter: Accurate 2.`,`Der ${N('snp')} zielt auf den Champion. Diesmal liegt nur die Light Rubble ${LK('tr:I','I')} dazwischen, und Light-Gelände macht nie obscured, Optics braucht er also nicht. <b>Shoot</b> (1AP). Vantage + Sharpshooter: Accurate 2.`))")
# TP4 Champion
one("mv('cha',[[17.8,13.4]],{max:3})","mv('cha',[[18.1,13.55]],{max:3})")
one("He makes a <b>Reposition</b> of 3\" towards the door of stronghold A.`","He makes a <b>Reposition</b> of 2.3\" (counted 3\") past the heavy rubble towards the door of stronghold A.`")
one("Er macht ein <b>Reposition</b> von 3\" auf die Tür von Stronghold A zu.`","Er macht ein <b>Reposition</b> von 2,3\" (gezählt 3\") an der Heavy Rubble vorbei auf die Tür von Stronghold A zu.`")
one("mv('cha',[[16.3,13.95],[15.75,15.1]],{max:3,nochk:1})","mv('cha',[[15.75,15.1]],{max:3,nochk:1})")
one("'<b>Dash</b> of 2.9\" through the door. Dash is always up to 3\", injured or not.'","'<b>Dash</b> of 2.8\" (counted 3\") in one straight line through the door. Dash is always up to 3\", injured or not.'")
one("'<b>Dash</b> von 2,9\" durch die Tür. Dash ist immer bis 3\", verletzt oder nicht.'","'<b>Dash</b> von 2,8\" (gezählt 3\") in einer geraden Linie durch die Tür. Dash ist immer bis 3\", verletzt oder nicht.'")
# TP4 Bombardier
one("mv('bom',[[20.8,11.8]],{max:5})","mv('bom',[[21.2,11.5]],{max:5})")
one("moves behind the heavy rubble H.","moves 2.5\" (counted 3\") around the heavy rubble H and stands right behind it.")
one("geht hinter die Heavy Rubble H.","geht 2,5\" (gezählt 3\") um die Heavy Rubble H herum und stellt sich direkt dahinter.")
# TP4 Sergeant
one("mv('sgt',[[12.25,11.9],[14.6,12.85]],{max:6})","mv('sgt',[[12.21,12.5],[13.1,12.8]],{max:6})")
one("'He leaves the grey marker (it stays secured) and makes a <b>Reposition</b> of 6\" through the corridor.'",
    "'He leaves the grey marker (it stays secured) and makes a <b>Reposition</b>: 4\" north past the light rubble I and 0.9\" into the corridor, counted 5\" + 1\" = 6\". He goes around the rubble: climbing onto it would cost at least 2\" more.'")
one("'Er verlässt den grauen Marker (er bleibt gesichert) und macht ein <b>Reposition</b> von 6\" durch den Gang.'",
    "'Er verlässt den grauen Marker (er bleibt gesichert) und macht ein <b>Reposition</b>: 4\" nach Norden an der Light Rubble I vorbei und 0,9\" in den Gang, gezählt 5\" + 1\" = 6\". Er geht um den Schutt herum: Hinaufklettern würde mindestens 2\" mehr kosten.'")
one("mv('sgt',[[17.55,13.35]],{max:3});ring(17.7,15.2,1.19,null,'#e9d77a')","mv('sgt',[[16.1,12.9]],{max:3});ring(17.7,14.3,1.19,null,'#e9d77a')")
one("<b>Dash</b> of 3\" to the ${LK('eq:banner','banner')}.","<b>Dash</b> of 3\" along the south wall of stronghold A to the ${LK('eq:banner','banner')}.")
one("<b>Dash</b> von 3\" zum ${LK('eq:banner','Banner')}.","<b>Dash</b> von 3\" an der Südwand von Stronghold A entlang zum ${LK('eq:banner','Banner')}.")
# blight grenade
one("ring(17.55,13.35,2,'Blast 2\"','#a6c25b')","ring(16.1,12.9,2,'Blast 2\"','#a6c25b')")
one("at the Sergeant, 3.6\" away","at the Sergeant, 5.3\" away")
one("auf den 3,6\" entfernten Sergeant","auf den 5,3\" entfernten Sergeant")
one("f:()=>({x:19,y:12.6,z:0,d:15,yaw:0.2,p:0.85})","f:()=>({x:18.5,y:12.4,z:0,d:16,yaw:0.2,p:0.85})")
open(p,'w').write(s)
print('ok')

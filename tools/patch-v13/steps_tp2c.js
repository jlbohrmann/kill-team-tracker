st({ph:PH(2,FP),who:PM,h:T('Heavy Gunner moves up','Heavy Gunner rückt vor'),fn:()=>{act('hg','E');mv('hg',[[19.6,10.4],[18.0,12.2]],{max:5});},
 b:()=>P(T(`The ${N('hg')} wants to finish the Warrior, but his plague spewer only reaches 7". He makes a <b>Reposition</b> south around the heavy rubble H, to within 7" of the Warrior.`,`Der ${N('hg')} will den Warrior erledigen, aber sein Plague spewer reicht nur 7". Er macht ein <b>Reposition</b> südlich um die Heavy Rubble H bis auf 7" an den Warrior heran.`)),
 f:()=>fo('hg',16,{yaw:-0.2})});
st({ph:PH(2,FP),who:PM,h:T('Heavy Gunner finishes the Warrior','Heavy Gunner erledigt den Warrior'),fn:()=>{shot('hg','war','Plague spewer');dmg('war',9);ex('hg');},
 b:()=>P(T('<b>Shoot</b> with the plague spewer (Atk 5, Hit 2+, Dmg 3/3, Saturate, Severe, Torrent 2", Poison).','<b>Shoot</b> mit dem Plague spewer (Atk 5, Hit 2+, Dmg 3/3, Saturate, Severe, Torrent 2", Poison).'))
  +R('Torrent 2":',T('after the first target he could also shoot every other valid target within 2" of it. There is nobody else here.','nach dem ersten Ziel dürfte er auch jedes weitere gültige Ziel bis 2" darum beschießen. Hier ist niemand sonst.'))
  +DI([[T('Attack','Angriff'),'c6 n4 n3 n2 f1'],[T('Defence: Warrior, Save 3+','Verteidigung: Warrior, Save 3+'),'f2 f1 f1',1]],
   T('No saves. The Warrior with 2 wounds is <b>incapacitated</b>. First kill for the Plague Marines.','Keine Saves. Der Warrior mit 2 Wunden ist <b>ausgeschaltet</b>. Erster Kill für die Plague Marines.')),
 f:()=>fo('hg',16,{yaw:-0.2})});
st({ph:PH(2,FP),who:AOD,h:T('Heavy bolter: first shot','Heavy bolter: erster Schuss'),fn:()=>{act('hvy','E');shot('hvy','hg','Heavy bolter');dmg('hg',5);},
 b:()=>P(T(`The ${N('hvy')} stays put again (Sharpshooter) and uses <b>Astartes</b>: two Shoot actions in one activation. A second heavy bolter shot costs 1 AP more, so 1AP + 2AP = his whole APL of 3. The Heavy Gunner has the light rubble ${LK('tr:I','I')} just in front of him: cover.`,`Der ${N('hvy')} bleibt wieder stehen (Sharpshooter) und nutzt <b>Astartes</b>: zwei Shoot-Aktionen in einer Aktivierung. Ein zweiter Schuss mit dem Heavy bolter kostet 1 AP mehr, also 1AP + 2AP = seine ganze APL von 3. Vor dem Heavy Gunner liegt die Light Rubble ${LK('tr:I','I')}: Deckung.`))
  +DI([[T('1st shot (1AP): 1 automatic + 6, 4, 2, 1','1. Schuss (1AP): 1 automatisch + 6, 4, 2, 1'),'a c6 n4 f2 f1'],[T('Defence: cover save + 1 die (Piercing Crits 1)','Verteidigung: Cover Save + 1 Würfel (Piercing Crits 1)'),'cv n3',1]],
   T('Two normal saves block both normal hits; the crit hits for 5 (Disgustingly Resilient 2: no effect). 8 → 3.','Zwei normale Saves blocken beide normalen Treffer; der Krit trifft mit 5 (Disgustingly Resilient 2: kein Effekt). 8 → 3.')),
 f:()=>({x:10,y:12,z:0,d:30,yaw:-0.1,p:0.6})});
st({ph:PH(2,FP),who:AOD,h:T('Heavy bolter: second shot','Heavy bolter: zweiter Schuss'),fn:()=>{shot('hvy','hg','Heavy bolter');dmg('hg',9);ex('hvy');
  note('tr:I',T('Light rubble: it gave the Heavy Gunner cover against the Heavy Intercessor (one cover save), but Light terrain never makes a target obscured.','Light Rubble: Sie gab dem Heavy Gunner Deckung gegen den Heavy Intercessor (ein Cover Save), aber Light-Gelände macht nie obscured.'));},
 b:()=>P(T('2nd shot (2AP) at the same target.','2. Schuss (2AP) auf dasselbe Ziel.'))
  +DI([[T('2nd shot: 1 automatic + 5, 4, 1. Severe: no crit, so one normal hit becomes a crit','2. Schuss: 1 automatisch + 5, 4, 1. Severe: kein Krit, also wird ein normaler Treffer kritisch'),'a n5 n4 f1'],[T('Defence: cover save + 1 die (the Severe crit also triggers Piercing Crits)','Verteidigung: Cover Save + 1 Würfel (auch der Severe-Krit löst Piercing Crits aus)'),'cv f2',1]],
   T('The cover save blocks a normal hit, the crit (5) and a normal hit (4) get through. The Heavy Gunner is <b>incapacitated</b>.','Der Cover Save blockt einen normalen Treffer, Krit (5) und ein normaler Treffer (4) kommen durch. Der Heavy Gunner ist <b>ausgeschaltet</b>.')),
 f:()=>({x:10,y:12,z:0,d:30,yaw:-0.1,p:0.6})});
st({ph:PH(2,FP),who:PM,h:T('Fighter comes south','Fighter kommt nach Süden'),fn:()=>{act('ftr','E');mv('ftr',[[18.7,19.3],[18.5,16.0]],{max:5});ex('ftr');},
 b:()=>P(T(`The rest of TP2 is about positions. The ${N('ftr')} comes down from the north towards stronghold A (Reposition).`,`Im Rest von TP2 geht es um Positionen. Der ${N('ftr')} kommt von Norden auf Stronghold A zu (Reposition).`)),
 f:()=>fo('ftr',18,{yaw:0.3})});
st({ph:PH(2,FP),who:AOD,h:T('Sergeant behind the barricade','Sergeant hinter die Barrikade'),fn:()=>{act('sgt','E');mv('sgt',[[11.9,10.9],[11.68,8.5]],{max:6});
  note('op:sgt',T('Connected to the Portable Barricade: against shots from the east he is in cover and gets +1 on his save (2+).','Steht direkt an der Portable Barricade: Gegen Schüsse von Osten ist er in Deckung und hat +1 auf den Save (2+).'));},
 b:()=>P(T(`The ${N('sgt')} makes a <b>Reposition</b> across the ${LK('mk:g','grey marker')} to the ${LK('eq:pbar','Portable Barricade')}. Operatives may move over and stand on objective markers.`,`Der ${N('sgt')} macht ein <b>Reposition</b> über den ${LK('mk:g','grauen Marker')} hinweg an die ${LK('eq:pbar','Portable Barricade')}. Operatoren dürfen über Ziel-Marker gehen und darauf stehen.`)),
 f:()=>fo('sgt',14,{yaw:-0.3,p:0.9})});
st({ph:PH(2,FP),who:AOD,h:T('Sergeant: Secure','Sergeant: Secure'),fn:()=>{sec('g',AOD);ex('sgt');
  note('mk:g',T('Secured by the Angels of Death in TP2.','In TP2 von den Angels of Death gesichert.'));},
 b:()=>P(T(`The marker is within his control range (1"), so he controls it. <b>Secure</b> (1AP): the ${LK('mk:g','grey marker')} is now secured by the Angels of Death.`,`Der Marker ist in seiner Kontrollreichweite (1"), also kontrolliert er ihn. <b>Secure</b> (1AP): Der ${LK('mk:g','graue Marker')} ist jetzt von den Angels of Death gesichert.`)),
 f:()=>fo('sgt',14,{yaw:-0.3,p:0.9})});
st({ph:PH(2,FP),who:PM,h:T('Bombardier on the orange marker','Bombardier am orangen Marker'),fn:()=>{act('bom','E');mv('bom',[[18.2,5.0]],{max:5});},
 b:()=>P(T(`The ${N('bom')} makes a <b>Reposition</b> to the ${LK('mk:or','orange marker')}.`,`Der ${N('bom')} macht ein <b>Reposition</b> zum ${LK('mk:or','orangen Marker')}.`)),
 f:()=>fo('bom',16,{yaw:0.3})});
st({ph:PH(2,FP),who:PM,h:T('Bombardier: Secure','Bombardier: Secure'),fn:()=>{sec('or',PM);ex('bom');
  note('mk:or',T('Secured by the Plague Marines in TP2.','In TP2 von den Plague Marines gesichert.'));},
 b:()=>P(T(`<b>Secure</b> (1AP) on the ${LK('mk:or','orange marker')}: the Plague Marines now have two secured markers.`,`<b>Secure</b> (1AP) am ${LK('mk:or','orangen Marker')}: Die Plague Marines haben jetzt zwei gesicherte Marker.`)),
 f:()=>fo('bom',16,{yaw:0.3})});
st({ph:PH(2,FP),who:AOD,h:T('Gunner moves up','Gunner rückt vor'),fn:()=>{act('gun','E');mv('gun',[[12.9,13.0]],{max:6});ex('gun');},
 b:()=>P(T(`The ${N('gun')} moves up the corridor (Reposition).`,`Der ${N('gun')} rückt durch den Gang vor (Reposition).`)),
 f:()=>fo('gun',18,{yaw:-0.2})});
st({ph:PH(2,FP),who:PM,h:T('Champion rounds ruin C','Champion umrundet Ruine C'),fn:()=>{act('cha','E');mv('cha',[[18.9,19.6],[18.9,17.9]],{max:5});ex('cha');},
 b:()=>P(T(`The ${N('cha')} rounds the west end of ruin C, ready to strike at the centre (Reposition).`,`Der ${N('cha')} umrundet das Westende von Ruine C, bereit für einen Angriff aufs Zentrum (Reposition).`)),
 f:()=>fo('cha',18,{yaw:0.3})});
st({ph:PH(2,FP),who:AOD,h:T('Grenadier to the corner of stronghold A','Grenadier zur Ecke von Stronghold A'),fn:()=>{act('grn','E');mv('grn',[[16.2,20.9]],{max:6});ex('grn');},
 b:()=>P(T(`The ${N('grn')} follows the northern lane to the corner of stronghold A (Reposition). All operatives are expended: TP2 ends.`,`Der ${N('grn')} folgt der Nordgasse bis zur Ecke von Stronghold A (Reposition). Alle Operatoren sind aktiviert: TP2 endet.`)),
 f:()=>fo('grn',18,{yaw:0.1})});

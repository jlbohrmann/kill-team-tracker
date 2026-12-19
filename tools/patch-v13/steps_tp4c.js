st({ph:PH(4,FP),who:AOD,h:T('Sergeant: Poison and Reposition','Sergeant: Gift und Reposition'),fn:()=>{act('sgt','E');dmg('sgt',1);mv('sgt',[[12.25,11.9],[14.6,12.85]],{max:6});},
 b:()=>P(T(`The ${N('sgt')} is poisoned: at the start of his activation he suffers <b>1 damage</b> (12 → 11).`,`Der ${N('sgt')} ist vergiftet: Zu Beginn seiner Aktivierung erleidet er <b>1 Schaden</b> (12 → 11).`))
  +P(T('He leaves the grey marker (it stays secured) and makes a <b>Reposition</b> of 6" through the corridor.','Er verlässt den grauen Marker (er bleibt gesichert) und macht ein <b>Reposition</b> von 6" durch den Gang.')),
 f:()=>fo('sgt',16,{yaw:-0.3,p:0.9})});
st({ph:PH(4,FP),who:AOD,h:T('Sergeant: Dash to the banner','Sergeant: Dash zum Banner'),fn:()=>{mv('sgt',[[17.55,13.35]],{max:3});ring(17.7,15.2,1.19,null,'#e9d77a');ex('sgt');
  note('op:sgt',T('11/15, poisoned. Within 1" of the banner, and no Plague Marine is near it: the Angels of Death control it.','11/15, vergiftet. Bis 1" am Banner, und kein Plague Marine ist in der Nähe: Die Angels of Death kontrollieren es.'));
  note('eq:banner',T('Controlled by the Sergeant, and no enemy contests it.','Vom Sergeant kontrolliert, und kein Gegner bestreitet es.'));},
 b:()=>P(T(`<b>Dash</b> of 3" to the ${LK('eq:banner','banner')}. Now the banner is within his control range, and no Plague Marine is anywhere near it.`,`<b>Dash</b> von 3" zum ${LK('eq:banner','Banner')}. Jetzt ist das Banner in seiner Kontrollreichweite, und kein Plague Marine ist in der Nähe.`))
  +R(T('Contesting:','Bestreiten:'),T('the Champion is only a wall away, but he is not visible and not within 1" of the banner, so he does not contest it.','der Champion ist nur eine Mauer entfernt, aber nicht sichtbar und nicht bis 1" am Banner, also bestreitet er es nicht.')),
 f:()=>fo('sgt',16,{yaw:-0.3,p:0.9})});

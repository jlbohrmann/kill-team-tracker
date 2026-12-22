st({ph:PH(4,FP),who:PM,h:T('Champion: Reposition','Champion: Reposition'),fn:()=>{act('cha','E');mv('cha',[[17.8,13.4]],{max:3});},
 b:()=>P(T(`The injured ${N('cha')} has only Move 3". He makes a <b>Reposition</b> of 3" towards the door of stronghold A.`,`Der verletzte ${N('cha')} hat nur Move 3". Er macht ein <b>Reposition</b> von 3" auf die Tür von Stronghold A zu.`)),
 f:()=>fo('cha',14,{yaw:0.4,p:0.95})});
st({ph:PH(4,FP),who:PM,h:T('Champion: Dash through the door','Champion: Dash durch die Tür'),fn:()=>{mv('cha',[[16.3,13.95],[15.75,15.1]],{max:3,nochk:1});},
 b:()=>P(T('<b>Dash</b> of 2.9" through the door. Dash is always up to 3", injured or not.','<b>Dash</b> von 2,9" durch die Tür. Dash ist immer bis 3", verletzt oder nicht.'))
  +P(T('Inside the stronghold walls he is out of sight of the sniper and the Heavy Intercessor.','Hinter den Stronghold-Mauern ist er aus der Sicht von Sniper und Heavy Intercessor.')),
 f:()=>fo('cha',14,{yaw:0.4,p:0.95})});
st({ph:PH(4,FP),who:PM,h:T('Champion clears the centre','Champion räumt das Zentrum'),fn:()=>{mkf('k','cl',1);ex('cha');
  note('mk:k',T('Cleared by the Champion in TP4 (Sweep & Clear). If no Angels of Death operative contests it at the end of the TP, it scores.','Vom Champion in TP4 geräumt (Sweep & Clear). Bestreitet ihn am Ende des TP kein Operator der Angels of Death, gibt es Punkte.'));},
 b:()=>P(T(`<b>Clear</b> (1AP) on the ${LK('mk:k','centre marker')}, which he controls.`,`<b>Clear</b> (1AP) am ${LK('mk:k','zentralen Marker')}, den er kontrolliert.`))
  +R('Sweep & Clear:',T('revealed now. At the end of the TP: 1VP if the centre or the enemy marker is cleared and no enemy contests it, 2VP if it is also swept (an enemy contesting it was incapacitated this TP).','jetzt aufgedeckt. Am Ende des TP: 1VP, wenn der zentrale oder der gegnerische Marker geräumt ist und kein Gegner ihn bestreitet, 2VP, wenn er zusätzlich gesweept ist (ein Gegner, der ihn bestritt, wurde in diesem TP ausgeschaltet).')),
 f:()=>fo('cha',14,{yaw:0.4,p:0.95})});

/* rules/keywords: Tappable keywords and their explanations */
/* ===== Schlüsselwörter: hervorheben und erklären (eigene Worte, nach Core Rules, Killzones und Team-Regeln) ===== */
const CR = 'the-rules/core-rules/',
  KZR = 'the-rules/killzones/',
  APX = 'the-rules/appendix/#WEAPON-RULES';
const KW = [
  // Waffenregeln (mehrwortige zuerst)
  [
    'pcrit',
    'Piercing Crits(?: \\d)?',
    'Piercing Crits x',
    'Waffenregel',
    'Wie Piercing x, aber nur, wenn der Angreifer mindestens einen kritischen Erfolg behält. Der Verteidiger sammelt dann x Verteidigungswürfel weniger.',
    APX,
  ],
  [
    'seekl',
    'Seek Light',
    'Seek Light',
    'Waffenregel',
    'Bei der Wahl des gültigen Ziels dürfen Operatoren kein Light-Terrain als Deckung nutzen. Ein Ziel mit Conceal-Order hinter Light-Terrain kann so gewählt werden, behält aber seinen Cover-Save.',
    APX,
  ],
  [
    'heavyw',
    'Heavy \\([A-Za-z ]+ only\\)',
    'Heavy (x only)',
    'Waffenregel',
    'Mit der Waffe darf der Operator nicht schießen, wenn er sich in dieser Aktivierung oder diesem Counteract bewegt hat, und nach dem Einsatz darf er sich nicht mehr bewegen. Erlaubt ist nur die genannte Bewegung, etwa bei „Heavy (Dash only)“ ein Dash. Die Guard-Aktion wird nicht verhindert.',
    APX,
  ],
  [
    'twin',
    'Twin Torrent',
    'Twin Torrent',
    'Waffenregel · Sanctifiers',
    'Bis zu zwei verschiedene gültige Ziele wählen, die nicht in Kontrollreichweite eigener Operatoren sind, und gegen beide nacheinander schießen (jeweils eigener Wurf). Torrent 0" heißt: keine sekundären Ziele, die Waffe hat aber trotzdem die Regel Torrent.',
    '',
  ],
  [
    'acc',
    'Accurate(?: \\d)?',
    'Accurate x',
    'Waffenregel',
    'Du darfst bis zu x Angriffswürfel ohne Wurf als normale Erfolge behalten. Mehrere Accurate-Regeln zusammen zählen als Accurate 2.',
    APX,
  ],
  ['bal', 'Balanced', 'Balanced', 'Waffenregel', 'Du darfst einen deiner Angriffswürfel neu würfeln.', APX],
  [
    'blast',
    'Blast(?: \\d")?',
    'Blast x',
    'Waffenregel',
    'Das gewählte Ziel ist das Hauptziel. Danach wird gegen jedes sekundäre Ziel einzeln geschossen: alle anderen Operatoren, die für das Hauptziel sichtbar und bis x davon entfernt sind, auch eigene und auch solche mit Conceal-Order. Sekundäre Ziele sind in Deckung und obscured, wenn das Hauptziel es war.',
    APX,
  ],
  ['bru', 'Brutal', 'Brutal', 'Waffenregel', 'Der Gegner kann nur mit kritischen Erfolgen blocken.', APX],
  [
    'cea',
    'Ceaseless',
    'Ceaseless',
    'Waffenregel',
    'Du darfst alle Angriffswürfel mit einem bestimmten Ergebnis neu würfeln, zum Beispiel alle 2en.',
    APX,
  ],
  [
    'dev',
    '(?:\\d" )?Devastating(?: \\d)?',
    'Devastating x',
    'Waffenregel',
    'Jeder behaltene kritische Erfolg macht sofort x Schaden am Ziel. Der Erfolg bleibt und wird später normal abgehandelt. Steht eine Distanz davor (z. B. 1" Devastating 2), trifft der Schaden auch jeden anderen Operator, der für das Ziel sichtbar und bis zu dieser Distanz entfernt ist.',
    APX,
  ],
  [
    'hot',
    'Hot',
    'Hot',
    'Waffenregel',
    'Nach dem Einsatz würfelst du einen W6. Ist das Ergebnis kleiner als der Hit-Wert der Waffe, nimmt der Operator doppelt so viel Schaden wie das Ergebnis. Bei mehreren Einsätzen in einer Aktion (z. B. Blast) nur ein Wurf.',
    APX,
  ],
  [
    'leth',
    'Lethal(?: \\d\\+)?',
    'Lethal x+',
    'Waffenregel',
    'Erfolge ab x sind kritische Erfolge, zum Beispiel bei Lethal 5+ alle 5en und 6en.',
    APX,
  ],
  [
    'lim',
    'Limited(?: \\d)?',
    'Limited x',
    'Waffenregel',
    'Nach x Einsätzen in der Schlacht hat der Operator die Waffe nicht mehr. Mehrere Einsätze in einer Aktion (z. B. Blast) zählen als einer.',
    APX,
  ],
  ['prc', 'Piercing(?: \\d)?', 'Piercing x', 'Waffenregel', 'Der Verteidiger sammelt x Verteidigungswürfel weniger.', APX],
  [
    'pun',
    'Punishing',
    'Punishing',
    'Waffenregel',
    'Behältst du mindestens einen kritischen Erfolg, darfst du einen Fehlwurf als normalen Erfolg behalten.',
    APX,
  ],
  ['rng', 'Range \\d+"', 'Range x', 'Waffenregel', 'Nur Operatoren bis x vom aktiven Operator können gültige Ziele sein.', APX],
  ['rel', 'Relentless', 'Relentless', 'Waffenregel', 'Du darfst beliebige deiner Angriffswürfel neu würfeln.', APX],
  [
    'ren',
    'Rending',
    'Rending',
    'Waffenregel',
    'Behältst du mindestens einen kritischen Erfolg, darfst du einen normalen Erfolg als kritischen behalten.',
    APX,
  ],
  ['sat', 'Saturate', 'Saturate', 'Waffenregel', 'Der Verteidiger darf keine Cover-Saves behalten.', APX],
  [
    'seek',
    'Seek',
    'Seek',
    'Waffenregel',
    'Bei der Wahl des gültigen Ziels dürfen Operatoren kein Terrain als Deckung nutzen. Ein Ziel mit Conceal-Order in Deckung kann so gewählt werden, behält aber seinen Cover-Save.',
    APX,
  ],
  [
    'sev',
    'Severe',
    'Severe',
    'Waffenregel',
    'Behältst du keinen kritischen Erfolg, darfst du einen normalen Erfolg in einen kritischen ändern. Devastating und Piercing Crits wirken dann, Punishing und Rending nicht.',
    APX,
  ],
  [
    'sho',
    'Shock(?! Assault| Array)',
    'Shock',
    'Waffenregel',
    'Beim ersten Strike mit einem kritischen Erfolg in jeder Sequenz verwirfst du zusätzlich einen noch offenen normalen Erfolg des Gegners, hat er keinen, einen kritischen.',
    APX,
  ],
  ['sil', 'Silent', 'Silent', 'Waffenregel', 'Mit dieser Waffe darf der Operator auch mit Conceal-Order schießen.', APX],
  [
    'stun',
    'Stun(?! Grenade|-Test)',
    'Stun',
    'Waffenregel',
    'Behältst du mindestens einen kritischen Erfolg, hat das Ziel APL −1 bis zum Ende seiner nächsten Aktivierung.',
    APX,
  ],
  [
    'tor',
    'Torrent(?: \\d")?',
    'Torrent x',
    'Waffenregel',
    'Erst ein gültiges Ziel als Hauptziel wählen, dann beliebig viele weitere gültige Ziele bis x davon, die nicht in Kontrollreichweite eigener Operatoren stehen, als sekundäre Ziele. Gegen jedes wird einzeln geschossen.',
    APX,
  ],
  // Ausrüstung (verweist auf die Ausrüstungs-Erklärung)
  ['=eq|breach', 'Breaching Charge'],
  ['=eq|smoke', 'Smoke Grenades?'],
  ['=eq|stun', 'Stun Grenades?'],
  ['=eq|frag', 'Frag [Gg]renades?'],
  ['=eq|krak', 'Krak [Gg]renades?'],
  // Aktionen
  [
    'doorf',
    'Door Fight',
    'Door Fight (1AP)',
    'Aktion · Volkus',
    'Kampf gegen einen Gegner bis 2" auf der anderen Seite einer Tür, die der aktive Operator berührt. Für diese Aktion gelten beide als in Kontrollreichweite. Zählt als Fight-Aktion. Nicht in gegnerischer Kontrollreichweite.',
    KZR,
  ],
  [
    'hatchf',
    'Hatchway Fight',
    'Hatchway Fight (1AP)',
    'Aktion · Close Quarters',
    'Kampf gegen einen Gegner bis 2" auf der anderen Seite eines offenen Hatchways, dessen Zugang der aktive Operator berührt. Für diese Aktion gelten beide als in Kontrollreichweite. Zählt als Fight-Aktion.',
    KZR,
  ],
  [
    'ophatch',
    'Operate Hatch',
    'Operate Hatch (1AP)',
    'Aktion · Close Quarters',
    'Einen Hatchway öffnen oder schließen, dessen Zugang in Kontrollreichweite ist. Geht auch während einer Dash- oder Reposition-Aktion; die restliche Bewegung darf danach genutzt werden. Nicht in gegnerischer Kontrollreichweite und nicht, wenn ein offener Zugang in Kontrollreichweite eines Gegners ist.',
    KZR,
  ],
  [
    'pick',
    'Pick Up Marker',
    'Pick Up Marker (1AP)',
    'Aktion',
    'Entferne einen Marker, den der aktive Operator kontrolliert und der aufgenommen werden darf. Der Operator trägt ihn nun, umkämpft und kontrolliert ihn. Nicht in gegnerischer Kontrollreichweite und nicht, wenn er schon einen Marker trägt.',
    CR + '#Pick-Up-Marker',
  ],
  [
    'place',
    'Place Marker',
    'Place Marker (1AP)',
    'Aktion',
    'Lege einen getragenen Marker in die Kontrollreichweite des Operators. Wird ein Träger ausgeschaltet, muss er das vor dem Entfernen für 0AP tun. Nicht in derselben Aktivierung wie Pick Up Marker.',
    CR + '#Place-Marker',
  ],
  [
    'fb',
    'Fall Back',
    'Fall Back (2AP)',
    'Aktion',
    'Wie Reposition, aber der Operator darf durch gegnerische Kontrollreichweite ziehen, dort aber nicht enden. Nur möglich, wenn ein Gegner in seiner Kontrollreichweite ist. Nicht in derselben Aktivierung wie Reposition oder Charge.',
    CR + '#Fall-Back',
  ],
  [
    'rep',
    'Reposition',
    'Reposition (1AP)',
    'Aktion',
    'Den Operator bis zu seinem Move-Wert bewegen, in geraden Abschnitten, jeweils auf volle Zoll aufgerundet. Er darf nicht in gegnerische Kontrollreichweite ziehen, außer dort steht schon ein eigener Operator; dann darf er durch, aber nicht dort enden. Nicht in gegnerischer Kontrollreichweite und nicht in derselben Aktivierung wie Fall Back oder Charge.',
    CR + '#Reposition',
  ],
  [
    'dash',
    'Dash',
    'Dash (1AP)',
    'Aktion',
    'Wie Reposition, aber höchstens 3" und ohne Klettern (Fallen und Springen sind erlaubt). Nicht in gegnerischer Kontrollreichweite und nicht in derselben Aktivierung wie Charge.',
    CR + '#Dash',
  ],
  [
    'chg',
    'Charge',
    'Charge (1AP)',
    'Aktion',
    'Wie Reposition mit 2" zusätzlich. Der Operator darf in gegnerische Kontrollreichweite ziehen und muss dort enden. Kommt er zu einem Gegner, bei dem kein eigener Operator steht, darf er dessen Kontrollreichweite nicht mehr verlassen. Nicht mit Conceal-Order, nicht schon in gegnerischer Kontrollreichweite und nicht in derselben Aktivierung wie Fall Back oder Reposition.',
    CR + '#Charge',
  ],
  [
    'sht',
    'Shoot',
    'Shoot (1AP)',
    'Aktion',
    'Eine Fernkampfwaffe wählen, ein gültiges Ziel ohne eigene Operatoren in seiner Kontrollreichweite wählen, Angriffs- und Verteidigungswürfel werfen, Schaden auflösen. Nicht mit Conceal-Order (außer Silent) und nicht in gegnerischer Kontrollreichweite.',
    CR + '#Shoot',
  ],
  [
    'fgt',
    'Fight',
    'Fight (1AP)',
    'Aktion',
    'Einen Gegner in Kontrollreichweite wählen; er schlägt zurück. Beide wählen eine Nahkampfwaffe und würfeln gleichzeitig. Abwechselnd, beginnend mit dem Angreifer, löst jeder einen Erfolg auf: Strike macht Schaden, Block hebt einen offenen Erfolg des Gegners auf. Jeder unterstützende eigene Operator verbessert den Hit um 1.',
    CR + '#Fight',
  ],
  [
    'guard',
    'Guard',
    'Guard (1AP)',
    'Aktion · Close Quarters',
    'Der Operator geht in Wartestellung. Einmal in jeder gegnerischen Aktivierung darfst du nach einer Aktion des Gegners unterbrechen und mit ihm Shoot oder Fight ausführen. Wartestellung endet, wenn er handelt, sich bewegt, seine Order wechselt, ein Gegner ohne Unterbrechung eine Aktion in seiner Kontrollreichweite beendet oder der nächste TP beginnt. Zählt als Shoot-Aktion; nicht mit Conceal-Order.',
    KZR + '#Guard',
  ],
  [
    'breach',
    'Breach',
    'Breach (2AP)',
    'Aktion · Close Quarters',
    'Einen geschlossenen Breach Point öffnen, dessen Zugang in Kontrollreichweite ist. Operatoren mit „breach marker“, „grenadier“ oder „mine“ auf der Datenkarte oder mit einer Waffe mit Piercing 2 bzw. Piercing Crits 2 (ohne Blast oder Torrent) zahlen 1AP weniger.',
    KZR,
  ],
  [
    'ca',
    '[Cc]ounteract(?:et|en|s)?',
    'Counteract',
    'Grundregel',
    'Sind alle deine Operatoren abgehandelt, der Gegner hat aber noch bereite, darfst du statt einer Aktivierung einen abgehandelten eigenen Operator mit Engage-Order eine 1AP-Aktion kostenlos ausführen lassen (nicht Guard). Jeder Operator nur einmal pro TP, dabei höchstens 2" Bewegung. Freiwillig.',
    CR + '#Counteract',
  ],
  // Orders und Grundbegriffe
  [
    'eng',
    'Engage',
    'Engage',
    'Order',
    'Der Operator handelt normal und darf counteracten. Er ist ein gültiges Ziel, sobald er sichtbar ist; in Deckung erhält er aber einen Cover-Save.',
    CR + '#Orders',
  ],
  [
    'con',
    'Conceal',
    'Conceal',
    'Order',
    'Der Operator darf weder Shoot noch Charge ausführen und nicht counteracten. Dafür ist er in Deckung kein gültiges Ziel. Alle Operatoren werden mit Conceal aufgestellt; die Order wechselt man beim Aktivieren.',
    CR + '#Orders',
  ],
  [
    'ctrl',
    'Kontrollreichweite',
    'Kontrollreichweite',
    'Grundregel',
    'Etwas ist in der Kontrollreichweite eines Operators, wenn es für ihn sichtbar und bis 1" entfernt ist. Zwischen zwei Operatoren gilt das immer gegenseitig.',
    CR + '#Control-Range',
  ],
  [
    'cov',
    '(?:in |durch )?Deckung|Cover-Saves?',
    'Deckung',
    'Grundregel',
    'Ein Operator ist in Deckung, wenn dazwischenliegendes Terrain in seiner Kontrollreichweite ist, aber nicht, wenn der andere Operator bis 2" entfernt ist. Mit Conceal-Order ist er in Deckung kein gültiges Ziel. Mit Engage-Order ist er gültig, erhält aber einen Cover-Save: ein Verteidigungswürfel zählt ohne Wurf als normaler Erfolg.',
    CR + '#Cover',
  ],
  [
    'obs',
    '[Oo]bscured',
    'Obscured',
    'Grundregel',
    'Ein Operator ist obscured, wenn Heavy-Terrain dazwischenliegt, das nicht bis 1" von einem der beiden Operatoren ist. Beim Schießen auf ihn verwirft der Angreifer einen Erfolg seiner Wahl, und alle kritischen Erfolge zählen nur als normale.',
    CR + '#Obscured',
  ],
  [
    'vt',
    'gültige[sn]? Ziele?',
    'Gültiges Ziel',
    'Grundregel',
    'Ein Gegner mit Engage-Order ist ein gültiges Ziel, wenn er sichtbar ist. Mit Conceal-Order muss er sichtbar und nicht in Deckung sein. Beim Schießen darf zudem kein eigener Operator in seiner Kontrollreichweite stehen.',
    CR + '#Valid-Target',
  ],
  [
    'vis',
    '[Ss]ichtbar',
    'Sichtbar',
    'Grundregel',
    'Sichtbar ist etwas, wenn der Operator es sehen kann: Von hinter seinem Kopf muss eine gerade, 1 mm dicke Linie ungehindert zu irgendeinem Teil davon gehen. Bases zählen nicht. Ein Operator ist für sich selbst immer sichtbar.',
    CR + '#Visible',
  ],
  [
    'intv',
    'dazwischenliegende[snm]?|dazwischen liegt',
    'Dazwischenliegend',
    'Grundregel',
    'Terrain liegt dazwischen, wenn es zwischen den Operatoren ist. Im Zweifel zieht man Ziellinien von einem Punkt der eigenen Base zu jedem zugewandten Teil der Ziel-Base; was eine dieser Linien kreuzt, liegt dazwischen.',
    CR + '#Intervening',
  ],
  [
    'inj',
    '[Vv]erletzt(?:e[nrs]?)?',
    'Verletzt',
    'Grundregel',
    'Hat ein Operator weniger als die Hälfte seiner Startwunden, ist er verletzt: Move −2" und der Hit-Wert seiner Waffen wird um 1 schlechter.',
    CR + '#Damage',
  ],
  [
    'inc',
    'ausgeschaltet(?:e[nrs]?)?',
    'Ausgeschaltet',
    'Grundregel',
    'Sinken die Wunden eines Operators auf 0, ist er ausgeschaltet und wird aus der Killzone entfernt. Darf er durch eine Regel vorher noch handeln, dann höchstens eine kostenlose Aktion (Place Marker ausgenommen).',
    CR + '#Damage',
  ],
  [
    'mk',
    'umkämpf(?:ten|te|en|t)?',
    'Marker umkämpfen und kontrollieren',
    'Grundregel',
    'Operatoren umkämpfen Marker in ihrer Kontrollreichweite. Eine Seite kontrolliert einen Marker, wenn die APL ihrer Operatoren dort zusammen höher ist als die der Gegner. Während einer Aktion wechselt die Kontrolle nicht. Wer einen Marker trägt, umkämpft und kontrolliert ihn allein.',
    CR + '#Markers',
  ],
  [
    'apl',
    'APL',
    'APL',
    'Grundregel',
    'Action Point Limit: wie viele Aktionspunkte ein Operator pro Aktivierung ausgeben darf. Jede Aktion nur einmal pro Aktivierung.',
    CR + '#Datacards',
  ],
  [
    'gam',
    '[Ss]trategic Gambits?|STRATEGIC GAMBIT',
    'Strategic Gambit',
    'Grundregel',
    'Im Gambit-Schritt der Strategy Phase setzt jeder abwechselnd, mit Initiative zuerst, einen Strategic Gambit ein oder passt, bis beide nacheinander passen. Die meisten sind Strategy Ploys. Jeder Gambit nur einmal pro TP.',
    CR + '#3.-Gambit',
  ],
  [
    'cr',
    'Command Re-roll',
    'Command Re-roll',
    'Firefight Ploy · 1CP',
    'Nach einem Angriffs- oder Verteidigungswurf würfelst du einen deiner Würfel neu. Ein Würfel darf nie mehr als einmal neu gewürfelt werden.',
    CR + '#Ploys',
  ],
  [
    'roll',
    'Roll-offs?',
    'Roll-off',
    'Grundregel',
    'Beide Spieler würfeln einen W6, der höhere Wurf gewinnt. Bei Gleichstand wird neu gewürfelt, sofern eine Regel nichts anderes sagt (etwa bei der Initiative).',
    CR + '#Roll-off',
  ],
  // Terrain
  [
    'heavyt',
    'Heavy(?! Intercessor| bolter| Gunner| Rubble| Barricade| Wreck| Debris| \\()',
    'Heavy (Terrain)',
    'Terrain',
    'Größeres Terrain. Liegt es dazwischen, kann es einen Operator obscured machen.',
    KZR + '#Heavy',
  ],
  [
    'lightt',
    'Light(?! Rubble| Barricades?| Wreck| Debris)',
    'Light (Terrain)',
    'Terrain',
    'Kleineres Terrain ohne eigene Zusatzregel. Andere Regeln behandeln es aber anders als Heavy, zum Beispiel Vantage und Seek Light.',
    KZR + '#Light',
  ],
  [
    'van',
    'Vantage',
    'Vantage',
    'Terrain',
    'Obere Ebenen, auf denen Operatoren stehen dürfen; zugleich Light-Terrain. Schießt ein Operator von dort auf ein Engage-Ziel, das mindestens 2" tiefer steht, hat seine Waffe Accurate 1, ab 4" tiefer Accurate 2. Tiefere Conceal-Ziele dürfen Light-Terrain nicht als Deckung nutzen, behalten aber den Cover-Save (oder zwei bzw. einen kritischen). Heavy-Terrain, das mit der Vantage-Fläche von Schütze oder Ziel verbunden ist, macht nicht obscured.',
    KZR + '#Vantage',
  ],
  [
    'accs',
    'Accessible',
    'Accessible',
    'Terrain',
    'Operatoren dürfen durch dieses Terrain hindurchgehen, es kostet aber 1" extra. Nur die Mitte der Base muss hindurchpassen.',
    KZR + '#Accessible',
  ],
  [
    'insig',
    'Insignificant',
    'Insignificant',
    'Terrain',
    'Sehr kleines Terrain. Beim Klettern und Fallen wird es ignoriert; man bewegt sich darüber, ohne hoch und runter zu gehen.',
    KZR,
  ],
  [
    'expo',
    'Exposed',
    'Exposed',
    'Terrain',
    'Kleines oder löchriges Terrain, hinter dem man nicht in Deckung gehen kann. Für Deckung und obscured liegt es nie dazwischen.',
    KZR,
  ],
  [
    'block',
    'Blocking',
    'Blocking',
    'Terrain',
    'Lücken in oder unter einem Geländestück. Durch sie hindurch gibt es keine Sicht, und für Deckung und obscured gelten sie als dazwischenliegend wie das Terrain drumherum.',
    KZR,
  ],
  [
    'ceil',
    'Ceiling',
    'Ceiling',
    'Terrain',
    'Operatoren mit runder Base bis 50 mm oder ovaler Base 60×35 mm dürfen unabhängig von ihrer Höhe darunter durchgehen, müssen die Aktion aber an einem Ort beenden, wo sie stehen können.',
    KZR,
  ],
  [
    'wall',
    'Wall',
    'Wall',
    'Terrain · Close Quarters',
    'In Gallowdark und Tomb World: Durch Wände kann man sich nie bewegen und nicht hindurchsehen, auch nicht durch Regeln wie Breach-Marker anderer Teams.',
    KZR,
  ],
  [
    'obstr',
    'Obstructing',
    'Obstructing',
    'Terrain',
    'Überquert ein Operator dieses Terrain innerhalb 1" davon, zählt die Strecke 1" mehr.',
    'the-rules/universal-equipment',
  ],
  // Team-Begriffe
  [
    'pois',
    'Poison',
    'Poison',
    'Waffenregel · Plague Marines',
    'Macht die Waffe beim Auflösen Schaden, erhält das Ziel (kein eigener Plague Marine) einen deiner Poison-Tokens, falls es noch keinen hat. Wird ein Operator mit deinem Poison-Token aktiviert, nimmt er 1 Schaden.',
    '',
  ],
  [
    'tox',
    'Toxic',
    'Toxic',
    'Waffenregel · Plague Marines',
    'Gegen einen Gegner, der zu Beginn der Aktion einen deiner Poison-Tokens hatte, steigen beide Dmg-Werte der Waffe um 1.',
    '',
  ],
  [
    'blaze',
    'Blaze',
    'Blaze',
    'Waffenregel · Sanctifiers',
    'Macht ein kritischer Erfolg Schaden, erhält das Ziel einen deiner Blaze-Tokens, falls es noch keinen hat. Wird es aktiviert, nimmt es W3 Schaden; danach wählt sein Spieler: W6 würfeln und ab 3+ den Token entfernen, oder APL −1 bis zum Ende der Aktivierung, um ihn zu entfernen.',
    '',
  ],
  [
    'dous',
    'Doused',
    'Doused',
    'Token · Sanctifiers',
    'Entsteht durch Sanctification Orbs. Schießt ein Sanctifier mit einer Blaze-Waffe auf einen Gegner mit deinem Doused-Token, hat die Waffe Seek. Danach wird der Token entfernt.',
    '',
  ],
  [
    'serm',
    'SERMON|Sermon',
    'Sermon',
    'Faction Rule · Sanctifiers',
    'Ein Sanctifier bis 3" von einem eigenen ORATOR (bis 6", wenn der ORATOR ein Confessor ist) profitiert vom SERMON; wird er dort aktiviert, gilt das bis zum Ende der Aktivierung. Normaler und kritischer Schaden von 4 oder mehr macht ihm dann 1 Schaden weniger.',
    '',
  ],
  [
    'orat',
    'ORATOR',
    'ORATOR',
    'Faction Rule · Sanctifiers',
    'Als Strategic Gambit wählst du einen Sanctifier als ORATOR; lebt der Confessor, muss er es sein. Er bleibt ORATOR, bis du den Gambit erneut einsetzt.',
    '',
  ],
  [
    'gore',
    'Gore Tanks?',
    'Gore Tank',
    'Faction Rule · Goremongers',
    'Jeder Goremonger hat einen Gore Tank mit drei Stufen: leer, halb, voll; Start auf halb. Schaltet er einen Operator in seiner Kontrollreichweite oder sichtbar bis 2" aus, darf der Tank um eine Stufe steigen. Für jede Sanguavitae-Regel sinkt er um eine Stufe.',
    '',
  ],
  [
    'sang',
    'Sanguavitae|SANGUAVITAE',
    'Sanguavitae',
    'Faction Rule · Goremongers',
    'Regeln, für die der Gore Tank um eine Stufe sinkt: Rejuvenate (W3+1 Wunden heilen), Mania (APL +1 bis zur nächsten Aktivierung), Fury (zwei Fight-Aktionen, die zweite kostenlos), Rake (nach Charge W3 Schaden an einem Gegner in Kontrollreichweite), Surge (+1" Move bei Charge oder Reposition), Rage (+1 Atk für Nahkampfwaffen). Jede höchstens einmal, insgesamt höchstens zwei pro Aktivierung; Mania und Fury nicht zusammen.',
    '',
  ],
  [
    'bleed',
    'Bleeding',
    'Bleeding',
    'Token · Goremongers',
    'Ein Gegner, den der Inciter mit seinen Autopistolen beschädigt, aber nicht ausschaltet, erhält einen Bleeding-Token. Ist ein Goremonger bei seiner Aktivierung oder seinem Counteract bis 8" von ihm, darf er den Token entfernen und seinen Gore Tank erhöhen.',
    '',
  ],
  [
    'drag',
    'Drag',
    'Drag',
    'Waffenregel · Goremongers',
    'Zu Beginn des Auflösens, vor dem Schaden: Das Ziel bis x" so nah wie möglich zum Impaler ziehen, x = ungeblockte Erfolge × 2, in geraden Abschnitten. Danach darfst du ungeblockte Erfolge verwerfen.',
    '',
  ],
  [
    'wrth',
    'Wreathed',
    'Wreathed',
    'Waffenregel · Sanctifiers',
    'Der Miraculist darf mit dieser Waffe auch in gegnerischer Kontrollreichweite schießen. Er wählt kein Ziel, sondern ist selbst das Hauptziel und schießt nur auf die sekundären Ziele; diese sind weder in Deckung noch obscured, er selbst bleibt unberührt.',
    '',
  ],
  [
    'psy',
    'PSYCHIC',
    'PSYCHIC',
    'Schlüsselwort',
    'Kennzeichnet psychische Waffen und Aktionen. Plague Marines dürfen dieselbe PSYCHIC-Fernkampfwaffe höchstens einmal pro Aktivierung wählen.',
    '',
  ],
  ['=nr|xdef', 'Extra Defence', 'Extra Defence', '', '', ''],
  ['=ctx|Aggressive', 'Aggressive', 'Aggressive', '', '', ''],
  ['=ctx|Dueller', 'Dueller', 'Dueller', '', '', ''],
  ['=ctx|Resolute', 'Resolute', 'Resolute', '', '', ''],
  ['=ctx|Stealthy', 'Stealthy', 'Stealthy', '', '', ''],
  ['=ctx|Mobile', 'Mobile', 'Mobile', '', '', ''],
  ['=ctx|Hardy', 'Hardy', 'Hardy', '', '', ''],
  ['=ctx|Sharpshooter', 'Sharpshooter', 'Sharpshooter', '', '', ''],
  ['=ctx|Siege Specialist', 'Siege Specialist', 'Siege Specialist', '', '', ''],
  ['=nr|bulky', 'Bulky', 'Bulky', '', '', ''],
  ['=nr|tower', 'Towering Size', 'Towering Size', '', '', ''],
  ['=nr|threat', 'Bedrohungsprinzips?|[Tt]hreat [Pp]rinciple', 'Bedrohungsprinzip', '', '', ''],
];
const KWI = {};
KW.forEach(e => (KWI[e[0]] = e));
const KWRE = new RegExp(KW.map(e => '\\b(' + e[1] + ')(?![A-Za-zÄÖÜäöüß])').join('|'), 'g');
function kwify(root) {
  if (!root || !root.isConnected) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (
        !p ||
        p.closest(
          'button,a,label,select,option,textarea,input,summary,h1,h2,h3,.kw,.nokw,canvas,script,style,.chip,#info-t,#info-s,.legend',
        )
      )
        return NodeFilter.FILTER_REJECT;
      return /[A-Za-z]{3}/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    const s = n.nodeValue;
    KWRE.lastIndex = 0;
    let m,
      last = 0,
      frag = null;
    while ((m = KWRE.exec(s))) {
      let gi = 1;
      while (gi < m.length && m[gi] === undefined) gi++;
      const e = KW[gi - 1];
      if (!e) {
        continue;
      }
      if (!frag) frag = document.createDocumentFragment();
      if (m.index > last) frag.append(s.slice(last, m.index));
      const sp = document.createElement('span');
      sp.className = 'kw' + (e[0] === 'eng' ? ' kwE' : e[0] === 'con' ? ' kwC' : '');
      sp.dataset.a = 'info';
      sp.dataset.k = e[0][0] === '=' ? e[0].slice(1) : 'kw|' + e[0];
      sp.tabIndex = 0;
      sp.setAttribute('role', 'button');
      sp.title = (e[2] || m[0]) + ' erklären';
      sp.textContent = m[0];
      frag.append(sp);
      last = m.index + m[0].length;
    }
    if (frag) {
      if (last < s.length) frag.append(s.slice(last));
      n.replaceWith(frag);
    }
  });
}
let KWOBS = null,
  KWPEND = false;
const KWROOTS = ['step', 'tut', 'setup', 'kzinfo', 'p-ops', 'p-dice', 'p-vp', 'p-ploy', 'p-rules', 'info-b'];
function kwRun() {
  KWPEND = false;
  if (KWOBS) KWOBS.disconnect();
  KWROOTS.forEach(id => {
    try {
      kwify($(id));
    } catch (e) {}
  });
  kwObserve();
}
function kwObserve() {
  if (!KWOBS)
    KWOBS = new MutationObserver(() => {
      if (!KWPEND) {
        KWPEND = true;
        requestAnimationFrame(kwRun);
      }
    });
  KWROOTS.forEach(id => {
    const el = $(id);
    if (el) KWOBS.observe(el, { childList: true, subtree: true });
  });
}
function kwInfo(id) {
  const e = KWI[id];
  if (!e) return null;
  return {
    t: e[2],
    s: esc(e[3]),
    h: `<p>${esc(e[4])}</p><p class="hint isrc">${e[5] ? lnk(e[5], 'Volltext auf Wahapedia') + ' · ' : ''}${xlnk(GWDL, 'Offizielle Regeln')}</p>`,
  };
}
document.addEventListener('keydown', e => {
  const t = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && t && t.classList && t.classList.contains('kw')) {
    e.preventDefault();
    showInfo(t.dataset.k);
  }
});

window.KT_KW = kwify;
kwObserve();
requestAnimationFrame(kwRun);

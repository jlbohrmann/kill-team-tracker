/* tutorial/chapters: Tutorial chapters (TUT) including co-op and Nemesis */
/* ===== Tutorial: Joint Ops (Core Book), Nemesis Dossier Joint Ops, Nemesis/Adversary Ops ===== */
const TT = (k, s, h, b, a) => ({ k, s, h, b, a: a || [] });
const TNEM = TT(
  'nj-nem',
  'Nemesis',
  'NEMESIS-Operatoren',
  `<p>Ein <b>NEMESIS</b> ist ein besonders großer, starker Operator, etwa ein Dreadnought, ein Battlesuit oder ein Monster. Seine Werte hängen von der Größe ab:</p><table class="vp"><thead><tr><th>Größe</th><th>Control</th><th>Move</th><th>Save</th><th>Wunden</th><th>Waffen</th></tr></thead><tbody><tr><td>Klein</td><td>4</td><td>6"</td><td>4+</td><td>35</td><td>2</td></tr><tr><td>Mittel</td><td>5</td><td>6"</td><td>4+</td><td>50</td><td>2</td></tr><tr><td>Groß</td><td>6</td><td>6"</td><td>4+</td><td>75</td><td>3</td></tr></tbody></table><p><b>Control</b> ersetzt die APL überall außer beim Ausgeben von AP, zum Beispiel beim Kontrollieren von Markern. Ein Nemesis aktiviert <b>zweimal pro TP</b>.</p><ul><li><b>Extra Defence:</b> ein Verteidigungswürfel mehr gegen Beschuss, solange er nicht verletzt ist</li><li><b>Bulky:</b> nicht auf Vantage über 2", größere Kontrollreichweite beim Kämpfen, bewegt sich durch normale Operatoren, APL-Änderungen gelten nicht</li><li><b>Towering Size:</b> keine Conceal-Order, kaum Deckung, darf auch in Kontrollreichweite eigener Operatoren beschossen werden</li></ul><p>Große Bases passen nicht überall hin. Für enge Killzones wie Tomb World sind große Nemesis nicht gedacht.</p>`,
);
const TBUILD = TT(
  'nj-build',
  'Nemesis',
  'Einen Nemesis bauen',
  `<p>Mit dem <b>Nemesis Custom Builder</b> baut ihr die Datenkarte passend zu eurem Modell:</p><ol class="flow"><li><b>Fraktion:</b> Aeldari, Chaos, Imperium, Leagues of Votann, Necrons, Orks, T’au oder Tyraniden. Alle Operatoren der Seite brauchen dieselbe.</li><li><b>Größe:</b> klein, mittel oder groß. Sie legt Werte und Zahl der Waffen fest.</li><li><b>Verhalten:</b> nur für einen NPO-Nemesis: Brawler, Marksman, Battler oder Guardian.</li><li><b>Waffen:</b> aus der Liste, passend zum Modell. Manche zählen doppelt (Selection 2), die einfache Nahkampfwaffe gar nicht. Twinned und Paired verstärken eine andere Waffe.</li><li><b>Eigenschaften:</b> Die Fraktion bringt eine feste Eigenschaft. Dazu eine Nemesis-Eigenschaft, für jede ungenutzte Waffen-Auswahl eine weitere.</li><li><b>Name:</b> Modellname und, wenn ihr mögt, ein Beiname.</li></ol><p>Das Buch zeigt vier Beispiele: Armoured Sentinel, XV8 Crisis Battlesuit, Screamer-Killer und Redemptor Dreadnought.</p><p class="tt-tip">In der Aufstellung wählst du eine Vorlage oder baust selbst. Der Tracker zählt die Auswahlen und rechnet Eigenschaften wie Fury in die Waffen ein.</p>`,
);
const TUTM = {
  pve: [
    TT(
      'pv0',
      'Grundlagen',
      'Worum es geht',
      `<p>In <b>Joint Ops</b> aus dem Core Book spielt ihr nicht gegeneinander, sondern allein oder gemeinsam gegen <b>NPOs</b> (Non-Player Operatives). Niemand am Tisch steuert sie: Ihr Verhalten steht auf ihrer Datenkarte, und jede offene Entscheidung trefft ihr nach dem <b>Bedrohungsprinzip</b>, also so, wie es für euch am schlechtesten ist.</p><p>Spielt ihr zu mehreren, seid ihr trotzdem <b>ein</b> Spieler: CP und Ausrüstung gibt es nur einmal, ihr teilt sie.</p><p>Joint Ops ist als Einstieg gedacht: für neue Spieler, die mit Hilfe lernen, und für Solo-Partien ohne Gegner. Mehr Herausforderung bieten die Joint Ops aus dem Nemesis Dossier.</p><p>So hilft dir der Tracker: Die Schrittkarte zeigt den aktuellen Schritt mit Checkliste (auf breiten Bildschirmen neben den Werkzeugen, auf dem Handy darüber). Bei jeder NPO-Aktivierung zeigt er, welche Order und welche Aktion das NPO wählt.</p>`,
    ),
    { k: 'flow', s: 'Grundlagen', h: 'Spielablauf im Überblick', fb: () => flowPve() },
    TT(
      'pv2',
      'Grundlagen',
      'Was du brauchst',
      `<ul><li>Dein Kill Team mit den Datenkarten</li><li>Eine Killzone. Jede Mission hat eine Karte für Gallowdark und eine für alle anderen Killzones.</li><li>Modelle für die NPOs, beliebige Miniaturen aus deiner Sammlung</li><li>Die NPO-Datenkarten aus dem Core Book: Trooper, Tough, Warrior und Heavy, jeweils Brawler oder Marksman</li><li>W6, Maßband, Ziel-Marker und Order-Tokens</li><li>Wer mag: Ausrüstung für die NPOs aus dem Equipment Pack, etwa Barrikaden</li></ul><p class="tt-tip">Die NPO-Werte sind im Tracker hinterlegt.</p>`,
    ),
    3,
    4,
    5,
    TT(
      'pv-mis',
      'Vorbereitung',
      'Mission wählen',
      `<p>Es gibt drei Missionen. Würfelt einen W3 oder spielt sie der Reihe nach:</p><ol class="flow"><li><b>Breach:</b> Ihr gewinnt, wenn alle NPOs ausgeschaltet sind. NPOs bis zusammen 90 Wunden.</li><li><b>Sabotage:</b> Ihr gewinnt, wenn jeder Ziel-Marker sabotiert ist (Aktion Sabotage, 1AP, nicht in TP 1). NPOs bis 90 Wunden, sie holen Verstärkung.</li><li><b>Escape:</b> Ihr flieht über die Kante der NPOs. Ihr gewinnt, wenn mehr als die Hälfte entkommt. NPOs bis 77 Wunden, sie holen Verstärkung.</li></ol><p>In allen drei Missionen verliert ihr, wenn alle eure Operatoren ausgeschaltet sind. Ein festes Ende nach vier TPs gibt es nicht.</p>`,
    ),
    TT(
      'pv-team',
      'Vorbereitung',
      'Kill Team und NPOs wählen',
      `<p><b>Solo</b> wählst du dein Kill Team wie gewohnt. <b>Im Koop</b> teilt ihr ein Team auf, oder jeder nimmt die Hälfte eines eigenen Teams (bei ungerader Zahl aufrunden, für mehr Herausforderung abrunden). Teamregeln wirken dann nur für Operatoren mit den passenden Schlüsselwörtern.</p><p>Für die NPOs wählt ihr keine Kill Teams, sondern Datenkarten. Die Wunden aller NPOs zusammen dürfen die Obergrenze der Mission nicht überschreiten. Wer es schwerer oder leichter will, verschiebt diese Grenze.</p><p>Eigene NPO-Datenkarten nach dem Vorbild bestehender Teams sind erlaubt; Regeln, die für einfache Soldaten nicht passen, lasst ihr weg.</p><p class="tt-tip">In der Aufstellung fügst du NPOs per Knopf hinzu, der Tracker zählt die Wunden.</p>`,
    ),
    TT(
      'pv-setup',
      'Vorbereitung',
      'Aufbauen und Aufstellen',
      `<ol class="flow"><li>Killzone und Ziel-Marker nach der Missionskarte aufbauen</li><li>Ausrüstung für die NPOs sinnvoll aufstellen, wenn ihr welche nutzt</li><li>NPOs mit Conceal-Order ganz in ihrer Drop Zone aufstellen, verteilt und in Deckung</li><li>Eure Ausrüstung und eure Operatoren aufstellen, ganz in eurer Drop Zone und mit Conceal-Order</li></ol><p>Ihr startet mit <b>2CP</b>. Die NPOs nutzen keine CP.</p>`,
    ),
    TT(
      'pv-beh',
      'NPOs',
      'NPO-Verhalten',
      `<p>Jede NPO-Datenkarte hat ein Verhalten. Bei jeder Aktion führt das NPO die <b>erste</b> aus, die gerade möglich ist. Geht keine, ist es abgehandelt (beim Counteract passt es).</p><h3>Brawler</h3><p>Engage, wenn es in dieser Aktivierung kämpfen oder chargen kann, sonst Conceal.</p><ol><li>Fight</li><li>Charge auf den nächsten Gegner, kürzester Weg</li><li>Reposition zum nächsten Gegner, möglichst in Deckung</li><li>Dash zum nächsten Gegner, möglichst in Deckung</li></ol><h3>Marksman</h3><p>Engage, wenn es in dieser Aktivierung schießen kann, sonst Conceal.</p><ol><li>Fall Back in Deckung, möglichst mit freiem Schuss auf ein Ziel, sonst mit Sicht auf einen Ziel-Marker</li><li>Shoot</li><li>Reposition in Deckung, ebenso</li><li>Dash in Deckung, ebenso</li></ol><p>In Gallowdark öffnen NPOs Luken (Operate Hatch), wenn ihr Verhalten das verlangt.</p>`,
    ),
    TT(
      'pv-threat',
      'NPOs',
      'Bedrohungsprinzip',
      `<p>Alles, was die Regeln für NPOs offen lassen, entscheidet ihr so, wie es für <b>euch am schlechtesten</b> ist. Lässt sich das nicht sagen, entscheidet der Zufall.</p><h3>Welcher NPO aktiviert?</h3><ol><li>Einer, der laut Verhalten schießen oder kämpfen kann und am bedrohlichsten ist</li><li>Einer, der nicht in Deckung vor euren Operatoren ist</li><li>Einer, der näher an euren Operatoren ist</li></ol><h3>Auf wen wird geschossen?</h3><p>Nicht obscured → nicht in Deckung → hält einen Ziel-Marker → am nächsten → verwundet → bereit.</p><h3>Wen greift es im Nahkampf an?</h3><p>Verwundet → hält einen Ziel-Marker → bereit.</p>`,
    ),
    11,
    TT(
      'pv-init',
      'Ein Turning Point',
      'Initiative',
      `<p>Am Anfang jedes TP würfelt ihr einen W6 und für die NPOs einen W6. Gewinnen die NPOs, nehmen sie <b>immer</b> die Initiative. Gewinnt ihr, entscheidet ihr.</p><p>Wer die Initiative hat, aktiviert zuerst.</p><p class="tt-tip">Im Schritt „Initiative“ tippst du an, wer gewonnen hat.</p>`,
    ),
    TT(
      'pv-ready',
      'Ein Turning Point',
      'Ready und Command Points',
      `<p>Ihr erhaltet CP wie gewohnt: in TP 1 einen, danach einen mit Initiative und zwei ohne. Die NPOs erhalten keine CP und setzen keine Ploys ein.</p><p>Alle Operatoren beider Seiten werden wieder bereit.</p>`,
    ),
    TT(
      'pv-gambit',
      'Ein Turning Point',
      'Gambits und Verstärkung',
      `<p>Ihr setzt Strategy Ploys ein oder passt. Die NPOs passen immer.</p><p>In <b>Sabotage</b> und <b>Escape</b> rufen die NPOs Verstärkung, wenn mindestens die Hälfte von ihnen ausgeschaltet ist: Als STRATEGIC GAMBIT kehren zwei zufällig gewählte ausgeschaltete NPOs (keine Heavy) oder ein Heavy zurück, mit Conceal-Order und möglichst in Deckung.</p><ul><li>Sabotage: bis 3" von einem Verstärkungs-Marker</li><li>Escape: ganz in der NPO-Drop-Zone, bis 6" von einer Killzone-Kante und mehr als 6" von euren Operatoren</li></ul><p class="tt-tip">Der Tracker zeigt im Gambit-Schritt, ob Verstärkung fällig ist, und wählt sie auf Knopfdruck aus.</p>`,
    ),
    15,
    TT(
      'pv-npoact',
      'Ein Turning Point',
      'NPOs aktivieren',
      `<p>Ist die NPO-Seite dran, wählt ihr nach dem Bedrohungsprinzip, welches NPO aktiviert. Dann:</p><ol class="flow"><li>Order nach dem Verhalten (Engage oder Conceal)</li><li>Aktionen in der Reihenfolge des Verhaltens, bis die APL verbraucht ist</li><li>Ziele nach dem Bedrohungsprinzip</li></ol><p>Auch NPOs <b>counteracten</b>: Hat die NPO-Seite keine bereiten Operatoren mehr, führt ein abgehandeltes NPO mit Engage-Order die erste passende 1AP-Aktion seines Verhaltens aus. Geht keine, passt es.</p><p class="tt-tip">Der Tracker zeigt bei jedem NPO Order, Aktionsliste und Zielwahl an.</p>`,
    ),
    16,
    17,
    18,
    19,
    20,
    TT(
      'pv-end',
      'Spielende',
      'Sieg und Niederlage',
      `<p>Die Schlacht endet, sobald die Mission entschieden ist, nicht nach einer festen Zahl von TPs:</p><ul><li><b>Breach:</b> Sieg, wenn alle NPOs ausgeschaltet sind</li><li><b>Sabotage:</b> Sieg, wenn jeder Ziel-Marker sabotiert ist</li><li><b>Escape:</b> Sobald keiner eurer Operatoren mehr in der Killzone ist: Sieg, wenn mehr als die Hälfte entkommen ist</li><li>Niederlage in Breach und Sabotage, wenn alle eure Operatoren ausgeschaltet sind</li></ul><p class="tt-tip">Am Ende jedes TP tippst du „Mission gewonnen“ oder „Mission verloren“, sonst geht es weiter.</p>`,
    ),
    TT(
      'pv-go',
      'Spielende',
      "Los geht's",
      `<p>Wähle in der Aufstellung den Spielmodus <b>Koop/Solo gegen NPOs (Core Book)</b>, dann Mission, Kill Team und NPOs. Der Tracker führt dich durch jeden Schritt.</p>`,
      [['Zur Aufstellung', 'setup', '']],
    ),
  ],
  njo: [
    TT(
      'nj0',
      'Grundlagen',
      'Worum es geht',
      `<p>Das <b>Nemesis Dossier</b> (Kill Team: Nemesis Operatives, Mai 2026) bringt <b>NEMESIS-Operatoren</b> ins Spiel: riesige Gegner oder Verbündete wie Dreadnoughts, Battlesuits und Monster.</p><p><b>Joint Ops</b> ist der Modus gegen die Umgebung (PvE): Ihr spielt allein oder gemeinsam gegen NPOs. Eine oder beide Seiten dürfen einen Nemesis haben. Im Koop seid ihr <b>ein</b> Spieler, CP und Ausrüstung teilt ihr.</p><p>Gegenüber Joint Ops aus dem Core Book ist vieles neu: NPOs aktivieren über <b>Aktivierungskarten</b>, sie haben Punkte, holen Verstärkung und kennen vier Verhaltensweisen. Die vier Missionen lassen sich zu einer <b>Kampagne</b> verbinden.</p><p>Wer mag, nimmt einen <b>Spielleiter</b>: Er führt die NPOs nach den Regeln, damit ihr euch auf euer Team konzentrieren könnt.</p><p>Dazu kommen zwei Sondermissionen: <b>The Hidden Enemy</b> mit dem Ambull und <b>Betrayal</b> mit dem Archivist.</p>`,
    ),
    { k: 'flow', s: 'Grundlagen', h: 'Spielablauf im Überblick', fb: () => flowNjo() },
    TT(
      'nj-need',
      'Grundlagen',
      'Was du brauchst',
      `<ul><li>Dein Kill Team mit Datenkarten</li><li>Killzone Volkus; Betrayal spielt auf Tomb World. Andere Killzones gehen, wenn ihr das Gelände ähnlich aufstellt</li><li>NPO-Modelle einer Fraktion und ihre Datenkarten aus dem Kartenset von Nemesis Operatives</li><li>Die NPO-Aktivierungskarten 1–13. Ersatz: eine Farbe normaler Spielkarten (Ass 1, Bube 11, Dame 12, König 13)</li><li>Wer mit Nemesis spielt: das Modell und zwei leere Nemesis-Datenkarten</li><li>W6, Maßband, Marker und Order-Tokens</li></ul><p class="tt-tip">Der Tracker zieht die Aktivierungskarten, führt den Verstärkungspool und kennt die Werte aller NPO-Datenkarten.</p>`,
    ),
    3,
    4,
    5,
    TNEM,
    TBUILD,
    TT(
      'nj-mis',
      'Vorbereitung',
      'Missionen und Kampagne',
      `<p>Joint Ops hat vier Missionen. Für ein einzelnes Spiel wählt ihr eine aus oder würfelt sie. Als Kampagne beginnt ihr mit 01, das Ergebnis bestimmt jeweils die nächste:</p><ol class="flow"><li><b>01 Erosion of Power:</b> Ziel-Marker sabotieren, 1VP je Sabotage. Nach 4 TPs zählen die VP.</li><li><b>02 Outmanoeuvre:</b> Die Hälfte eures Teams flankiert ab TP 2. Am Ende zwei Marker halten und den dritten umkämpfen.</li><li><b>03 Ambush:</b> Am Ziel-Marker die Flucht koordinieren und über die Fluchtkante entkommen.</li><li><b>04 Strongpoint Assault:</b> Offence oder Defence. Zwei Marker wandern über die Positionen 1, 2 und 3. Fünf TPs.</li></ol><p>Ein großer Sieg in 04 als Offence gewinnt die Kampagne, eine große Niederlage als Defence verliert sie.</p><p>Dazu: <b>The Hidden Enemy</b> (Ambull-Paket) und <b>Betrayal</b> (Archivist-Paket).</p>`,
    ),
    TT(
      'nj-team',
      'Vorbereitung',
      'Kill Team wählen',
      `<p>Ihr wählt ein Kill Team. Spielt ihr mit eigenem Nemesis, braucht er dieselbe Fraktion wie das Team, und ihr nehmt <b>weniger Operatoren</b> mit:</p><table class="vp"><thead><tr><th>Normal</th><th>kleiner</th><th>mittlerer</th><th>großer Nemesis</th></tr></thead><tbody><tr><td>6</td><td>4</td><td>3</td><td>2</td></tr><tr><td>8</td><td>5</td><td>4</td><td>3</td></tr><tr><td>10</td><td>7</td><td>5</td><td>3</td></tr><tr><td>12</td><td>8</td><td>6</td><td>4</td></tr><tr><td>14</td><td>9</td><td>7</td><td>5</td></tr></tbody></table><p>Die übrigen Operatoren müssen die Auswahlregeln des Teams erfüllen, Pflicht-Operatoren wie der LEADER dürfen aber fehlen. Operatoren, die mehrfach oder gemeinsam zählen, zählen auch hier so. Im Koop teilt ihr die Operatoren danach auf.</p><p class="tt-tip">In der Aufstellung zeigt der Tracker die passende Zahl für eure Teamgröße.</p>`,
    ),
    TT(
      'nj-npo',
      'Vorbereitung',
      'NPOs und Punkte',
      `<p>Alle NPOs einer Partie haben dieselbe Fraktion, auch ein NEMESIS-NPO. Statt eines Kill Teams wählt ihr NPO-Datenkarten passend zu euren Modellen.</p><p>Jede NPO-Datenkarte hat einen <b>Punktewert</b>, etwa Cadian 1, Battle Sister 2, Intercessor 3. Die Mission legt die Start-Punkte fest, abhängig vom NEMESIS-NPO, zum Beispiel in Erosion of Power: 15 ohne, 11 mit kleinem, 8 mit mittlerem, 5 mit großem.</p><p>Ungenutzte Punkte kommen in den <b>Verstärkungspool</b>. NPO-Gambits und Aktivierungskarten füllen ihn auf. Ist genug drin, stellt ihr Verstärkung auf und zieht die Punkte ab.</p><p class="tt-tip">Der Tracker führt den Pool. Im Gambit-Schritt würfelt er die Verstärkung aus, und ein Tipp auf eine Datenkarte stellt einen NPO auf.</p>`,
    ),
    TT(
      'nj-setup',
      'Vorbereitung',
      'Aufbauen und Aufstellen',
      `<ol class="flow"><li>Kill Team und Mission festlegen, Killzone und Ziel-Marker nach der Karte aufbauen. Die Karte legt die Drop Zones fest.</li><li>Nemesis bauen, Operatoren wählen, NPO-Datenkarten wählen</li><li>Bis zu 4 Ausrüstungsoptionen, zusammen und nicht pro Spieler. NPOs bekommen keine.</li><li>Ihr erhaltet zusammen 2CP, die NPOs keine</li><li>Eure Ausrüstung aufstellen, die vor der Schlacht aufgestellt wird</li><li>NPOs nach den Regeln der Mission aufstellen, mit Conceal-Order</li><li>Eure Operatoren ganz in eurer Drop Zone aufstellen, mit Conceal-Order. Ist ein Nemesis zu groß dafür, steht er mit der Base an seiner Killzone-Kante.</li></ol>`,
    ),
    TT(
      'nj-strat',
      'Ein Turning Point',
      'Strategy Phase',
      `<ul><li><b>Initiative:</b> In TP 1 habt ihr sie. Danach würfelt ihr einen W6 und die NPOs einen. Gewinnen die NPOs, nehmen sie immer die Initiative.</li><li><b>Ready:</b> Ihr erhaltet CP wie gewohnt, die NPOs keine. Die Aktivierungskarten werden neu gemischt.</li><li><b>Gambits:</b> Die NPOs setzen nur die STRATEGIC GAMBITS ihrer Mission ein, meist ab TP 2 Verstärkung, und passen dann.</li></ul>`,
    ),
    TT(
      'nj-cards',
      'Ein Turning Point',
      'NPO-Aktivierungskarten',
      `<p>Ist die NPO-Seite dran, wird eine Karte gezogen. Die Tabelle der Mission sagt, was passiert. In Erosion of Power zum Beispiel:</p><table class="vp"><tbody><tr><td>1–8</td><td style="text-align:left">einen NPO aktivieren (keinen Nemesis)</td></tr><tr><td>9–10</td><td style="text-align:left">1 Punkt Verstärkung</td></tr><tr><td>11–13</td><td style="text-align:left">den NEMESIS-NPO mit APL 3 aktivieren</td></tr></tbody></table><ul><li>Lässt sich die Karte nicht ausführen, entfällt die NPO-Aktivierung, und ihr seid wieder dran.</li><li>Gezogen wird auch, wenn alle NPOs abgehandelt sind, denn manche Karten bringen Verstärkung.</li><li>NPOs <b>counteracten nicht</b>.</li><li>Das Deck bleibt verdeckt, den Ablagestapel dürft ihr jederzeit ansehen. Im Ready-Schritt und bei leerem Deck wird neu gemischt.</li></ul><p class="tt-tip">Im Firefight ziehst du die Karte mit einem Tipp. Der Tracker zeigt die Wirkung und die passenden NPOs.</p>`,
    ),
    TT(
      'nj-nemact',
      'Ein Turning Point',
      'Nemesis aktivieren',
      `<p><b>NEMESIS-NPO:</b> aktiviert nur über Aktivierungskarten, höchstens zweimal pro TP. Die Karte legt die APL fest (2 oder 3). Er bewegt sich höchstens 12" pro TP.</p><p><b>Euer Nemesis:</b> aktiviert zweimal pro TP, das zweite Mal erst, wenn alle anderen eigenen Operatoren abgehandelt sind. Zusammen höchstens <b>5AP</b> und <b>12"</b> Bewegung pro TP. Missionsaktionen und Aktionen aus Ausrüstung darf er nicht ausführen; Operate Hatch und Breach schon.</p><p class="tt-tip">Der Tracker zählt Aktivierungen, AP und Bewegung des Nemesis mit.</p>`,
    ),
    TT(
      'nj-beh',
      'NPOs',
      'NPO-Verhalten',
      `<p>Jedes NPO führt die <b>erste</b> mögliche Aktion seines Verhaltens aus. Geht keine, ist es abgehandelt. Ein NEMESIS-NPO hat immer Engage.</p><ul><li><b>Brawler:</b> Fight → Charge auf den nächsten Spieler-Operator → Reposition zu ihm → Dash zu ihm</li><li><b>Marksman:</b> Fall Back zu einem freien Schuss → Shoot → Reposition zu einem freien Schuss → Dash</li><li><b>Battler:</b> Fight → Charge → Reposition zum nächsten Spieler-Operator → Shoot → Dash</li><li><b>Guardian:</b> Fight → Shoot → Charge, wenn ein Spieler-Operator bis 4" ist → Reposition zu einem freien Schuss → Dash</li></ul><p>Order: Engage, wenn das NPO in dieser Aktivierung kämpft, chargt oder schießt (je nach Verhalten), sonst Conceal. Wohin es sich ohne Ziel bewegt, entscheidet die Mission.</p>`,
    ),
    TT(
      'nj-threat',
      'NPOs',
      'Bedrohungsprinzip',
      `<p>Entscheidungen für NPOs trefft ihr so, wie es für euch am schlechtesten ist, vor allem, wenn es euren Sieg verhindert. Sonst entscheidet der Zufall.</p><h3>Welcher NPO aktiviert?</h3><ol><li>Einer, der schießen oder kämpfen kann und dabei am bedrohlichsten ist</li><li>Einer, der nicht in Deckung vor euren Operatoren ist</li><li>Einer, der näher an euren Operatoren ist</li></ol><h3>NPOs aufstellen</h3><ol><li>So, dass sie euren Sieg eher verhindern</li><li>So, dass sie besser chargen, schießen oder kämpfen</li><li>In Deckung oder als ungültiges Ziel</li><li>Gleichmäßig verteilt, mehr als 2" von anderen Operatoren</li></ol><h3>Ziele</h3><p>Nahkampf: wen es eher ausschaltet, dann wer bereit ist. Beschuss: wen es eher ausschaltet, dann nicht obscured, nicht in Deckung, am nächsten, bereit.</p>`,
    ),
    15,
    16,
    17,
    18,
    19,
    20,
    TT(
      'nj-amb',
      'Sondermissionen',
      'Ambull und Archivist',
      `<h3>The Hidden Enemy (Ambull)</h3><p>Drei Seiten: ihr, die Wachposten-NPOs (W6+10 Punkte) und die Ambull-Seite. Statt der Initiative würfelt jede Seite, die Reihenfolge gilt im Firefight. Die Wachposten aktivieren nach dem Bedrohungsprinzip. Ambull und zwei Borewyrms liegen in Reserve und kommen über das <b>Intruder-Deck</b> (Karten 9–13): Gezogen wird am Ende jedes TP nach dem ersten und nach jeder Missionsaktion. Danach steuert sie das <b>Ambull-Deck</b> (Karten 1–8). Ihr entfernt Ziel-Marker und flieht über eure Kante.</p><h3>Betrayal (Archivist)</h3><p>Auf Tomb World. Der Archivist beginnt als euer Operator und zieht entlang seines Pfads zum Tresor. Im Ready-Schritt ab TP 2 würfelt ihr: Bei 7+ (mit Aufschlägen) oder in TP 5 verrät er euch und wird Feind aller. Ihr müsst den Ziel-Marker aus dem Tresor in euer Gebiet tragen.</p><p class="tt-tip">Beide Decks und der Verrats-Wurf laufen im Tracker.</p>`,
    ),
    TT(
      'nj-diff',
      'Sondermissionen',
      'Schwierigkeit anpassen',
      `<ul><li>Mit einem Punkt mehr oder weniger NPOs starten und bei jeder Verstärkung einen Punkt mehr oder weniger in den Pool legen</li><li>Einen besonders starken oder schwachen NPO-Typ gegen einen anderen derselben Fraktion tauschen</li><li>Zwei Aktivierungskarten ziehen und die schlechtere (oder bessere) für euch nehmen</li></ul>`,
    ),
    TT(
      'nj-end',
      'Spielende',
      'Sieg und Kampagne',
      `<ul><li><b>01 Erosion of Power:</b> nach TP 4. 7–9 VP großer Sieg → 04 als Offence, 5–6 kleiner Sieg → 02, 3–4 kleine Niederlage → 03, 0–2 große Niederlage → 04 als Defence.</li><li><b>02 Outmanoeuvre:</b> Ihr dürft ab dem Ende von TP 4 beenden. Zwei Marker kontrolliert und den dritten umkämpft: Sieg → 04 Offence. Nur zwei kontrolliert: kleine Niederlage → 01. Höchstens einer: große Niederlage → 03.</li><li><b>03 Ambush:</b> endet, wenn alle eure Operatoren entkommen oder ausgeschaltet sind. Drei Viertel entkommen: großer Sieg → 02. Die Hälfte: kleiner Sieg → 01. Weniger: große Niederlage → 04 Defence.</li><li><b>04 Strongpoint Assault:</b> nach TP 5. Steht ein Marker auf 3, gewinnt die Offence die Kampagne. Beide auf 2: kleiner Erfolg der Defence. Sonst großer Erfolg der Defence.</li></ul><p class="tt-tip">Der Tracker berechnet das Ergebnis und bereitet mit einem Tipp die nächste Mission vor. Teams und NPOs bleiben eingetragen.</p>`,
    ),
    TT(
      'nj-go',
      'Spielende',
      "Los geht's",
      `<p>Wähle in der Aufstellung <b>Nemesis Dossier: Joint Ops (Koop/Solo)</b>, dann Mission, Kill Team, optional euren Nemesis und die NPOs.</p>`,
      [['Zur Aufstellung', 'setup', '']],
    ),
  ],
  nvs: [
    TT(
      'nv0',
      'Grundlagen',
      'Worum es geht',
      `<p>Das <b>Nemesis Dossier</b> (Kill Team: Nemesis Operatives, Mai 2026) hat zwei Spielarten Spieler gegen Spieler:</p><ul><li><b>Nemesis Ops:</b> Beide Spieler führen einen Nemesis neben ihrem verkleinerten Kill Team. Welche Mission ihr spielt, bestimmen eure geheim gewählten <b>Strategien</b>. Als Kampagne gewinnt, wer zuerst drei Partien gewinnt.</li><li><b>Adversary Ops:</b> Zwei normale Kill Teams, dazu eine <b>dritte Partei</b>: der Ambull mit seinen Borewyrms (Decaying Generatorium) oder der Archivist (Negotiation). Sie greift beide an.</li></ul>`,
    ),
    { k: 'flow', s: 'Grundlagen', h: 'Spielablauf im Überblick', fb: () => flowNvs() },
    TT(
      'nv-need',
      'Grundlagen',
      'Was du brauchst',
      `<ul><li>Jeder ein Kill Team mit Datenkarten</li><li>Nemesis Ops: jeder ein Nemesis-Modell und zwei leere Nemesis-Datenkarten</li><li>Killzone Volkus (andere mit ähnlichem Gelände gehen auch)</li><li>Adversary Ops: Ambull und zwei Borewyrm Infestations oder den Archivist, dazu die NPO-Aktivierungskarten 1–13 (der Tracker zieht sie)</li><li>W6, Maßband, Ziel-Marker, Order-Tokens; für Negotiation Infocore-Marker</li></ul>`,
    ),
    3,
    4,
    5,
    TNEM,
    TBUILD,
    TT(
      'nv-strat',
      'Vorbereitung',
      'Strategien und Missionen',
      `<p>Vor jeder Partie legt jeder verdeckt eine Strategie-Karte hin oder nimmt Würfel in die Hand: <b>1 Advance</b>, <b>2 Hold</b> oder <b>3 Manoeuvre</b>. Dann deckt ihr gleichzeitig auf:</p><table class="vp"><tbody><tr><td>gleiche Strategie</td><td style="text-align:left">01 Territorial Gains</td></tr><tr><td>Hold + Manoeuvre</td><td style="text-align:left">02 Flanking Strike</td></tr><tr><td>Manoeuvre + Advance</td><td style="text-align:left">03 Counterassault</td></tr><tr><td>Advance + Hold</td><td style="text-align:left">04 Fracture Defences</td></tr></tbody></table><p>Die Karten und Regeln sprechen dann vom Advancing-, Holding- oder Manoeuvring-Spieler.</p><p><b>Kampagne:</b> Wer die letzte Partie verloren hat, wählt und zeigt seine Strategie zuerst. Der Sieger darf keine Strategie wählen, die dieselbe Mission noch einmal ergibt. Wer zuerst drei Partien gewinnt, gewinnt die Kampagne.</p>`,
    ),
    TT(
      'nv-team',
      'Vorbereitung',
      'Kill Teams wählen',
      `<p>Jeder wählt ein Kill Team und baut einen Nemesis mit derselben Fraktion. Neben dem Nemesis nehmt ihr <b>weniger Operatoren</b>, zum Beispiel bei einem Team von 10: 7 mit kleinem, 5 mit mittlerem, 3 mit großem Nemesis. Pflicht-Operatoren wie der LEADER dürfen fehlen.</p><ol class="flow"><li>Operatoren verdeckt wählen, gleichzeitig aufdecken</li><li>Verdeckt bis zu 4 Ausrüstungsoptionen wählen, aufdecken</li><li>Jeder erhält 2CP</li></ol><p>In Adversary Ops spielt jeder sein normales Team ohne Nemesis.</p>`,
    ),
    TT(
      'nv-setup',
      'Vorbereitung',
      'Aufbauen und Aufstellen',
      `<ol class="flow"><li>Roll-off: Der Gewinner entscheidet, wer die Initiative hat. In Fracture Defences hat sie der Advancing-Spieler.</li><li>Drop Zones laut Missionskarte zuweisen, Killzone und Ziel-Marker aufbauen. Manche Missionen haben eigene Regeln: In Territorial Gains stellt ihr das Gelände selbst auf, in Fracture Defences darf der Holding-Spieler sein Gelände umstellen.</li><li>Ausrüstung abwechselnd Stück für Stück aufstellen, mit Initiative zuerst</li><li>Jeder stellt seinen Nemesis auf, mit Initiative zuerst. Dann abwechselnd je die Hälfte der übrigen Operatoren (aufgerundet).</li><li>Alle ganz in der eigenen Drop Zone und mit Conceal-Order. Ein zu großer Nemesis steht mit der Base an seiner Killzone-Kante.</li></ol><p>In Flanking Strike, Counterassault und Fracture Defences kommen Operatoren aus der <b>Reserve</b>; wann und wo, steht in der Mission. In Adversary Ops stellt ihr Drittel auf.</p>`,
    ),
    TT(
      'nv-init',
      'Ein Turning Point',
      'Strategy Phase',
      `<ul><li><b>Initiative:</b> Roll-off in jedem TP, ohne Initiativkarten. Gleichstand in TP 1: Es entscheidet, wer beim Aufbau nicht die Initiative hatte. Später: wer im letzten TP nicht die Initiative hatte. In Fracture Defences darf der Advancing-Spieler seinen Wurf wiederholen.</li><li><b>Ready:</b> In TP 1 je 1CP, danach 1CP mit und 2CP ohne Initiative</li><li><b>Gambits:</b> abwechselnd Strategy Ploys oder passen</li></ul>`,
    ),
    TT(
      'nv-nemact',
      'Ein Turning Point',
      'Nemesis aktivieren',
      `<p>Jeder <b>muss</b> seinen Nemesis zweimal pro TP aktivieren, das zweite Mal aber erst, wenn alle anderen eigenen Operatoren abgehandelt sind. Zusammen höchstens <b>5AP</b> und <b>12"</b> Bewegung pro TP.</p><p>Wegen Towering Size bekommt er keine Conceal-Order und darf auch dann beschossen werden, wenn eigene Operatoren in seiner Kontrollreichweite stehen. Missionsaktionen wie Secure oder Demolish führt ein Nemesis nicht aus.</p><p class="tt-tip">Der Tracker sperrt die zweite Aktivierung, bis sie erlaubt ist, und zählt AP und Bewegung.</p>`,
    ),
    15,
    16,
    17,
    18,
    19,
    20,
    TT(
      'nv-adv',
      'Sondermissionen',
      'Adversary Ops: Ambull und Archivist',
      `<p>Die dritte Partei aktiviert immer, nachdem der zweite Spieler aktiviert hat und bevor der erste wieder dran ist, über ihr eigenes Kartendeck.</p><p>Ihr Ziel ist der nächste passende Spieler-Operator. Gesteuert wird sie vom <b>Gegner</b> des Spielers, dem dieses Ziel gehört; er muss es nach Kräften angreifen lassen.</p><h3>Decaying Generatorium</h3><p>Ambull und Borewyrms kommen über das Intruder-Deck, auch nach jeder Missionsaktion. Siphon Power bringt 1VP (höchstens 2 pro TP), den Ambull auszuschalten 2VP, getragene Borewyrm-Marker je 1VP. Wer einen Ziel-Marker in Kontrollreichweite hat, darf keine Würfel neu würfeln.</p><h3>Negotiation</h3><p>Der Archivist erscheint in TP 2. Würde er aktivieren, bietet jeder verdeckt Verhandlungspunkte. Wer mehr bietet, steuert ihn diese Aktivierung. Punkte bekommt man am Ende jedes TP, je Infocore in gegnerischer Kontrolle. Am Ende zählt jeder kontrollierte Infocore 1VP, den Archivist auszuschalten 1VP.</p>`,
    ),
    TT(
      'nv-score',
      'Spielende',
      'Wertung',
      `<ul><li><b>01 Territorial Gains:</b> am Ende jedes TP ab TP 2 1VP je Ziel-Marker, den euer Team gesichert hat (Aktion Secure)</li><li><b>02 Flanking Strike:</b> am Ende von TP 3 und 4 je Flanke im Gebiet des Holding-Spielers: 2VP, wenn ihr sie kontrolliert, 1VP, wenn ihr sie nur umkämpft</li><li><b>03 Counterassault:</b> am Ende von TP 3 und 4 2VP je gesichertem Marker und 1VP je kontrolliertem Viertel im gegnerischen Gebiet</li><li><b>04 Fracture Defences:</b> am Ende 2VP für den Holding-Spieler je Marker in der Killzone, 2VP für den Advancing-Spieler je entferntem (Aktion Demolish)</li></ul><p>Flanken und Viertel kontrolliert, wer dort die höhere Summe an APL hat; für einen Nemesis zählt Control.</p><p>In allen vier Missionen gibt es am Ende <b>2VP</b>, wenn der gegnerische Nemesis ausgeschaltet ist, und <b>1VP</b>, wenn er verletzt ist.</p>`,
    ),
    TT(
      'nv-end',
      'Spielende',
      'Schlachtende',
      `<p>Nach vier TPs endet die Schlacht; in Fracture Defences kann der Advancing-Spieler sie verlängern. Hat ein Spieler keine Operatoren mehr, spielt der andere die restlichen TPs allein zu Ende.</p><p>Wer die meisten VP hat, gewinnt, Gleichstand ist ein Unentschieden.</p><p class="tt-tip">Der Tracker rechnet den Nemesis-Bonus aus und führt die Kampagne mit.</p>`,
    ),
    TT(
      'nv-go',
      'Spielende',
      "Los geht's",
      `<p>Wähle in der Aufstellung <b>Nemesis Dossier: Nemesis & Adversary Ops (PvP)</b>, dann die Strategien oder eine Adversary-Mission, Teams und Nemesis.</p>`,
      [['Zur Aufstellung', 'setup', '']],
    ),
  ],
};
function tutMd() {
  const T = tutS();
  if (T.md && (T.md === 'pvp' || TUTM[T.md])) return T.md;
  const m = S.cfg.mode;
  return TUTM[m] ? m : 'pvp';
}
function tutList(md) {
  md = md || tutMd();
  if (md === 'pvp') return TUT.map((c, i) => Object.assign({ k: c.f || 'c' + i }, c));
  return TUTM[md].map(x => (typeof x === 'number' ? Object.assign({ k: TUT[x].f || 'c' + x }, TUT[x]) : x));
}
const tutIdx = (k, md) =>
  Math.max(
    0,
    tutList(md).findIndex(c => c.k === k),
  );
function nFlow(lab, pre, st, ff, etp, loop, end) {
  const box = (n, t, d, k, hl) =>
    `<button class="fd-b ${hl ? 'fd-hl' : ''}" data-a="tut-go" data-v="${tutIdx(k)}"><span class="fd-n">${n}</span><span class="fd-t"><b>${t}</b><span>${d}</span></span></button>`;
  const dn = '<div class="fd-ar" aria-hidden="true">↓</div>';
  return `<div class="fd" role="img" aria-label="Spielablauf ${esc(lab)}"><div class="fd-g fd-pre"><div class="fd-h">Vorbereitung</div>${pre.map(b => box(...b)).join(dn)}</div>${dn}
 <div class="fd-g fd-tp"><div class="fd-h">Turning Point</div><div class="fd-ph fd-st"><div class="fd-phh">Strategy Phase</div>${st.map(b => box(...b)).join(dn)}</div>${dn}<div class="fd-ph fd-ff"><div class="fd-phh">Firefight Phase</div>${ff.map(b => box(...b)).join(dn)}</div>${dn}${box(...etp)}<div class="fd-loop">${loop}</div></div>${dn}
 <div class="fd-g fd-end"><div class="fd-h">Schlachtende</div>${box(...end)}</div></div><p class="hint">Farbig umrandet: Was in diesem Modus anders ist. Antippen öffnet das passende Kapitel.</p>`;
}
function flowPve() {
  return (
    `<p>So läuft eine Partie <b>Joint Ops</b> aus dem Core Book ab. Oben wählst du eine andere Spielart, dann passt sich die Grafik an.</p>` +
    nFlow(
      'Joint Ops',
      [
        [
          '1',
          'Mission und Teams',
          'Mission per W3 oder der Reihe nach · Kill Team wählen, im Koop aufteilen · NPO-Datenkarten bis zur Wunden-Obergrenze',
          'pv-mis',
          1,
        ],
        [
          '2',
          'Aufbauen und Aufstellen',
          'Killzone nach der Missionskarte · NPOs mit Conceal in ihrer Drop Zone, in Deckung · eure Operatoren mit Conceal · ihr startet mit 2CP',
          'pv-setup',
        ],
      ],
      [
        ['A', 'Initiative', 'Ein W6 für euch, einer für die NPOs · gewinnen die NPOs, nehmen sie sie immer', 'pv-init', 1],
        ['B', 'Ready', 'Ihr erhaltet CP, die NPOs nicht · alle Operatoren bereit', 'pv-ready'],
        ['C', 'Gambits', 'Ihr setzt Strategy Ploys ein · NPOs passen; in Sabotage und Escape holen sie Verstärkung', 'pv-gambit', 1],
      ],
      [['D', 'Abwechselnd aktivieren', 'NPOs folgen Verhalten und Bedrohungsprinzip · auch NPOs counteracten', 'pv-npoact', 1]],
      ['E', 'Ende des TP', 'Ist die Mission gewonnen oder verloren?', 'pv-end'],
      '↺ weiter, bis die Mission entschieden ist',
      [
        '✓',
        'Ergebnis',
        'Breach: alle NPOs aus · Sabotage: alle Marker sabotiert · Escape: mehr als die Hälfte entkommen · alle eure Operatoren aus: verloren',
        'pv-end',
      ],
    )
  );
}
function flowNjo() {
  return (
    `<p>So läuft eine Partie <b>Joint Ops</b> aus dem Nemesis Dossier ab. Oben wählst du eine andere Spielart.</p>` +
    nFlow(
      'Joint Ops mit Nemesis',
      [
        ['1', 'Mission', 'Joint Ops 01–04, als Kampagne ab 01 · oder Ambull und Archivist', 'nj-mis'],
        [
          '2',
          'Nemesis und Teams',
          'Nemesis bauen (für eine oder beide Seiten) · Kill Team mit weniger Operatoren · NPO-Datenkarten nach Punkten',
          'nj-build',
          1,
        ],
        [
          '3',
          'Aufbauen und Aufstellen',
          'Killzone und Marker nach der Karte · 4 Ausrüstungsoptionen und 2CP für euch zusammen · erst die NPOs, dann ihr, alle mit Conceal',
          'nj-setup',
        ],
      ],
      [
        ['A', 'Initiative', 'TP 1: ihr · danach Roll-off, die NPOs nehmen sie immer', 'nj-strat', 1],
        ['B', 'Ready', 'Ihr erhaltet CP · die Aktivierungskarten werden neu gemischt', 'nj-strat'],
        ['C', 'Gambits', 'Ab TP 2: NPO-Verstärkung in den Pool · ihr setzt Ploys ein', 'nj-npo', 1],
      ],
      [
        ['D1', 'Ihr aktiviert', 'Ein Operator · euer Nemesis zweimal, das zweite Mal zuletzt', 'nj-nemact'],
        ['D2', 'NPOs ziehen eine Karte', 'NPO aktivieren, Verstärkung oder Nemesis mit APL 2 oder 3 · kein Counteract', 'nj-cards', 1],
      ],
      ['E', 'Ende des TP', 'Missionsziele: Sabotage, Marker, Flucht, Positionen', 'nj-end'],
      '↺ bis die Mission endet: nach 4 oder 5 TPs oder nach ihrer Bedingung',
      ['✓', 'Ergebnis', 'Sieg oder Niederlage, groß oder klein · bestimmt die nächste Mission der Kampagne', 'nj-end'],
    )
  );
}
function flowNvs() {
  return (
    `<p>So läuft eine Partie <b>Nemesis Ops</b> ab. Adversary Ops folgen demselben Ablauf ohne Nemesis, dafür mit einer dritten Partei.</p>` +
    nFlow(
      'Nemesis Ops',
      [
        ['1', 'Strategien', 'Verdeckt Advance, Hold oder Manoeuvre · ergibt Mission und Rollen', 'nv-strat', 1],
        ['2', 'Nemesis und Teams', 'Jeder baut einen Nemesis · weniger Operatoren · 4 Ausrüstungsoptionen · je 2CP', 'nv-team'],
        ['3', 'Aufbauen', 'Roll-off um die Initiative (Fracture Defences: Advancing) · Drop Zones und Marker nach der Mission', 'nv-setup'],
        ['4', 'Aufstellen', 'Ausrüstung abwechselnd · erst die Nemesis, dann je die Hälfte', 'nv-setup', 1],
      ],
      [
        ['A', 'Initiative', 'Roll-off in jedem TP · keine Initiativkarten', 'nv-init'],
        ['B', 'Ready', '+1CP, ab TP 2 ohne Initiative +2CP', 'nv-init'],
        ['C', 'Gambits', 'Abwechselnd Strategy Ploys oder passen', 'nv-init'],
      ],
      [
        [
          'D',
          'Abwechselnd aktivieren',
          'Jeder Nemesis zweimal, das zweite Mal erst, wenn alle anderen abgehandelt sind · Adversary Ops: danach die dritte Partei',
          'nv-nemact',
          1,
        ],
      ],
      ['E', 'Ende des TP', 'VP laut Mission', 'nv-score'],
      '↺ zurück zur Strategy Phase, bis TP 4 gespielt ist (Fracture Defences: vielleicht länger)',
      ['✓', 'Ergebnis', 'Nemesis-Bonus: 2VP ausgeschaltet, 1VP verletzt · die meisten VP gewinnen · Kampagne: zuerst 3 Siege', 'nv-end'],
    )
  );
}
const TUTXM = {
  pve: {
    'pre-setup': ['Baut die Killzone nach der Missionskarte auf. Die NPOs stehen in ihrer Drop Zone, ihr in eurer.', 'pv-setup'],
    'pre-select': [
      'Wählt euer Kill Team und die NPO-Datenkarten. Die Wunden aller NPOs zusammen dürfen die Obergrenze der Mission nicht überschreiten.',
      'pv-team',
    ],
    'pre-deploy': ['Erst die NPOs mit Conceal in ihre Drop Zone, verteilt und in Deckung, dann eure Operatoren.', 'pv-setup'],
    init: ['Ein W6 für euch, einer für die NPOs. Gewinnen die NPOs, nehmen sie immer die Initiative.', 'pv-init'],
    ready: ['Ihr erhaltet CP, die NPOs nicht. Alle Operatoren sind wieder bereit.', 'pv-ready'],
    gambit: [
      'Ihr setzt Strategy Ploys ein, die NPOs passen. In Sabotage und Escape rufen sie Verstärkung, wenn die Hälfte von ihnen ausgeschaltet ist.',
      'pv-gambit',
    ],
    fire: [
      'Abwechselnd aktivieren. Welches NPO dran ist und was es tut, zeigt der Tracker nach Verhalten und Bedrohungsprinzip.',
      'pv-npoact',
    ],
    endtp: ['Prüft, ob die Mission gewonnen oder verloren ist. Sonst geht es weiter.', 'pv-end'],
    end: ['Die Mission ist entschieden.', 'pv-end'],
  },
  njo: {
    'pre-setup': [
      'Baut Killzone und Ziel-Marker nach der Missionskarte auf. Die Karte legt eure Drop Zone und die der NPOs fest.',
      'nj-setup',
    ],
    'pre-select': ['Wählt eure Operatoren (mit Nemesis weniger) und die NPO-Datenkarten nach Punkten.', 'nj-team'],
    'pre-deploy': ['Erst die NPOs nach den Regeln der Mission, dann eure Operatoren, alle mit Conceal.', 'nj-setup'],
    init: ['In TP 1 habt ihr die Initiative, danach würfelt ihr gegen die NPOs.', 'nj-strat'],
    ready: ['Ihr erhaltet CP, die Aktivierungskarten werden neu gemischt.', 'nj-strat'],
    gambit: ['Ab TP 2 holen die NPOs Verstärkung in den Pool. Ihr setzt Strategy Ploys ein.', 'nj-npo'],
    fire: [
      'Ihr aktiviert einen Operator, dann ziehen die NPOs eine Karte. Sie sagt, ob ein NPO, der Nemesis oder Verstärkung kommt.',
      'nj-cards',
    ],
    endtp: ['Prüft die Missionsziele dieses TP.', 'nj-end'],
    end: ['Das Ergebnis bestimmt die nächste Mission der Kampagne.', 'nj-end'],
  },
  nvs: {
    'pre-setup': ['Mission und Rollen stehen fest. Jetzt Roll-off, Drop Zones und Gelände nach der Mission.', 'nv-setup'],
    'pre-select': ['Jeder baut seinen Nemesis und wählt verdeckt weniger Operatoren als sonst.', 'nv-team'],
    'pre-deploy': ['Zuerst stellen beide ihren Nemesis auf, dann abwechselnd je die Hälfte der übrigen Operatoren.', 'nv-setup'],
    init: ['Roll-off um die Initiative, ohne Initiativkarten.', 'nv-init'],
    ready: ['Neue CP, alle Operatoren wieder bereit.', 'nv-init'],
    gambit: ['Abwechselnd Strategy Ploys einsetzen oder passen.', 'nv-init'],
    fire: [
      'Abwechselnd aktivieren. Jeder Nemesis aktiviert zweimal, das zweite Mal erst, wenn alle anderen eigenen Operatoren abgehandelt sind.',
      'nv-nemact',
    ],
    endtp: ['Tragt die VP dieses TP laut Mission ein.', 'nv-score'],
    end: ['Nemesis-Bonus und Endwertung sind eingerechnet.', 'nv-end'],
  },
};
const TUTSEL = [
  [
    'Spieler gegen Spieler',
    [
      ['ao26', 'Approved Ops 2026'],
      ['ao25', 'Approved Ops 2025'],
      ['ao24', 'Approved Ops 2024'],
      ['prelim', 'Preliminary Ops (Core Book)'],
    ],
  ],
  ['Koop und Solo', [['pve', 'Joint Ops (Core Book)']]],
  [
    'Nemesis Dossier',
    [
      ['njo', 'Joint Ops mit Nemesis (Koop/Solo)'],
      ['nvs', 'Nemesis & Adversary Ops (PvP)'],
    ],
  ],
];

function resetAll() {
  S = defS();
  LIB = {};
  try {
    localStorage.removeItem(SK);
    localStorage.removeItem(LK);
  } catch (e) {}
  OPEN.clear();
  save();
}
let WANT_TOP = false;
const toTop = () => {
  WANT_TOP = true;
};
function doTop() {
  if (!WANT_TOP) return;
  WANT_TOP = false;
  const ae = document.activeElement;
  if (ae && ae !== document.body && ae.blur) ae.blur();
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));
}
function upBtn() {
  const b = $('b-up');
  if (!b) return;
  const el = S.view === 'setup' || !g() ? $('setup') : $('step');
  const show = innerWidth <= 980 && !tutS().on && el && !el.hidden && el.getBoundingClientRect().top < -160;
  b.hidden = !show;
  b.textContent = el && el.id === 'step' ? '↑ Zum Ablauf' : '↑ Nach oben';
}
addEventListener('scroll', upBtn, { passive: true });
addEventListener('resize', upBtn);
document.addEventListener('change', e => {
  const t = e.target;
  if (!t || !t.dataset || !t.dataset.tut) return;
  const T = tutS();
  if (t.dataset.tut === 'ch') {
    T.i = +t.value;
    toTop();
  }
  if (t.dataset.tut === 'ex') T.ex = t.checked;
  if (t.dataset.tut === 'pk') {
    const L0 = tutList(),
      key = (L0[T.i | 0] || {}).k;
    if (TPK.includes(t.value)) {
      T.md = 'pvp';
      T.pk = t.value;
    } else T.md = t.value;
    const j = tutList().findIndex(c => c.k === key);
    T.i = j >= 0 ? j : 0;
  }
  render();
});
const OPEN = new Set();
document.addEventListener(
  'toggle',
  e => {
    const t = e.target;
    if (t && t.dataset && t.dataset.k) {
      t.open ? OPEN.add(t.dataset.k) : OPEN.delete(t.dataset.k);
    }
  },
  true,
);
function plx(s, n) {
  const t = S.cfg.p[s] && S.cfg.p[s].team;
  return (t && PLOYX[t] && PLOYX[t][n]) || null;
}
function plk(s, x) {
  const X = plx(s, x.n);
  return X ? X.k : x.d || '';
}
function pch(s, n) {
  const G = g();
  return G && G.pch && G.pch[s] ? G.pch[s][n] : '';
}
function stratRules(s, ctx, type) {
  type = type || 'S';
  const G = g();
  const p = S.cfg.p[s];
  const list = p.ploys.filter(x => x.t === type);
  if (!list.length || (s == 1 && pve())) return '';
  return `<div class="plr"><p class="hint" style="margin-top:8px"><b style="color:${col(s)}">${esc(pname(s))}</b> · Regeln aufklappen</p>${list
    .map(x => {
      const X = plx(s, x.n);
      const on = G && G.used[s][x.id];
      const k = 'pl-' + ctx + '-' + s + '-' + x.id;
      const ch = pch(s, x.n);
      const imm = type === 'F' || (X && X.du === 'Sofort.');
      const lock = X && X.no1 && G && G.tp === 1;
      let b = '';
      if (X) {
        if (X.w) b += `<p class="sm" style="margin:4px 0"><b>Wann:</b> ${esc(X.w)}</p>`;
        b += `<ul class="rl">${X.e.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
        if (X.ch)
          b += `<p class="sm" style="margin:6px 0 2px"><b>${on ? 'Gewählt' : 'Auswahl'}:</b></p><div class="wr">${X.ch.map(([v, d]) => (on ? `<button data-a="pch" data-s="${s}" data-n="${esc(x.n)}" data-v="${esc(v)}" class="${ch === v ? 'on' : ''}" title="${esc(d)}">${esc(v)}</button>${ib('ch|' + s + '|' + x.n + '|' + v, v + ' erklären')}` : `<span class="chip">${esc(v)}: ${esc(d)}</span>${ib('ch|' + s + '|' + x.n + '|' + v, v + ' erklären')}`)).join('')}</div>`;
        if (X.x) b += `<p class="hint">${esc(X.x)}</p>`;
        if (X.dn || X.dnc)
          b += `<p class="sm"><b>Beim Würfeln:</b> ${esc(X.dnc ? (X.dnc[ch] ? X.dnc[ch][1] : 'hängt von der Auswahl ab.') : X.dn)}</p>`;
        b +=
          type === 'F'
            ? `<p class="hint">Kosten ${+x.c}CP · einmal pro Turning Point</p>`
            : `<p class="hint">Kosten ${+x.c}CP · Dauer: ${esc(X.du || 'bis zum Ende des Turning Points.')}${lock ? ' · In TP 1 nicht einsetzbar.' : ''}</p>`;
      } else
        b += `<p class="sm">${esc(x.d || 'Keine Regel eingetragen.')}</p><p class="hint">Für dieses Team sind keine ausführlichen Regeln hinterlegt.</p>`;
      b += `<p class="hint">${lnk('kill-teams/' + (p.team && p.team !== 'custom' ? p.team : ''), 'Volltext auf Wahapedia')}</p>`;
      return `<details class="ply" data-k="${k}" ${OPEN.has(k) ? 'open' : ''}><summary><b>${esc(x.n)}</b>${ib('p|' + s + '|' + x.n, x.n + ' erklären')} <span class="mut sm">${+x.c}CP</span>${on ? ` <span class="chip on">${imm ? 'eingesetzt' : 'aktiv'}${ch ? ': ' + esc(ch) : ''}</span>` : ''}<span class="sm mut ps">${esc(plk(s, x))}</span></summary><div class="plb">${b}</div></details>`;
    })
    .join('')}</div>`;
}
function stratDice(d, shoot) {
  const G = g();
  if (!G) return '';
  const m = shoot ? 's' : 'f';
  const rows = [];
  [
    [d.as, 'a'],
    [d.ds, 'd'],
  ].forEach(([s, role]) => {
    if (s == null || !S.cfg.p[s] || (s == 1 && pve())) return;
    S.cfg.p[s].ploys
      .filter(x => x.t === 'S' && G.used[s][x.id])
      .forEach(x => {
        const X = plx(s, x.n);
        if (!X) return;
        const ch = pch(s, x.n);
        let dn = X.dn,
          md = X.m || '',
          rr = X.r || 'ad';
        if (X.dnc) {
          const c = X.dnc[ch];
          if (!c) {
            dn = 'Auswahl im Tab Ploys festlegen.';
            md = 'sf';
          } else {
            md = c[0];
            dn = c[1];
            rr = c[2] || 'ad';
          }
        }
        if (!dn || !md.includes(m) || !rr.includes(role)) return;
        const w = role === 'a' ? 'aw' : shoot ? null : 'dw';
        const ap = w ? (X.ap || []).concat((X.apc && X.apc[ch]) || []).filter(a => a[0].includes(m) && a[1].includes(role)) : [];
        rows.push(
          `<li><b style="color:${col(s)}">${esc(x.n)}${ch ? ' (' + esc(ch) + ')' : ''}</b>${ib('p|' + s + '|' + x.n, x.n + ' erklären')} <span class="mut">${role === 'a' ? 'Angreifer' : shoot ? 'Ziel' : 'Verteidiger'}</span>: ${esc(dn)} ${ap.map(a => `<button class="mini" data-a="d-srule" data-w="${w}" data-k="${a[2]}" data-v="${a[3] || 1}">${esc(WRK[a[2]][1])}${a[3] ? ' ' + a[3] + (a[2] === 'leth' ? '+' : '') : ''} setzen</button>`).join(' ')}</li>`,
        );
      });
  });
  const fr = [];
  [
    [d.as, 'a'],
    [d.ds, 'd'],
  ].forEach(([s, role]) => {
    if (s == null || !S.cfg.p[s] || (s == 1 && pve())) return;
    S.cfg.p[s].ploys
      .filter(x => x.t === 'F' && !G.used[s][x.id])
      .forEach(x => {
        const X = plx(s, x.n);
        if (!X || !X.dn) return;
        const md = X.m || '',
          rr = X.r || 'ad';
        if (!md.includes(m) || !(rr.includes(role) || (m === 'f' && rr === 'd'))) return;
        const w = role === 'a' ? 'aw' : shoot ? null : 'dw';
        const ap = w ? (X.ap || []).filter(a => a[0].includes(m) && a[1].includes(role)) : [];
        fr.push(
          `<li><b style="color:${col(s)}">${esc(x.n)}</b>${ib('p|' + s + '|' + x.n, x.n + ' erklären')} <span class="mut">${+x.c}CP · ${role === 'a' ? 'Angreifer' : shoot ? 'Ziel' : 'Verteidiger'}</span>: ${esc(X.dn)} <button class="mini" data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" ${G.cp[s] < +x.c ? 'disabled' : ''}>einsetzen</button>${ap.map(a => ` <button class="mini" data-a="d-srule" data-w="${w}" data-k="${a[2]}" data-v="${a[3] || 1}">${esc(WRK[a[2]][1])} setzen</button>`).join('')}</li>`,
        );
      });
  });
  const fbox = fr.length
    ? `<div class="pbox" style="--c:var(--mut)"><h3>Passende Firefight Ploys</h3><ul class="sm rl">${fr.join('')}</ul><p class="hint">„einsetzen“ zieht die CP ab und hakt den Ploy für diesen TP ab.</p></div>`
    : '';
  return (
    (rows.length
      ? `<div class="pbox" style="--c:var(--mut)"><h3>Aktive Strategy Ploys</h3><ul class="sm rl">${rows.join('')}</ul><p class="hint">Gilt nur, wenn die Bedingung erfüllt ist. „setzen“ trägt die Waffenregel bei der passenden Waffe ein.</p></div>`
      : '') + fbox
  );
}
const TUT = [
  {
    s: 'Grundlagen',
    h: 'Worum es geht',
    b: '<p>Kill Team ist ein Skirmish-Spiel für zwei Spieler. Jeder führt einen kleinen Trupp, das <b>Kill Team</b>, dessen Modelle <b>Operatoren</b> heißen. Gespielt wird auf einer <b>Killzone</b> von 30" × 22" mit viel Gelände.</p><p>Eine Partie dauert <b>vier Turning Points (TP)</b>. Für Missionsziele und ausgeschaltete Gegner gibt es <b>Siegpunkte (VP)</b>. Wer am Ende mehr VP hat, gewinnt.</p><p><b>So hilft dir der Tracker:</b></p><ul><li>Die Schrittkarte zeigt immer den aktuellen Schritt mit Checkliste. Mit <b>Weiter</b> geht es zum nächsten.</li><li>Die Werkzeug-Tabs liegen auf breiten Bildschirmen daneben, auf dem Handy darunter: Killzone in 3D, Operatoren mit Wunden, Würfeln, Wertung, Ploys und Regeln.</li><li>Oben siehst du TP und Phase, darunter VP und CP beider Spieler. <b>Rückgängig</b> nimmt den letzten Schritt zurück.</li></ul><p class="tt-tip">Dieses Tutorial kannst du jederzeit über den Knopf „Tutorial“ oben öffnen und wieder schließen. Ein laufendes Spiel bleibt dabei erhalten.</p>',
    a: [],
  },
  { s: 'Grundlagen', h: 'Spielablauf im Überblick', b: '', a: [], f: 'flow' },
  {
    s: 'Grundlagen',
    h: 'Was du brauchst',
    b: '<ul><li>Dein Kill Team mit den Datenkarten der Operatoren</li><li>Eine Killzone: Spielbrett und Geländeteile</li><li>Mindestens 10 sechsseitige Würfel (W6)</li><li>Ein Maßband in Zoll</li><li>Marker und Tokens, vor allem Ziel-Marker und Order-Tokens (Engage und Conceal, je mit „bereit“- und „aktiviert“-Seite)</li><li>Ein Missionspaket, im Turnier die Approved Ops</li></ul><p class="tt-tip">CP, VP, Wunden und Ploy-Nutzung führt der Tracker. Zettel brauchst du keinen.</p>',
    a: [],
  },
  {
    s: 'Grundlagen',
    h: 'Operatoren und Datenkarten',
    b: '<p>Jede Datenkarte hat vier Grundwerte:</p><ul><li><b>APL</b>: Aktionspunkte pro Aktivierung</li><li><b>Move</b>: wie weit der Operator sich bewegt, in Zoll</li><li><b>Save</b>: Wert für Verteidigungswürfel, zum Beispiel 3+</li><li><b>Wounds</b>: Lebenspunkte</li></ul><p>Jede Waffe hat <b>Atk</b> (Zahl der Angriffswürfel), <b>Hit</b> (nötiger Wurf), <b>Dmg</b> als normal/kritisch (zum Beispiel 3/4) und Waffenregeln wie Lethal oder Piercing.</p><p>Sinken die Wunden unter die Hälfte, ist der Operator <b>verletzt</b>: −2" Move, und der Hit seiner Waffen wird um 1 schlechter. Bei 0 Wunden ist er ausgeschaltet.</p><p class="tt-tip">Teams mit Stern (★) in der Teamauswahl haben hinterlegte Werte. Dann trägst du Operatoren mit einem Klick ein und der Würfeln-Tab kennt ihre Waffen.</p>',
    a: [['Operatoren-Tab', 'tab', 'ops']],
  },
  {
    s: 'Grundlagen',
    h: 'Messen, Sicht und Kontrollreichweite',
    b: '<ul><li>Gemessen wird in Zoll, immer von der Base aus.</li><li><b>Sichtbar</b> ist ein Operator, wenn der aktive Operator ihn sehen kann.</li><li><b>Kontrollreichweite</b>: Etwas ist darin, wenn es sichtbar und bis 1" entfernt ist. Das gilt in beide Richtungen.</li></ul><p>Viele Regeln hängen an der Kontrollreichweite: Wer einen Gegner in Kontrollreichweite hat, darf nicht schießen, aber kämpfen. Bewegungen dürfen nicht ohne Weiteres darin enden. Und Gelände in der Kontrollreichweite gibt Deckung.</p><p class="tt-tip">In der Killzone 3D kannst du mit „Messen“ zwei Punkte antippen. Ringe zeigen 1", 2", 3" und 6".</p>',
    a: [['Killzone 3D öffnen', 'tab', 'kz']],
  },
  {
    s: 'Grundlagen',
    h: 'Gelände',
    b: '<p>Geländeteile haben Merkmale, die festlegen, wie sie wirken:</p><ul><li><b>Heavy</b>: große Hindernisse. Ein Ziel dahinter kann <b>obscured</b> sein.</li><li><b>Light</b>: niedrige Deckung, zum Beispiel Schutt.</li><li><b>Vantage</b>: erhöhte Flächen. Wer von oben schießt, bekommt Vorteile.</li><li><b>Accessible</b>, <b>Insignificant</b>, <b>Exposed</b>, <b>Blocking</b>: Sonderfälle für Bewegung und Sicht.</li></ul><p>Volkus besteht aus zwei Strongholds, Ruinen und Schutt. Für die Karten aus Approved Ops 2025 und 2026 und die Missionen des Nemesis Dossiers zeigt der Tracker das Layout in 3D, für Volkus, Gallowdark, Tomb World, Bheta-Decima, Armageddon und Hivesprawl. Mit „Kartenansicht“ siehst du es von oben wie auf der Karte. Tippe ein Teil an, um seine Regeln und Maße zu sehen.</p>',
    a: [
      ['Killzone 3D öffnen', 'tab', 'kz'],
      ['Regeln-Tab', 'tab', 'rules'],
    ],
  },
  {
    s: 'Vorbereitung',
    h: 'Mission wählen',
    b: '<p>Im Turnier spielst du die <b>Approved Ops</b>. Jede Partie hat drei Arten von Ops:</p><ul><li><b>Crit Op</b>: gemeinsam für beide, meist rund um Ziel-Marker</li><li><b>Tac Op</b>: jeder wählt geheim eine aus den Archetypen seines Teams</li><li><b>Kill Op</b>: VP für ausgeschaltete Gegner, gestaffelt nach Kill Grade</li></ul><p>In TP 1 wählt jeder geheim eine davon als <b>Primary Op</b>. Am Ende bringt sie zusätzlich die Hälfte ihrer VP, aufgerundet.</p><p class="tt-tip">In der Aufstellung wählst du Missionspaket, Crit Op, Killzone und Karte. Die Karte legt Gelände, Drop Zones und Ziel-Marker fest.</p>',
    a: [['Zur Aufstellung', 'setup', '']],
    f: 'mission',
  },
  {
    s: 'Vorbereitung',
    h: 'Teams wählen',
    b: '<p>Jeder Spieler wählt sein Kill Team und trägt seine Operatoren ein. Welche Operatoren erlaubt sind, steht in der Teamliste auf der Teamseite.</p><p>Alternativ spielt ihr gemeinsam gegen <b>NPOs</b>, KI-gesteuerte Gegner mit festen Verhaltensregeln. Den Modus stellst du in der Aufstellung um.</p><p class="tt-tip">Die Teamwahl merkt sich der Tracker. Beim nächsten Spiel sind Operatoren und Ploys schon da.</p>',
    a: [['Zur Aufstellung', 'setup', '']],
  },
  {
    s: 'Vorbereitung',
    h: 'Schlachtfeld aufbauen',
    b: '<ol class="flow"><li>Gelände nach der gewählten Karte aufstellen</li><li>Crit Op festlegen und ihre Ziel-Marker legen</li><li>Roll-off: Der Gewinner entscheidet, wer die Initiative hat. Wer sie hat, wählt eine Drop Zone, der andere bekommt die andere.</li></ol><p>Ein <b>Roll-off</b> heißt: Beide würfeln einen W6, der höhere Wurf gewinnt, bei Gleichstand wird neu gewürfelt.</p><p>In Approved Ops 2025 und 2026 bekommt der Spieler ohne Initiative die Initiativkarte <b>Re-roll</b>. Mit Initiativkarten verändert man später die Würfe um die Initiative.</p><p>Liegt ein Ziel-Marker ganz im Gebiet eines Spielers, ist es dessen Marker. Der Marker auf der Mittellinie ist der zentrale.</p>',
    a: [['Killzone 3D öffnen', 'tab', 'kz']],
    f: 'setup',
  },
  {
    s: 'Vorbereitung',
    h: 'Operatoren, Ausrüstung und Tac Op',
    b: '<ol class="flow"><li>Operatoren verdeckt auswählen, dann gleichzeitig aufdecken</li><li>Verdeckt bis zu 4 Ausrüstungsoptionen wählen, jede nur einmal</li><li>Verdeckt eine Tac Op wählen</li></ol><p>Jeder startet mit <b>2CP</b>. In Approved Ops 2024 folgt danach noch ein <b>Scouting</b>-Schritt mit drei Optionen.</p><p class="tt-tip">Der Tracker zeigt Tac Ops verdeckt an. Erst „Wählen / ansehen“ blendet sie für den jeweiligen Spieler ein.</p>',
    a: [],
    f: 'select',
  },
  {
    s: 'Vorbereitung',
    h: 'Aufstellen',
    b: '<ol class="flow"><li>Ausrüstung abwechselnd Stück für Stück platzieren</li><li>Abwechselnd je ein Drittel des Teams (aufgerundet) ganz in der eigenen Drop Zone aufstellen</li><li>Alle Operatoren beginnen mit der Order <b>Conceal</b></li></ol><p>Der Spieler mit Initiative beginnt jeweils.</p>',
    a: [],
    f: 'deploy',
  },
  {
    s: 'Ein Turning Point',
    h: 'Ablauf eines Turning Points',
    b: '<p>Jeder TP hat zwei Phasen, immer in dieser Reihenfolge:</p><ol class="flow"><li><b>Strategy Phase</b>: Initiative, Ready, Gambits</li><li><b>Firefight Phase</b>: abwechselnd Operatoren aktivieren, bis alle aktiviert sind</li><li>Danach werten und den nächsten TP beginnen</li></ol><p>Nach dem vierten TP endet die Schlacht.</p><p class="tt-tip">Der Balken in der Kopfzeile oben zeigt, in welchem TP ihr seid.</p>',
    a: [],
  },
  {
    s: 'Ein Turning Point',
    h: 'Initiative',
    b: '<p>Wer die Initiative hat, aktiviert zuerst und entscheidet, in welcher Reihenfolge gleichzeitige Regeln abgehandelt werden.</p><ul><li>In TP 1 legt der Ablauf des Missionspakets die Initiative fest.</li><li>Ab TP 2 gibt es einen Roll-off. Der Gewinner entscheidet, wer die Initiative nimmt.</li><li>Bei Gleichstand entscheidet, wer im letzten TP <b>nicht</b> die Initiative hatte.</li></ul><p>In Approved Ops 2025 und 2026 würfelt ihr in jedem TP um die Initiative, auch im ersten, und würfelt Gleichstände nicht neu. Danach dürfen beide abwechselnd Initiativkarten spielen, beginnend mit dem, der gerade verliert.</p>',
    a: [],
    f: 'init',
  },
  {
    s: 'Ein Turning Point',
    h: 'Ready und Command Points',
    b: '<ul><li>Jeder Spieler erhält 1CP. Ab TP 2 erhält der Spieler <b>ohne</b> Initiative 2CP.</li><li>Alle Operatoren werden wieder bereit: Order-Tokens auf die helle Seite drehen.</li></ul><p>CP gibst du für <b>Ploys</b> aus:</p><ul><li><b>Strategy Ploys</b> im Gambit-Schritt</li><li><b>Firefight Ploys</b> während der Firefight Phase</li><li><b>Command Re-roll</b> (1CP): einen eigenen Angriffs- oder Verteidigungswürfel neu würfeln</li></ul><p class="tt-tip">Den Ready-Schritt erledigt der Tracker automatisch, auch die CP.</p>',
    a: [],
  },
  {
    s: 'Ein Turning Point',
    h: 'Gambits',
    b: '<p>Beginnend mit dem Spieler mit Initiative setzt jeder abwechselnd einen <b>Strategic Gambit</b> ein oder passt. Die meisten Gambits sind Strategy Ploys. Der Schritt endet, wenn beide direkt nacheinander passen.</p><p>Jeder Gambit darf nur einmal pro TP eingesetzt werden. Die Wirkung eines Strategy Ploys hält normalerweise bis zum Ende des TP.</p><p class="tt-tip">Im Gambit-Schritt und im Ploys-Tab kannst du die Regeln jedes Strategy Ploys aufklappen. Aktive Ploys erscheinen beim Würfeln als Hinweis.</p>',
    a: [['Ploys-Tab', 'tab', 'ploy']],
    f: 'gambit',
  },
  {
    s: 'Ein Turning Point',
    h: 'Firefight: Operatoren aktivieren',
    b: '<p>Die Spieler aktivieren abwechselnd je einen bereiten Operator, beginnend mit der Initiative. Eine Aktivierung hat drei Schritte:</p><ol class="flow"><li><b>Order wählen</b>: Engage oder Conceal. Sie gilt bis zur nächsten Aktivierung.</li><li><b>Aktionen ausführen</b>, insgesamt höchstens so viele AP wie die APL. Jede Aktion nur einmal pro Aktivierung.</li><li>Der Operator ist danach <b>aktiviert</b> (expended).</li></ol><ul><li><b>Engage</b>: alle Aktionen erlaubt, darf counteracten.</li><li><b>Conceal</b>: kein Schießen, kein Charge, kein Counteract. Dafür ist der Operator in Deckung kein gültiges Ziel.</li></ul><p class="tt-tip">Im Firefight-Schritt tippst du den Operator an, den du aktivierst. Der Tracker zählt mit, wer noch bereit ist.</p>',
    a: [],
  },
  {
    s: 'Ein Turning Point',
    h: 'Aktionen',
    b: '<table class="vp tt-act"><thead><tr><th>Aktion</th><th>AP</th><th>Kurz</th></tr></thead><tbody><tr><td>Reposition</td><td>1</td><td>Bis zum Move-Wert bewegen, in geraden Abschnitten, jeweils auf volle Zoll aufgerundet. Nicht in gegnerische Kontrollreichweite.</td></tr><tr><td>Dash</td><td>1</td><td>Wie Reposition, aber nur 3" und ohne Klettern.</td></tr><tr><td>Fall Back</td><td>2</td><td>Aus der Kontrollreichweite eines Gegners zurückziehen.</td></tr><tr><td>Charge</td><td>1</td><td>Move + 2", muss in Kontrollreichweite eines Gegners enden. Nur mit Engage.</td></tr><tr><td>Shoot</td><td>1</td><td>Schießen. Nur mit Engage und ohne Gegner in Kontrollreichweite.</td></tr><tr><td>Fight</td><td>1</td><td>Nahkampf gegen einen Gegner in Kontrollreichweite.</td></tr><tr><td>Pick Up / Place Marker</td><td>1</td><td>Marker aufnehmen oder ablegen, wenn die Mission das vorsieht.</td></tr></tbody></table><p>Einige Kombinationen sind ausgeschlossen: Wer Charge macht, darf in derselben Aktivierung kein Reposition, Dash oder Fall Back machen, und umgekehrt. Fall Back und Reposition schließen sich ebenfalls aus. Dazu kommen Aktionen aus Mission, Killzone und Team, etwa Door Fight auf Volkus.</p>',
    a: [['Regeln-Tab', 'tab', 'rules']],
  },
  {
    s: 'Ein Turning Point',
    h: 'Schießen',
    b: '<ol class="flow"><li><b>Waffe wählen</b> und so viele Würfel nehmen, wie der Atk-Wert angibt.</li><li><b>Gültiges Ziel wählen</b>: Ein Engage-Ziel muss sichtbar sein, ein Conceal-Ziel sichtbar und nicht in Deckung. Kein eigener Operator darf in seiner Kontrollreichweite sein.</li><li><b>Angriffswürfel</b>: Jeder Wurf ab dem Hit-Wert trifft, jede 6 ist kritisch, jede 1 verfehlt.</li><li><b>Verteidigung</b>: Der Verteidiger würfelt 3 Würfel gegen seinen Save. Ist das Ziel in Deckung, behält er einen davon ungewürfelt als normalen Erfolg (Cover Save).</li><li><b>Blocken</b>: Ein normaler Save blockt einen normalen Treffer, zwei normale einen kritischen, ein kritischer Save blockt jeden.</li><li><b>Schaden</b>: Jeder ungeblockte Treffer macht den normalen oder kritischen Schaden der Waffe.</li></ol><p><b>In Deckung</b> ist ein Ziel, wenn Gelände dazwischen in seiner Kontrollreichweite liegt, außer der Schütze ist bis 2" heran. <b>Obscured</b> ist es hinter Heavy-Gelände, das mehr als 1" von beiden entfernt ist: Dann verliert der Angreifer einen Treffer und Krits zählen nur als normale.</p><p class="tt-tip">Der Würfeln-Tab rechnet das alles durch, auch Deckung, Obscured, Vantage und Waffenregeln. Probier es mit dem Beispiel aus.</p>',
    a: [['Beispiel: Schuss würfeln', 'demo', 'shoot']],
  },
  {
    s: 'Ein Turning Point',
    h: 'Nahkampf',
    b: '<ol class="flow"><li>Einen Gegner in Kontrollreichweite wählen. Er schlägt zurück.</li><li>Beide wählen eine Nahkampfwaffe und würfeln gleichzeitig. Jeder Unterstützer verbessert den Hit um 1.</li><li>Abwechselnd, beginnend mit dem Angreifer, je einen Erfolg auflösen: <b>Strike</b> macht sofort Schaden, <b>Block</b> hebt einen noch offenen Erfolg des Gegners auf.</li><li>Ein normaler Erfolg blockt einen normalen, ein kritischer blockt jeden.</li><li>Der Kampf endet, wenn ein Operator ausgeschaltet ist oder alle Erfolge aufgelöst sind.</li></ol><p>Ein <b>Unterstützer</b> ist ein eigener Operator in Kontrollreichweite des Gegners, der selbst keinen anderen Gegner in Kontrollreichweite hat.</p><p class="tt-tip">Im Würfeln-Tab führt dich der Nahkampf Würfel für Würfel durch Strike und Block.</p>',
    a: [['Beispiel: Nahkampf würfeln', 'demo', 'fight']],
  },
  {
    s: 'Ein Turning Point',
    h: 'Counteract',
    b: '<p>Sind alle deine Operatoren aktiviert, der Gegner hat aber noch bereite, darfst du statt einer Aktivierung <b>counteracten</b>:</p><ul><li>Ein aktivierter Operator mit <b>Engage</b>-Order führt eine 1AP-Aktion kostenlos aus (nicht Guard).</li><li>Er bewegt sich dabei höchstens 2".</li><li>Jeder Operator nur einmal pro TP. Counteracten ist freiwillig.</li><li>Danach ist wieder der Gegner dran.</li></ul><p class="tt-tip">Der Tracker zeigt im Firefight an, wann Counteract möglich ist und welche Operatoren in Frage kommen.</p>',
    a: [],
  },
  {
    s: 'Ein Turning Point',
    h: 'Schaden und Ausschalten',
    b: '<ul><li>Schaden zieht Wunden ab.</li><li>Unter der Hälfte der Startwunden ist der Operator <b>verletzt</b>: −2" Move, Hit 1 schlechter.</li><li>Bei 0 Wunden ist er <b>ausgeschaltet</b> und wird nach der laufenden Aktion entfernt.</li><li>Ausgeschaltete Gegner zählen für die Kill Op.</li></ul><p class="tt-tip">Wunden trägst du im Operatoren-Tab oder direkt im Firefight-Schritt ein. Nach einem Würfelergebnis kannst du den Schaden mit einem Tipp übernehmen.</p>',
    a: [['Operatoren-Tab', 'tab', 'ops']],
  },
  {
    s: 'Ein Turning Point',
    h: 'Ende des Turning Points',
    b: '<p>Am Ende jedes TP prüft ihr die Wertung. Viele Ops bringen erst ab dem Ende von TP 2 Punkte. Was genau zählt, steht bei der Crit Op und bei jeder Tac Op.</p><ul><li>Crit Op werten</li><li>Tac Op aufdecken, sobald ihre Bedingung erfüllt ist, und werten</li><li>Kill Grade prüfen: Jeder neue Grade bringt 1 VP</li></ul><p class="tt-tip">Im Schritt „Ende von TP“ trägst du die VP ein. Die Wertung zeigt alle Ops und die Kill-Grade-Tabelle.</p>',
    a: [['Wertung', 'tab', 'vp']],
    f: 'endtp',
  },
  {
    s: 'Spielende',
    h: 'Die Schlacht endet',
    b: '<p>Nach dem vierten TP endet die Schlacht:</p><ol class="flow"><li>Letzte Wertung der Ops</li><li>Primary Op aufdecken: Sie bringt die Hälfte ihrer VP noch einmal, aufgerundet</li><li>Kill Op: Wer den höheren Kill Grade hat, erhält 1 VP zusätzlich</li><li>Wer die meisten VP hat, gewinnt</li></ol><p class="tt-tip">Der Tracker rechnet den Bonus der Primary Op selbst aus und zeigt das Endergebnis.</p>',
    a: [],
    f: 'end',
  },
  {
    s: 'Spielende',
    h: "Los geht's",
    b: '<p>Du kennst jetzt den ganzen Ablauf. Im Spiel führt dich der Tracker Schritt für Schritt durch alle Phasen.</p><p>Schalte die <b>Erklärungen im Spiel</b> ein, dann zeigt jeder Schritt zusätzlich eine kurze Einsteiger-Erklärung mit Verweis auf das passende Kapitel.</p>',
    a: [['Zur Aufstellung', 'setup', '']],
  },
];
const TUTX = {
  'pre-setup': [
    'Hier entsteht das Schlachtfeld: Gelände nach der Karte, Ziel-Marker der Crit Op, dann der Roll-off. Der Gewinner bestimmt, wer die Initiative hat, und wer sie hat, wählt die Drop Zone.',
    8,
  ],
  'pre-select': [
    'Jetzt wird geheim gewählt: welche Operatoren mitspielen, welche Ausrüstung und welche Tac Op. Erst danach wird gemeinsam aufgedeckt.',
    9,
  ],
  'pre-scout': ['Scouting gibt es nur in Approved Ops 2024: Jeder wählt geheim einen kleinen Vorteil vor der Schlacht.', 9],
  'pre-deploy': [
    'Abwechselnd wird aufgestellt: erst Ausrüstung, dann jeweils ein Drittel des Teams. Alle Operatoren starten mit Conceal und sind in Deckung damit kein Ziel.',
    10,
  ],
  init: [
    'Wer die Initiative hat, aktiviert in diesem TP zuerst. Das ist meist ein Vorteil, aber der Spieler ohne Initiative erhält dafür mehr CP.',
    12,
  ],
  ready: ['Neue CP und alle Operatoren wieder bereit. Hier musst du nur kontrollieren, ob die Order-Tokens am Tisch umgedreht sind.', 13],
  gambit: [
    'Jetzt setzt ihr abwechselnd Strategy Ploys ein oder passt. Klapp einen Ploy auf, um zu lesen, was er bewirkt. Wenn beide nacheinander passen, beginnt der Firefight.',
    14,
  ],
  fire: [
    'Abwechselnd je einen Operator aktivieren: Order wählen, Aktionen bis zur APL, fertig. Wer keine bereiten Operatoren mehr hat, darf counteracten.',
    15,
  ],
  endtp: ['Jetzt wird gewertet. Prüft Crit Op, Tac Op und Kill Grade und tragt die VP ein.', 21],
  end: ['Die Schlacht ist vorbei. Die Primary Op bringt noch einmal die Hälfte ihrer VP, dann zählt die Summe.', 22],
};
function tutS() {
  if (!S.tut) S.tut = { on: false, i: 0, ex: false };
  return S.tut;
}

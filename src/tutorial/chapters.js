/* tutorial/chapters: Tutorial chapters (TUT) including co-op and Nemesis */
/* ===== Tutorial: Joint Ops (Core Book), Nemesis Dossier Joint Ops, Nemesis/Adversary Ops ===== */
const TT = (k, s, h, b, a) => ({ k, s, h, b, a: a || [] });
const TNEM = TT(
  'nj-nem',
  'Nemesis',
  'NEMESIS operatives',
  `<p>A <b>NEMESIS</b> is a particularly large, powerful operative, such as a Dreadnought, a battlesuit or a monster. Its stats depend on its size:</p><table class="vp"><thead><tr><th>Size</th><th>Control</th><th>Move</th><th>Save</th><th>Wounds</th><th>Weapons</th></tr></thead><tbody><tr><td>Small</td><td>4</td><td>6"</td><td>4+</td><td>35</td><td>2</td></tr><tr><td>Medium</td><td>5</td><td>6"</td><td>4+</td><td>50</td><td>2</td></tr><tr><td>Large</td><td>6</td><td>6"</td><td>4+</td><td>75</td><td>3</td></tr></tbody></table><p><b>Control</b> replaces the APL everywhere except when spending AP, for example when controlling markers. A Nemesis activates <b>twice per TP</b>.</p><ul><li><b>Extra Defence:</b> one additional defence dice against shooting while it is not injured</li><li><b>Bulky:</b> not on Vantage terrain above 2", larger control range when fighting, moves through normal operatives, APL changes don't apply</li><li><b>Towering Size:</b> no Conceal order, hardly any cover, can be shot even within control range of friendly operatives</li></ul><p>Large bases don't fit everywhere. Large Nemesis operatives aren't intended for tight killzones such as Tomb World.</p>`,
);
const TBUILD = TT(
  'nj-build',
  'Nemesis',
  'Building a Nemesis',
  `<p>With the <b>Nemesis custom builder</b> you build the datacard to match your model:</p><ol class="flow"><li><b>Faction:</b> Aeldari, Chaos, Imperium, Leagues of Votann, Necrons, Orks, T'au or Tyranids. All operatives on that side need the same one.</li><li><b>Size:</b> small, medium or large. It sets the stats and the number of weapons.</li><li><b>Behaviour:</b> only for an NPO Nemesis: Brawler, Marksman, Battler or Guardian.</li><li><b>Weapons:</b> from the list, to match the model. Some count double (selection 2), the basic melee weapon not at all. Twinned and Paired enhance another weapon.</li><li><b>Traits:</b> the faction grants a fixed trait. Plus one Nemesis trait, and another for each unused weapon selection.</li><li><b>Name:</b> model name and, if you like, an epithet.</li></ol><p>The book shows four examples: Armoured Sentinel, XV8 Crisis Battlesuit, Screamer-Killer and Redemptor Dreadnought.</p><p class="tt-tip">In the setup you select a template or build your own. The tracker counts the selections and factors traits such as Fury into the weapons.</p>`,
);
const TUTM = {
  pve: [
    TT(
      'pv0',
      'Basics',
      "What it's about",
      `<p>In <b>Joint Ops</b> from the Core Book you don't play against each other, but alone or together against <b>NPOs</b> (non-player operatives). Nobody at the table controls them: their behaviour is on their datacard, and you make every open decision according to the <b>threat principle</b>, i.e. in the way that is worst for you.</p><p>If several of you play, you are still <b>one</b> player: there is only one set of CP and equipment, which you share.</p><p>Joint Ops is meant as an introduction: for new players learning with help, and for solo games without an opponent. The Joint Ops from the Nemesis Dossier offer more of a challenge.</p><p>How the tracker helps: the current step with a checklist is shown in the step card (next to the tools on a wide screen, above them on a phone). For every NPO activation it shows which order and which action the NPO selects.</p>`,
    ),
    { k: 'flow', s: 'Basics', h: 'Game sequence at a glance', fb: () => flowPve() },
    TT(
      'pv2',
      'Basics',
      'What you need',
      `<ul><li>Your kill team with its datacards</li><li>The Volkus killzone. Each mission has its own map.</li><li>Models for the NPOs, any miniatures from your collection</li><li>The NPO datacards from the Core Book: Trooper, Tough, Warrior and Heavy, each Brawler or Marksman</li><li>D6, tape measure, objective markers and order tokens</li><li>Optional: equipment for the NPOs from the equipment pack, e.g. barricades</li></ul><p class="tt-tip">The NPO stats are stored in the tracker.</p>`,
    ),
    3,
    4,
    5,
    TT(
      'pv-mis',
      'Preparation',
      'Select a mission',
      `<p>There are three missions. Roll a D3 or play them in order:</p><ol class="flow"><li><b>Breach:</b> you win when all NPOs are incapacitated. NPOs up to 90 wounds in total.</li><li><b>Sabotage:</b> you win when each objective marker is sabotaged (Sabotage action, 1AP, not in TP 1). NPOs up to 90 wounds; they bring reinforcements.</li><li><b>Escape:</b> you escape across the NPOs' edge. You win if more than half escape. NPOs up to 77 wounds; they bring reinforcements.</li></ol><p>In all three missions you lose if all your operatives are incapacitated. There is no fixed end after four TPs.</p>`,
    ),
    TT(
      'pv-team',
      'Preparation',
      'Select kill team and NPOs',
      `<p><b>Solo</b>, you select your kill team as usual. <b>In co-op</b> you split one team, or each player takes half of their own team (round up for an odd number, round down for more challenge). Team rules then only apply to operatives with the matching keywords.</p><p>For the NPOs you don't select kill teams, but datacards. The wounds of all NPOs combined cannot exceed the mission's cap. For a harder or easier game, shift this cap.</p><p>Custom NPO datacards modelled on existing teams are allowed; leave out rules that don't suit basic troops.</p><p class="tt-tip">In the setup you add NPOs with a button; the tracker counts the wounds.</p>`,
    ),
    TT(
      'pv-setup',
      'Preparation',
      'Setting up the battle and operatives',
      `<ol class="flow"><li>Set up the killzone and objective markers according to the mission map</li><li>Set up equipment for the NPOs where it makes sense, if you use any</li><li>Set up NPOs with a Conceal order wholly within their drop zone, spread out and in cover</li><li>Set up your equipment and your operatives wholly within your drop zone with a Conceal order</li></ol><p>You start with <b>2CP</b>. The NPOs don't use CP.</p>`,
    ),
    TT(
      'pv-beh',
      'NPOs',
      'NPO behaviour',
      `<p>Each NPO datacard has a behaviour. For each action, the NPO performs the <b>first</b> one that is currently possible. If none is possible, it is expended (when counteracting, it passes).</p><h3>Brawler</h3><p>Engage if it can fight or charge during this activation, otherwise Conceal.</p><ol><li>Fight</li><li>Charge the closest enemy operative, shortest route</li><li>Reposition towards the closest enemy operative, in cover if possible</li><li>Dash towards the closest enemy operative, in cover if possible</li></ol><h3>Marksman</h3><p>Engage if it can shoot during this activation, otherwise Conceal.</p><ol><li>Fall Back into cover, ideally with a clear shot at a target, otherwise with line of sight to an objective marker</li><li>Shoot</li><li>Reposition into cover, likewise</li><li>Dash into cover, likewise</li></ol>`,
    ),
    TT(
      'pv-threat',
      'NPOs',
      'Threat principle',
      `<p>Anything the rules leave open for NPOs, you decide in the way that is <b>worst for you</b>. If that can't be determined, it is random.</p><h3>Which NPO activates?</h3><ol><li>One that can shoot or fight according to its behaviour and is the most threatening</li><li>One that is not in cover from your operatives</li><li>One that is closer to your operatives</li></ol><h3>Who is shot?</h3><p>Not obscured → not in cover → holding an objective marker → closest → wounded → ready.</p><h3>Who does it attack in melee?</h3><p>Wounded → holding an objective marker → ready.</p>`,
    ),
    11,
    TT(
      'pv-init',
      'A Turning Point',
      'Initiative',
      `<p>At the start of each TP you roll a D6 and one D6 for the NPOs. If the NPOs win, they <b>always</b> take the initiative. If you win, you decide.</p><p>The side with the initiative activates first.</p><p class="tt-tip">In the “Initiative” step, tap who won.</p>`,
    ),
    TT(
      'pv-ready',
      'A Turning Point',
      'Ready and Command Points',
      `<p>You gain CP as usual: one in TP 1, then one with the initiative and two without. The NPOs gain no CP and use no ploys.</p><p>All operatives on both sides are readied.</p>`,
    ),
    TT(
      'pv-gambit',
      'A Turning Point',
      'Gambits and reinforcements',
      `<p>You use Strategy Ploys or pass. The NPOs always pass.</p><p>In <b>Sabotage</b> and <b>Escape</b> the NPOs call reinforcements when at least half of them are incapacitated: as a STRATEGIC GAMBIT, two randomly selected incapacitated NPOs (not Heavy) or one Heavy return, with a Conceal order and in cover if possible.</p><ul><li>Sabotage: within 3" of a reinforcement marker</li><li>Escape: wholly within the NPO drop zone, within 6" of a killzone edge and more than 6" from your operatives</li></ul><p class="tt-tip">In the Gambit step, the tracker shows whether reinforcements are due and selects them at the press of a button.</p>`,
    ),
    15,
    TT(
      'pv-npoact',
      'A Turning Point',
      'Activating NPOs',
      `<p>When it is the NPO side's turn, you select which NPO activates according to the threat principle. Then:</p><ol class="flow"><li>Order according to the behaviour (Engage or Conceal)</li><li>Actions in the order of the behaviour until the APL is used up</li><li>Targets according to the threat principle</li></ol><p>NPOs also <b>counteract</b>: if the NPO side has no ready operatives left, an expended NPO with an Engage order performs the first suitable 1AP action of its behaviour. If none is possible, it passes.</p><p class="tt-tip">For each NPO the tracker shows the order, action list and target selection.</p>`,
    ),
    16,
    17,
    18,
    19,
    20,
    TT(
      'pv-end',
      'End of the game',
      'Victory and defeat',
      `<p>The battle ends as soon as the mission is decided, not after a fixed number of TPs:</p><ul><li><b>Breach:</b> victory when all NPOs are incapacitated</li><li><b>Sabotage:</b> victory when each objective marker is sabotaged</li><li><b>Escape:</b> as soon as none of your operatives are left in the killzone: victory if more than half have escaped</li><li>Defeat in Breach and Sabotage when all your operatives are incapacitated</li></ul><p class="tt-tip">At the end of each TP, tap “Mission won” or “Mission lost”, otherwise the game continues.</p>`,
    ),
    TT(
      'pv-go',
      'End of the game',
      "Let's go",
      `<p>In the setup, select the game mode <b>Co-op/solo against NPOs (Core Book)</b>, then the mission, kill team and NPOs. The tracker guides you through every step.</p>`,
      [['Go to setup', 'setup', '']],
    ),
  ],
  njo: [
    TT(
      'nj0',
      'Basics',
      "What it's about",
      `<p>The <b>Nemesis Dossier</b> (Kill Team: Nemesis Operatives, May 2026) brings <b>NEMESIS operatives</b> into play: huge enemies or allies such as Dreadnoughts, battlesuits and monsters.</p><p><b>Joint Ops</b> is the player vs environment (PvE) mode: you play alone or together against NPOs. One or both sides can have a Nemesis. In co-op you are <b>one</b> player and share CP and equipment.</p><p>Compared to the Joint Ops from the Core Book, much is new: NPOs activate via <b>activation cards</b>, they have points, bring reinforcements and have four behaviours. The four missions can be linked into a <b>campaign</b>.</p><p>If you like, use a <b>game master</b>: they run the NPOs according to the rules so you can concentrate on your kill team.</p><p>There are also two special missions: <b>The Hidden Enemy</b> with the Ambull and <b>Betrayal</b> with the Archivist.</p>`,
    ),
    { k: 'flow', s: 'Basics', h: 'Game sequence at a glance', fb: () => flowNjo() },
    TT(
      'nj-need',
      'Basics',
      'What you need',
      `<ul><li>Your kill team with its datacards</li><li>Killzone: Volkus</li><li>NPO models of one faction and their datacards from the Nemesis Operatives card set</li><li>The NPO activation cards 1–13. Substitute: one suit of normal playing cards (ace 1, jack 11, queen 12, king 13)</li><li>If you play with a Nemesis: the model and two blank Nemesis datacards</li><li>D6, tape measure, markers and order tokens</li></ul><p class="tt-tip">The tracker draws the activation cards, runs the reinforcement pool and knows the stats of all NPO datacards.</p>`,
    ),
    3,
    4,
    5,
    TNEM,
    TBUILD,
    TT(
      'nj-mis',
      'Preparation',
      'Missions and campaign',
      `<p>Joint Ops has four missions. For a single game, select one or roll for it. As a campaign you start with 01; the result determines the next one each time:</p><ol class="flow"><li><b>01 Erosion of Power:</b> sabotage objective markers, 1VP per sabotage. After 4 TPs the VP count.</li><li><b>02 Outmanoeuvre:</b> half your kill team outflanks from TP 2. At the end, hold two markers and contest the third.</li><li><b>03 Ambush:</b> coordinate the escape at the objective marker and escape across the escape edge.</li><li><b>04 Strongpoint Assault:</b> Offence or Defence. Two markers move through positions 1, 2 and 3. Five TPs.</li></ol><p>A major victory in 04 as Offence wins the campaign; a major defeat as Defence loses it.</p><p>Plus: <b>The Hidden Enemy</b> (Ambull pack).</p>`,
    ),
    TT(
      'nj-team',
      'Preparation',
      'Select a kill team',
      `<p>You select a kill team. If you play with your own Nemesis, it needs the same faction as the team, and you take <b>fewer operatives</b>:</p><table class="vp"><thead><tr><th>Normal</th><th>small</th><th>medium</th><th>large Nemesis</th></tr></thead><tbody><tr><td>6</td><td>4</td><td>3</td><td>2</td></tr><tr><td>8</td><td>5</td><td>4</td><td>3</td></tr><tr><td>10</td><td>7</td><td>5</td><td>3</td></tr><tr><td>12</td><td>8</td><td>6</td><td>4</td></tr><tr><td>14</td><td>9</td><td>7</td><td>5</td></tr></tbody></table><p>The remaining operatives must meet the team's selection rules, but mandatory operatives such as the LEADER can be left out. Operatives that count multiple times or together count the same way here. In co-op you then split the operatives.</p><p class="tt-tip">In the setup the tracker shows the right number for your kill team size.</p>`,
    ),
    TT(
      'nj-npo',
      'Preparation',
      'NPOs and points',
      `<p>All NPOs in a game have the same faction, including a NEMESIS NPO. Instead of a kill team you select NPO datacards to match your models.</p><p>Each NPO datacard has a <b>points value</b>, e.g. Cadian 1, Battle Sister 2, Intercessor 3. The mission sets the starting points depending on the NEMESIS NPO, for example in Erosion of Power: 15 without, 11 with a small, 8 with a medium, 5 with a large one.</p><p>Unused points go into the <b>reinforcement pool</b>. NPO gambits and activation cards fill it up. When there are enough, you set up reinforcements and deduct the points.</p><p class="tt-tip">The tracker runs the pool. In the Gambit step it rolls for reinforcements, and tapping a datacard sets up an NPO.</p>`,
    ),
    TT(
      'nj-setup',
      'Preparation',
      'Setting up the battle and operatives',
      `<ol class="flow"><li>Determine kill team and mission, set up the killzone and objective markers according to the map. The map determines the drop zones.</li><li>Build the Nemesis, select operatives, select NPO datacards</li><li>Up to 4 equipment options, together and not per player. NPOs get none.</li><li>Together you gain 2CP, the NPOs none</li><li>Set up your equipment that is set up before the battle</li><li>Set up NPOs according to the mission's rules, with a Conceal order</li><li>Set up your operatives wholly within your drop zone with a Conceal order. If a Nemesis is too big for it, it is set up with its base touching its killzone edge.</li></ol>`,
    ),
    TT(
      'nj-strat',
      'A Turning Point',
      'Strategy phase',
      `<ul><li><b>Initiative:</b> you have it in TP 1. After that you roll a D6 and the NPOs one. If the NPOs win, they always take the initiative.</li><li><b>Ready:</b> you gain CP as usual, the NPOs none. The activation cards are reshuffled.</li><li><b>Gambits:</b> the NPOs only use their mission's STRATEGIC GAMBITS, usually reinforcements from TP 2, and then pass.</li></ul>`,
    ),
    TT(
      'nj-cards',
      'A Turning Point',
      'NPO activation cards',
      `<p>When it is the NPO side's turn, a card is drawn. The mission's table says what happens. In Erosion of Power, for example:</p><table class="vp"><tbody><tr><td>1–8</td><td style="text-align:left">activate one NPO (not the Nemesis)</td></tr><tr><td>9–10</td><td style="text-align:left">1 point of reinforcements</td></tr><tr><td>11–13</td><td style="text-align:left">activate the NEMESIS NPO with APL 3</td></tr></tbody></table><ul><li>If the card can't be carried out, the NPO activation is skipped and it is your turn again.</li><li>A card is drawn even if all NPOs are expended, because some cards bring reinforcements.</li><li>NPOs <b>don't counteract</b>.</li><li>The deck stays face down; you can view the discard pile at any time. It is reshuffled in the Ready step and when the deck is empty.</li></ul><p class="tt-tip">In the Firefight phase you draw the card with one tap. The tracker shows the effect and the matching NPOs.</p>`,
    ),
    TT(
      'nj-nemact',
      'A Turning Point',
      'Activating the Nemesis',
      `<p><b>NEMESIS NPO:</b> only activates via activation cards, no more than twice per TP. The card sets the APL (2 or 3). It moves no more than 12" per TP.</p><p><b>Your Nemesis:</b> activates twice per TP, the second time only once all other friendly operatives are expended. No more than <b>5AP</b> and <b>12"</b> of movement per TP in total. It cannot perform mission actions or actions from equipment; Operate Hatch and Breach are allowed.</p><p class="tt-tip">The tracker counts the Nemesis' activations, AP and movement.</p>`,
    ),
    TT(
      'nj-beh',
      'NPOs',
      'NPO behaviour',
      `<p>Each NPO performs the <b>first</b> possible action of its behaviour. If none is possible, it is expended. A NEMESIS NPO always has Engage.</p><ul><li><b>Brawler:</b> Fight → Charge the closest player operative → Reposition towards it → Dash towards it</li><li><b>Marksman:</b> Fall Back to a clear shot → Shoot → Reposition to a clear shot → Dash</li><li><b>Battler:</b> Fight → Charge → Reposition towards the closest player operative → Shoot → Dash</li><li><b>Guardian:</b> Fight → Shoot → Charge if a player operative is within 4" → Reposition to a clear shot → Dash</li></ul><p>Order: Engage if the NPO fights, charges or shoots during this activation (depending on its behaviour), otherwise Conceal. Where it moves without a target is determined by the mission.</p>`,
    ),
    TT(
      'nj-threat',
      'NPOs',
      'Threat principle',
      `<p>Make decisions for NPOs in the way that is worst for you, especially if it prevents your victory. Otherwise it is random.</p><h3>Which NPO activates?</h3><ol><li>One that can shoot or fight and is the most threatening doing so</li><li>One that is not in cover from your operatives</li><li>One that is closer to your operatives</li></ol><h3>Setting up NPOs</h3><ol><li>So that they are more likely to prevent your victory</li><li>So that they can charge, shoot or fight better</li><li>In cover or as an invalid target</li><li>Evenly spread, more than 2" from other operatives</li></ol><h3>Targets</h3><p>Melee: the one it is more likely to incapacitate, then the one that is ready. Shooting: the one it is more likely to incapacitate, then not obscured, not in cover, closest, ready.</p>`,
    ),
    15,
    16,
    17,
    18,
    19,
    20,
    TT(
      'nj-amb',
      'Special missions',
      'Ambull and Archivist',
      `<h3>The Hidden Enemy (Ambull)</h3><p>Three sides: you, the sentry NPOs (D6+10 points) and the Ambull side. Instead of the initiative each side rolls; the order applies in the Firefight phase. The sentries activate according to the threat principle. The Ambull and two Borewyrms are in reserve and arrive via the <b>intruder deck</b> (cards 9–13): a card is drawn at the end of each TP after the first and after each mission action. After that, the <b>Ambull deck</b> (cards 1–8) controls them. You remove objective markers and escape across your edge.</p><p class="tt-tip">Both decks are handled in the tracker.</p>`,
    ),
    TT(
      'nj-diff',
      'Special missions',
      'Adjusting the difficulty',
      `<ul><li>Start with one point of NPOs more or less and add one point more or less to the pool for each reinforcement</li><li>Swap a particularly strong or weak NPO type for another of the same faction</li><li>Draw two activation cards and take the worse (or better) one for you</li></ul>`,
    ),
    TT(
      'nj-end',
      'End of the game',
      'Victory and campaign',
      `<ul><li><b>01 Erosion of Power:</b> after TP 4. 7–9VP major victory → 04 as Offence, 5–6 minor victory → 02, 3–4 minor defeat → 03, 0–2 major defeat → 04 as Defence.</li><li><b>02 Outmanoeuvre:</b> you can end it from the end of TP 4. Two markers controlled and the third contested: victory → 04 Offence. Only two controlled: minor defeat → 01. No more than one: major defeat → 03.</li><li><b>03 Ambush:</b> ends when all your operatives have escaped or are incapacitated. Three quarters escaped: major victory → 02. Half: minor victory → 01. Fewer: major defeat → 04 Defence.</li><li><b>04 Strongpoint Assault:</b> after TP 5. If a marker is on 3, Offence wins the campaign. Both on 2: minor success for Defence. Otherwise major success for Defence.</li></ul><p class="tt-tip">The tracker calculates the result and prepares the next mission with one tap. Teams and NPOs stay entered.</p>`,
    ),
    TT(
      'nj-go',
      'End of the game',
      "Let's go",
      `<p>In the setup, select <b>Nemesis Dossier: Joint Ops (co-op/solo)</b>, then the mission, kill team, optionally your Nemesis, and the NPOs.</p>`,
      [['Go to setup', 'setup', '']],
    ),
  ],
  nvs: [
    TT(
      'nv0',
      'Basics',
      "What it's about",
      `<p>The <b>Nemesis Dossier</b> (Kill Team: Nemesis Operatives, May 2026) has two ways to play player vs player:</p><ul><li><b>Nemesis Ops:</b> both players field a Nemesis alongside their reduced kill team. Your secretly selected <b>strategies</b> determine which mission you play. As a campaign, whoever wins three games first wins.</li><li><b>Adversary Ops:</b> two normal kill teams, plus a <b>third party</b>: the Ambull with its Borewyrms (Decaying Generatorium) or the Archivist (Negotiation). It attacks both.</li></ul>`,
    ),
    { k: 'flow', s: 'Basics', h: 'Game sequence at a glance', fb: () => flowNvs() },
    TT(
      'nv-need',
      'Basics',
      'What you need',
      `<ul><li>A kill team with datacards each</li><li>Nemesis Ops: a Nemesis model and two blank Nemesis datacards each</li><li>Killzone: Volkus (others with similar terrain work too)</li><li>Adversary Ops: the Ambull and two Borewyrm Infestations or the Archivist, plus the NPO activation cards 1–13 (the tracker draws them)</li><li>D6, tape measure, objective markers, order tokens; infocore markers for Negotiation</li></ul>`,
    ),
    3,
    4,
    5,
    TNEM,
    TBUILD,
    TT(
      'nv-strat',
      'Preparation',
      'Strategies and missions',
      `<p>Before each game, each player places a strategy card face down or takes dice in hand: <b>1 Advance</b>, <b>2 Hold</b> or <b>3 Manoeuvre</b>. Then reveal simultaneously:</p><table class="vp"><tbody><tr><td>same strategy</td><td style="text-align:left">01 Territorial Gains</td></tr><tr><td>Hold + Manoeuvre</td><td style="text-align:left">02 Flanking Strike</td></tr><tr><td>Manoeuvre + Advance</td><td style="text-align:left">03 Counterassault</td></tr><tr><td>Advance + Hold</td><td style="text-align:left">04 Fracture Defences</td></tr></tbody></table><p>The cards and rules then refer to the Advancing, Holding or Manoeuvring player.</p><p><b>Campaign:</b> the player who lost the last game selects and reveals their strategy first. The winner cannot select a strategy that results in the same mission again. Whoever wins three games first wins the campaign.</p>`,
    ),
    TT(
      'nv-team',
      'Preparation',
      'Select kill teams',
      `<p>Each player selects a kill team and builds a Nemesis of the same faction. Alongside the Nemesis you take <b>fewer operatives</b>, for example with a team of 10: 7 with a small, 5 with a medium, 3 with a large Nemesis. Mandatory operatives such as the LEADER can be left out.</p><ol class="flow"><li>Select operatives in secret, reveal simultaneously</li><li>Select up to 4 equipment options in secret, reveal</li><li>Each player gains 2CP</li></ol><p>In Adversary Ops each player plays their normal kill team without a Nemesis.</p>`,
    ),
    TT(
      'nv-setup',
      'Preparation',
      'Setting up the battle and operatives',
      `<ol class="flow"><li>Roll-off: the winner decides who has the initiative. In Fracture Defences the Advancing player has it.</li><li>Assign drop zones as per the mission map, set up the killzone and objective markers. Some missions have their own rules: in Territorial Gains you set up the terrain yourselves, in Fracture Defences the Holding player can rearrange their terrain.</li><li>Alternate setting up equipment piece by piece, initiative first</li><li>Each player sets up their Nemesis, initiative first. Then alternate setting up half of the remaining operatives each (rounding up).</li><li>All wholly within their own drop zone and with a Conceal order. A Nemesis that is too big is set up with its base touching its killzone edge.</li></ol><p>In Flanking Strike, Counterassault and Fracture Defences operatives arrive from <b>reserve</b>; the mission says when and where. In Adversary Ops you set up in thirds.</p>`,
    ),
    TT(
      'nv-init',
      'A Turning Point',
      'Strategy phase',
      `<ul><li><b>Initiative:</b> roll off in every TP, without initiative cards. A tie in TP 1: the player who didn't have the initiative during the battle setup decides. Later: the player who didn't have the initiative in the previous TP. In Fracture Defences the Advancing player can re-roll their roll.</li><li><b>Ready:</b> 1CP each in TP 1, then 1CP with and 2CP without the initiative</li><li><b>Gambits:</b> alternate Strategy Ploys or passing</li></ul>`,
    ),
    TT(
      'nv-nemact',
      'A Turning Point',
      'Activating the Nemesis',
      `<p>Each player <b>must</b> activate their Nemesis twice per TP, but the second time only once all other friendly operatives are expended. No more than <b>5AP</b> and <b>12"</b> of movement per TP in total.</p><p>Because of Towering Size it doesn't get a Conceal order and can be shot even if friendly operatives are within its control range. A Nemesis doesn't perform mission actions such as Secure or Demolish.</p><p class="tt-tip">The tracker locks the second activation until it is allowed and counts AP and movement.</p>`,
    ),
    15,
    16,
    17,
    18,
    19,
    20,
    TT(
      'nv-adv',
      'Special missions',
      'Adversary Ops: Ambull and Archivist',
      `<p>The third party always activates after the second player has activated and before the first player's turn again, via its own card deck.</p><p>Its target is the closest suitable player operative. It is controlled by the <b>opponent</b> of the player that target belongs to; they must make it attack as best they can.</p><h3>Decaying Generatorium</h3><p>The Ambull and Borewyrms arrive via the intruder deck, including after each mission action. Siphon Power scores 1VP (no more than 2 per TP), incapacitating the Ambull 2VP, carried Borewyrm markers 1VP each. An operative with an objective marker within control range cannot re-roll dice.</p><h3>Negotiation</h3><p>The Archivist appears in TP 2. When he would activate, each player bids negotiation points in secret. Whoever bids more controls him for this activation. Points are gained at the end of each TP, per infocore under enemy control. At the end each controlled infocore scores 1VP, incapacitating the Archivist 1VP.</p>`,
    ),
    TT(
      'nv-score',
      'End of the game',
      'Scoring',
      `<ul><li><b>01 Territorial Gains:</b> at the end of each TP from TP 2, 1VP per objective marker your team has secured (Secure action)</li><li><b>02 Flanking Strike:</b> at the end of TP 3 and 4, per flank in the Holding player's territory: 2VP if you control it, 1VP if you only contest it</li><li><b>03 Counterassault:</b> at the end of TP 3 and 4, 2VP per secured marker and 1VP per controlled quarter in enemy territory</li><li><b>04 Fracture Defences:</b> at the end, 2VP for the Holding player per marker in the killzone, 2VP for the Advancing player per removed one (Demolish action)</li></ul><p>Flanks and quarters are controlled by whoever has the higher total APL there; for a Nemesis, Control counts.</p><p>In all four missions there are <b>2VP</b> at the end if the enemy Nemesis is incapacitated, and <b>1VP</b> if it is injured.</p>`,
    ),
    TT(
      'nv-end',
      'End of the game',
      'End of the battle',
      `<p>The battle ends after four TPs; in Fracture Defences the Advancing player can extend it. If a player has no operatives left, the other plays the remaining TPs alone.</p><p>The player with the most VP wins; a tie is a draw.</p><p class="tt-tip">The tracker calculates the Nemesis bonus and keeps track of the campaign.</p>`,
    ),
    TT(
      'nv-go',
      'End of the game',
      "Let's go",
      `<p>In the setup, select <b>Nemesis Dossier: Nemesis & Adversary Ops (PvP)</b>, then the strategies or an Adversary mission, teams and Nemesis.</p>`,
      [['Go to setup', 'setup', '']],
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
  return `<div class="fd" role="img" aria-label="Game sequence ${esc(lab)}"><div class="fd-g fd-pre"><div class="fd-h">Preparation</div>${pre.map(b => box(...b)).join(dn)}</div>${dn}
 <div class="fd-g fd-tp"><div class="fd-h">Turning Point</div><div class="fd-ph fd-st"><div class="fd-phh">Strategy phase</div>${st.map(b => box(...b)).join(dn)}</div>${dn}<div class="fd-ph fd-ff"><div class="fd-phh">Firefight phase</div>${ff.map(b => box(...b)).join(dn)}</div>${dn}${box(...etp)}<div class="fd-loop">${loop}</div></div>${dn}
 <div class="fd-g fd-end"><div class="fd-h">End of the battle</div>${box(...end)}</div></div><p class="hint">Coloured outline: what is different in this mode. Tap to open the matching chapter.</p>`;
}
function flowPve() {
  return (
    `<p>This is how a game of <b>Joint Ops</b> from the Core Book works. Select another way to play above and the graphic adapts.</p>` +
    nFlow(
      'Joint Ops',
      [
        [
          '1',
          'Mission and teams',
          'Mission by D3 or in order · select kill team, split it in co-op · NPO datacards up to the wounds cap',
          'pv-mis',
          1,
        ],
        [
          '2',
          'Setting up the battle and operatives',
          'Killzone according to the mission map · NPOs with Conceal in their drop zone, in cover · your operatives with Conceal · you start with 2CP',
          'pv-setup',
        ],
      ],
      [
        ['A', 'Initiative', 'One D6 for you, one for the NPOs · if the NPOs win, they always take it', 'pv-init', 1],
        ['B', 'Ready', "You gain CP, the NPOs don't · all operatives ready", 'pv-ready'],
        ['C', 'Gambits', 'You use Strategy Ploys · NPOs pass; in Sabotage and Escape they bring reinforcements', 'pv-gambit', 1],
      ],
      [['D', 'Alternate activations', 'NPOs follow their behaviour and the threat principle · NPOs counteract too', 'pv-npoact', 1]],
      ['E', 'End of the TP', 'Is the mission won or lost?', 'pv-end'],
      '↺ continue until the mission is decided',
      [
        '✓',
        'Result',
        'Breach: all NPOs out · Sabotage: all markers sabotaged · Escape: more than half escaped · all your operatives out: lost',
        'pv-end',
      ],
    )
  );
}
function flowNjo() {
  return (
    `<p>This is how a game of <b>Joint Ops</b> from the Nemesis Dossier works. Select another way to play above.</p>` +
    nFlow(
      'Joint Ops with Nemesis',
      [
        ['1', 'Mission', 'Joint Ops 01–04, as a campaign from 01 · or Ambull and Archivist', 'nj-mis'],
        [
          '2',
          'Nemesis and teams',
          'Build a Nemesis (for one or both sides) · kill team with fewer operatives · NPO datacards by points',
          'nj-build',
          1,
        ],
        [
          '3',
          'Setting up the battle and operatives',
          'Killzone and markers according to the map · 4 equipment options and 2CP for you together · first the NPOs, then you, all with Conceal',
          'nj-setup',
        ],
      ],
      [
        ['A', 'Initiative', 'TP 1: you · then roll off, the NPOs always take it', 'nj-strat', 1],
        ['B', 'Ready', 'You gain CP · the activation cards are reshuffled', 'nj-strat'],
        ['C', 'Gambits', 'From TP 2: NPO reinforcements into the pool · you use ploys', 'nj-npo', 1],
      ],
      [
        ['D1', 'You activate', 'One operative · your Nemesis twice, the second time last', 'nj-nemact'],
        ['D2', 'NPOs draw a card', 'Activate an NPO, reinforcements or Nemesis with APL 2 or 3 · no counteract', 'nj-cards', 1],
      ],
      ['E', 'End of the TP', 'Mission objectives: sabotage, markers, escape, positions', 'nj-end'],
      '↺ until the mission ends: after 4 or 5 TPs or by its condition',
      ['✓', 'Result', 'Victory or defeat, major or minor · determines the next campaign mission', 'nj-end'],
    )
  );
}
function flowNvs() {
  return (
    `<p>This is how a game of <b>Nemesis Ops</b> works. Adversary Ops follow the same sequence without a Nemesis, but with a third party.</p>` +
    nFlow(
      'Nemesis Ops',
      [
        ['1', 'Strategies', 'Advance, Hold or Manoeuvre in secret · determines the mission and roles', 'nv-strat', 1],
        ['2', 'Nemesis and teams', 'Each player builds a Nemesis · fewer operatives · 4 equipment options · 2CP each', 'nv-team'],
        [
          '3',
          'Set up',
          'Roll off for the initiative (Fracture Defences: Advancing) · drop zones and markers as per the mission',
          'nv-setup',
        ],
        ['4', 'Set up', 'Alternate equipment · first the Nemesis, then half each', 'nv-setup', 1],
      ],
      [
        ['A', 'Initiative', 'Roll-off in every TP · no initiative cards', 'nv-init'],
        ['B', 'Ready', '+1CP, from TP 2 without the initiative +2CP', 'nv-init'],
        ['C', 'Gambits', 'Alternate Strategy Ploys or passing', 'nv-init'],
      ],
      [
        [
          'D',
          'Alternate activations',
          'Each Nemesis twice, the second time only once all others are expended · Adversary Ops: then the third party',
          'nv-nemact',
          1,
        ],
      ],
      ['E', 'End of the TP', 'VP as per the mission', 'nv-score'],
      '↺ back to the Strategy phase until TP 4 has been played (Fracture Defences: possibly longer)',
      ['✓', 'Result', 'Nemesis bonus: 2VP incapacitated, 1VP injured · most VP wins · campaign: first to 3 wins', 'nv-end'],
    )
  );
}
const TUTXM = {
  pve: {
    'pre-setup': ['Set up the killzone according to the mission map. The NPOs are in their drop zone, you in yours.', 'pv-setup'],
    'pre-select': [
      "Select your kill team and the NPO datacards. The wounds of all NPOs combined cannot exceed the mission's cap.",
      'pv-team',
    ],
    'pre-deploy': ['First the NPOs with Conceal in their drop zone, spread out and in cover, then your operatives.', 'pv-setup'],
    init: ['One D6 for you, one for the NPOs. If the NPOs win, they always take the initiative.', 'pv-init'],
    ready: ["You gain CP, the NPOs don't. All operatives are ready again.", 'pv-ready'],
    gambit: [
      'You use Strategy Ploys, the NPOs pass. In Sabotage and Escape they call reinforcements when half of them are incapacitated.',
      'pv-gambit',
    ],
    fire: [
      'Alternate activations. The tracker shows which NPO is up and what it does according to its behaviour and the threat principle.',
      'pv-npoact',
    ],
    endtp: ['Check whether the mission is won or lost. Otherwise the game continues.', 'pv-end'],
    end: ['The mission is decided.', 'pv-end'],
  },
  njo: {
    'pre-setup': [
      "Set up the killzone and objective markers according to the mission map. The map determines your drop zone and the NPOs'.",
      'nj-setup',
    ],
    'pre-select': ['Select your operatives (fewer with a Nemesis) and the NPO datacards by points.', 'nj-team'],
    'pre-deploy': ["First the NPOs according to the mission's rules, then your operatives, all with Conceal.", 'nj-setup'],
    init: ['In TP 1 you have the initiative, then you roll off against the NPOs.', 'nj-strat'],
    ready: ['You gain CP, the activation cards are reshuffled.', 'nj-strat'],
    gambit: ['From TP 2 the NPOs bring reinforcements into the pool. You use Strategy Ploys.', 'nj-npo'],
    fire: ['You activate an operative, then the NPOs draw a card. It says whether an NPO, the Nemesis or reinforcements come.', 'nj-cards'],
    endtp: ["Check this TP's mission objectives.", 'nj-end'],
    end: ['The result determines the next campaign mission.', 'nj-end'],
  },
  nvs: {
    'pre-setup': ['Mission and roles are set. Now roll off, drop zones and terrain as per the mission.', 'nv-setup'],
    'pre-select': ['Each player builds their Nemesis and selects fewer operatives than usual in secret.', 'nv-team'],
    'pre-deploy': ['First both set up their Nemesis, then alternate setting up half of the remaining operatives each.', 'nv-setup'],
    init: ['Roll off for the initiative, without initiative cards.', 'nv-init'],
    ready: ['New CP, all operatives ready again.', 'nv-init'],
    gambit: ['Alternate using Strategy Ploys or passing.', 'nv-init'],
    fire: [
      'Alternate activations. Each Nemesis activates twice, the second time only once all other friendly operatives are expended.',
      'nv-nemact',
    ],
    endtp: ["Enter this TP's VP as per the mission.", 'nv-score'],
    end: ['The Nemesis bonus and end-of-battle scoring are included.', 'nv-end'],
  },
};
const TUTSEL = [
  [
    'Player vs player',
    [
      ['ao26', 'Approved Ops 2026'],
      ['ao25', 'Approved Ops 2025'],
      ['ao24', 'Approved Ops 2024'],
      ['prelim', 'Preliminary Ops (Core Book)'],
    ],
  ],
  ['Co-op and solo', [['pve', 'Joint Ops (Core Book)']]],
  [
    'Nemesis Dossier',
    [
      ['njo', 'Joint Ops with Nemesis (co-op/solo)'],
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
  b.textContent = el && el.id === 'step' ? '↑ To the sequence' : '↑ Back to top';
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
  return `<div class="plr"><p class="hint" style="margin-top:8px"><b style="color:${col(s)}">${esc(pname(s))}</b> · expand rules</p>${list
    .map(x => {
      const X = plx(s, x.n);
      const on = G && G.used[s][x.id];
      const k = 'pl-' + ctx + '-' + s + '-' + x.id;
      const ch = pch(s, x.n);
      const imm = type === 'F' || (X && X.du === 'Immediately.');
      const lock = X && X.no1 && G && G.tp === 1;
      let b = '';
      if (X) {
        if (X.w) b += `<p class="sm" style="margin:4px 0"><b>When:</b> ${esc(X.w)}</p>`;
        b += `<ul class="rl">${X.e.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
        if (X.ch)
          b += `<p class="sm" style="margin:6px 0 2px"><b>${on ? 'Selected' : 'Selection'}:</b></p><div class="wr">${X.ch.map(([v, d]) => (on ? `<button data-a="pch" data-s="${s}" data-n="${esc(x.n)}" data-v="${esc(v)}" class="${ch === v ? 'on' : ''}" title="${esc(d)}">${esc(v)}</button>${ib('ch|' + s + '|' + x.n + '|' + v, v + ' reveal')}` : `<span class="chip">${esc(v)}: ${esc(d)}</span>${ib('ch|' + s + '|' + x.n + '|' + v, v + ' reveal')}`)).join('')}</div>`;
        if (X.x) b += `<p class="hint">${esc(X.x)}</p>`;
        if (X.dn || X.dnc)
          b += `<p class="sm"><b>When rolling:</b> ${esc(X.dnc ? (X.dnc[ch] ? X.dnc[ch][1] : 'depends on the selection.') : X.dn)}</p>`;
        b +=
          type === 'F'
            ? `<p class="hint">Costs ${+x.c}CP · once per Turning Point</p>`
            : `<p class="hint">Cost ${+x.c}CP · duration: ${esc(X.du || 'until the end of the Turning Point.')}${lock ? ' · Cannot be used in TP 1.' : ''}</p>`;
      } else b += `<p class="sm">${esc(x.d || 'No rule entered.')}</p><p class="hint">No detailed rules are stored for this team.</p>`;
      b += `<p class="hint">${lnk('kill-teams/' + (p.team && p.team !== 'custom' ? p.team : ''), 'Full text on Wahapedia')}</p>`;
      return `<details class="ply" data-k="${k}" ${OPEN.has(k) ? 'open' : ''}><summary><b>${esc(x.n)}</b>${ib('p|' + s + '|' + x.n, x.n + ' reveal')} <span class="mut sm">${+x.c}CP</span>${on ? ` <span class="chip on">${imm ? 'used' : 'active'}${ch ? ': ' + esc(ch) : ''}</span>` : ''}<span class="sm mut ps">${esc(plk(s, x))}</span></summary><div class="plb">${b}</div></details>`;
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
            dn = 'Set the selection in the Ploys tab.';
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
          `<li>${srcB('S')}<b style="color:${col(s)}">${esc(x.n)}${ch ? ' (' + esc(ch) + ')' : ''}</b>${ib('p|' + s + '|' + x.n, x.n + ' reveal')} <span class="mut">${role === 'a' ? 'Attacker' : shoot ? 'Target' : 'Defender'}</span>: ${esc(dn)} ${ap.map(a => `<button class="mini" data-a="d-srule" data-w="${w}" data-k="${a[2]}" data-v="${a[3] || 1}">Set ${esc(WRK[a[2]][1])}${a[3] ? ' ' + a[3] + (a[2] === 'leth' ? '+' : '') : ''}</button>`).join(' ')}</li>`,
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
          `<li>${srcB('F')}<b style="color:${col(s)}">${esc(x.n)}</b>${ib('p|' + s + '|' + x.n, x.n + ' reveal')} <span class="mut">${+x.c}CP · ${role === 'a' ? 'Attacker' : shoot ? 'Target' : 'Defender'}</span>: ${esc(X.dn)} <button class="mini" data-a="ploy" data-s="${s}" data-id="${esc(x.id)}" ${G.cp[s] < +x.c ? 'disabled' : ''}>Use</button>${ap.map(a => ` <button class="mini" data-a="d-srule" data-w="${w}" data-k="${a[2]}" data-v="${a[3] || 1}">Set ${esc(WRK[a[2]][1])}</button>`).join('')}</li>`,
        );
      });
  });
  const fbox = fr.length
    ? `<div class="pbox" style="--c:var(--mut)"><h3>Matching Firefight Ploys</h3><ul class="sm rl">${fr.join('')}</ul><p class="hint">"Use" deducts the CP and ticks off the ploy for this TP.</p></div>`
    : '';
  return (
    (rows.length
      ? `<div class="pbox" style="--c:var(--mut)"><h3>Active Strategy Ploys</h3><ul class="sm rl">${rows.join('')}</ul><p class="hint">Only applies if the condition is met. “Set” enters the weapon rule for the matching weapon.</p></div>`
      : '') + fbox
  );
}
const TUT = [
  {
    s: 'Basics',
    h: "What it's about",
    b: '<p>Kill Team is a skirmish game for two players. Each player commands a small squad, the <b>kill team</b>, whose models are called <b>operatives</b>. It is played on a <b>killzone</b> of 30" × 22" with lots of terrain.</p><p>A game lasts <b>four Turning Points (TP)</b>. Mission objectives and incapacitated enemy operatives score <b>victory points (VP)</b>. The player with more VP at the end wins.</p><p><b>How the tracker helps:</b></p><ul><li>The step card always shows the current step with a checklist. <b>Next</b> takes you to the next one.</li><li>The tool tabs sit next to it on a wide screen and below it on a phone: 3D killzone, operatives with wounds, dice, scoring, ploys and rules.</li><li>At the top you see the TP and phase, below them both players\' VP and CP. <b>Undo</b> reverts any number of steps, <b>Redo</b> repeats up to 15.</li></ul><p class="tt-tip">You can open and close this tutorial at any time with the “Tutorial” button at the top. A game in progress is kept.</p>',
    a: [],
  },
  { s: 'Basics', h: 'Game sequence at a glance', b: '', a: [], f: 'flow' },
  {
    s: 'Basics',
    h: 'What you need',
    b: '<ul><li>Your kill team with the operatives\' datacards</li><li>A killzone: board and terrain features</li><li>At least 10 six-sided dice (D6)</li><li>A tape measure in inches</li><li>Markers and tokens, especially objective markers and order tokens (Engage and Conceal, each with a “ready” and “activated” side)</li><li>A mission pack; in tournaments, Approved Ops</li></ul><p class="tt-tip">The tracker keeps track of CP, VP, wounds and ploy use. You don\'t need any notes.</p>',
    a: [],
  },
  {
    s: 'Basics',
    h: 'Operatives and datacards',
    b: '<p>Each datacard has four basic stats:</p><ul><li><b>APL</b>: action points per activation</li><li><b>Move</b>: how far the operative moves, in inches</li><li><b>Save</b>: target for defence dice, for example 3+</li><li><b>Wounds</b>: hit points</li></ul><p>Each weapon has <b>Atk</b> (number of attack dice), <b>Hit</b> (required roll), <b>Dmg</b> as normal/critical (for example 3/4) and weapon rules such as Lethal or Piercing.</p><p>If its wounds drop below half, the operative is <b>injured</b>: −2" Move, and its weapons\' Hit stat is worsened by 1. At 0 wounds it is incapacitated.</p><p class="tt-tip">Teams with a star (★) in the team selection have stored stats. You can then enter operatives with one click and the Dice tab knows their weapons.</p>',
    a: [['Operatives tab', 'tab', 'ops']],
  },
  {
    s: 'Basics',
    h: 'Measuring, visibility and control range',
    b: '<ul><li>Distances are measured in inches, always from the base.</li><li>An operative is <b>visible</b> if the active operative can see it.</li><li><b>Control range</b>: something is within it if it is visible and within 1". This applies both ways.</li></ul><p>Many rules depend on control range: an operative with an enemy operative within control range cannot shoot, but can fight. Moves can\'t simply end within it. And terrain within control range provides cover.</p><p class="tt-tip">In the 3D killzone you can tap two points with “Measure”. Rings show 1", 2", 3" and 6".</p>',
    a: [['Open 3D killzone', 'tab', 'kz']],
  },
  {
    s: 'Basics',
    h: 'Terrain',
    b: '<p>Terrain features have traits that determine how they work:</p><ul><li><b>Heavy</b>: large obstacles. A target behind them can be <b>obscured</b>.</li><li><b>Light</b>: low cover, for example rubble.</li><li><b>Vantage</b>: elevated surfaces. Shooting from above grants benefits.</li><li><b>Accessible</b>, <b>Insignificant</b>, <b>Exposed</b>, <b>Blocking</b>: special cases for movement and visibility.</li></ul><p>Volkus consists of two strongholds, ruins and rubble. For the maps from Approved Ops 2025 and 2026 and the Nemesis Dossier missions, the tracker shows the layout in 3D. With “Map view” you see it from above like on the map. Tap a piece to see its rules and dimensions.</p>',
    a: [
      ['Open 3D killzone', 'tab', 'kz'],
      ['Rules tab', 'tab', 'rules'],
    ],
  },
  {
    s: 'Preparation',
    h: 'Select a mission',
    b: '<p>In tournaments you play <b>Approved Ops</b>. Each game has three kinds of ops:</p><ul><li><b>Crit Op</b>: shared by both players, usually around objective markers</li><li><b>Tac Op</b>: each player secretly selects one from their team\'s archetypes</li><li><b>Kill Op</b>: VP for incapacitated enemy operatives, scaled by kill grade</li></ul><p>In TP 1, each player secretly selects one of them as their <b>Primary Op</b>. At the end it additionally scores half its VP, rounding up.</p><p class="tt-tip">In the setup you select the mission pack, Crit Op, killzone and map. The map determines the terrain, drop zones and objective markers.</p>',
    a: [['Go to setup', 'setup', '']],
    f: 'mission',
  },
  {
    s: 'Preparation',
    h: 'Select teams',
    b: '<p>Each player selects their kill team and enters their operatives. Which operatives are allowed is shown in the team list on the team\'s page.</p><p>Alternatively you play together against <b>NPOs</b>, AI-controlled opponents with fixed behaviour rules. You change the mode in the setup.</p><p class="tt-tip">The tracker remembers the team selection. In the next game, operatives and ploys are already there.</p>',
    a: [['Go to setup', 'setup', '']],
  },
  {
    s: 'Preparation',
    h: 'Set up the battle',
    b: '<ol class="flow"><li>Set up the terrain according to the selected map</li><li>Determine the Crit Op and place its objective markers</li><li>Roll-off: the winner decides who has the initiative. The player with it selects a drop zone, the other player gets the other one.</li></ol><p>A <b>roll-off</b> means: both roll a D6, the higher roll wins, ties are re-rolled.</p><p>In Approved Ops 2025 and 2026, the player without the initiative gets the <b>Re-roll</b> initiative card. Initiative cards later change the initiative rolls.</p><p>An objective marker wholly within a player\'s territory is that player\'s marker. The marker on the centreline is the centre one.</p>',
    a: [['Open 3D killzone', 'tab', 'kz']],
    f: 'setup',
  },
  {
    s: 'Preparation',
    h: 'Operatives, equipment and Tac Op',
    b: '<ol class="flow"><li>Select operatives in secret, then reveal simultaneously</li><li>Select up to 4 equipment options in secret, each only once</li><li>Select a Tac Op in secret</li></ol><p>Each player starts with <b>2CP</b>. In Approved Ops 2024 a <b>Scouting</b> step with three options follows.</p><p class="tt-tip">The tracker shows Tac Ops hidden. Only “Select / view” reveals them for the respective player.</p>',
    a: [],
    f: 'select',
  },
  {
    s: 'Preparation',
    h: 'Set up',
    b: '<ol class="flow"><li>Alternate placing equipment piece by piece</li><li>Alternate setting up one third of your kill team each (rounding up) wholly within your own drop zone</li><li>All operatives start with a <b>Conceal</b> order</li></ol><p>The player with the initiative goes first each time.</p>',
    a: [],
    f: 'deploy',
  },
  {
    s: 'A Turning Point',
    h: 'Sequence of a Turning Point',
    b: '<p>Each TP has two phases, always in this order:</p><ol class="flow"><li><b>Strategy phase</b>: Initiative, Ready, Gambits</li><li><b>Firefight phase</b>: alternate activating operatives until all are activated</li><li>Then score and start the next TP</li></ol><p>The battle ends after the fourth TP.</p><p class="tt-tip">The bar in the header at the top shows which TP you are in.</p>',
    a: [],
  },
  {
    s: 'A Turning Point',
    h: 'Initiative',
    b: "<p>The player with the initiative activates first and decides the order in which simultaneous rules are resolved.</p><ul><li>In TP 1, the mission pack's sequence determines the initiative.</li><li>From TP 2 there is a roll-off. The winner decides who takes the initiative.</li><li>In a tie, the player who did <b>not</b> have the initiative in the previous TP decides.</li></ul><p>In Approved Ops 2025 and 2026 you roll for the initiative in every TP, including the first, and don't re-roll ties. Then both players can alternate playing initiative cards, starting with whoever is currently losing.</p>",
    a: [],
    f: 'init',
  },
  {
    s: 'A Turning Point',
    h: 'Ready and Command Points',
    b: '<ul><li>Each player gains 1CP. From TP 2, the player <b>without</b> the initiative gains 2CP.</li><li>All operatives are readied: flip the order tokens to the light side.</li></ul><p>You spend CP on <b>ploys</b>:</p><ul><li><b>Strategy Ploys</b> in the Gambit step</li><li><b>Firefight Ploys</b> during the Firefight phase</li><li><b>Command Re-roll</b> (1CP): re-roll one of your attack or defence dice. In the Dice tab, tap a dice to see every rule that lets you re-roll it.</li></ul><p class="tt-tip">The tracker handles the Ready step automatically, including the CP.</p>',
    a: [],
  },
  {
    s: 'A Turning Point',
    h: 'Gambits',
    b: '<p>Starting with the player with the initiative, players alternate using a <b>Strategic Gambit</b> or passing. Most gambits are Strategy Ploys. The step ends when both pass in succession.</p><p>Each gambit can only be used once per TP. The effect of a Strategy Ploy normally lasts until the end of the TP.</p><p class="tt-tip">In the Gambit step and in the Ploys tab you can expand the rules of each Strategy Ploy. Active ploys appear as a hint when rolling dice.</p>',
    a: [['Ploys-Tab', 'tab', 'ploy']],
    f: 'gambit',
  },
  {
    s: 'A Turning Point',
    h: 'Firefight: activating operatives',
    b: '<p>Players alternate activating one ready operative each, starting with the initiative. An activation has three steps:</p><ol class="flow"><li><b>Select order</b>: Engage or Conceal. It applies until the next activation.</li><li><b>Perform actions</b>, spending no more AP in total than its APL. Each action only once per activation.</li><li>The operative is then <b>expended</b>.</li></ol><ul><li><b>Engage</b>: all actions allowed, can counteract.</li><li><b>Conceal</b>: no shooting, no Charge, no counteract. In exchange, the operative is not a valid target while in cover.</li></ul><p class="tt-tip">In the Firefight step you tap the operative you activate. The tracker keeps count of who is still ready.</p>',
    a: [],
  },
  {
    s: 'A Turning Point',
    h: 'Actions',
    b: '<table class="vp tt-act"><thead><tr><th>Action</th><th>AP</th><th>In brief</th></tr></thead><tbody><tr><td>Reposition</td><td>1</td><td>Move up to the Move stat, in straight-line increments, each rounded up to the nearest inch. Not within enemy control range.</td></tr><tr><td>Dash</td><td>1</td><td>Like Reposition, but only 3" and without climbing.</td></tr><tr><td>Fall Back</td><td>2</td><td>Move out of an enemy operative\'s control range.</td></tr><tr><td>Charge</td><td>1</td><td>Move + 2", must finish within an enemy operative\'s control range. Engage only.</td></tr><tr><td>Shoot</td><td>1</td><td>Shoot. Engage only and with no enemy operatives within control range.</td></tr><tr><td>Fight</td><td>1</td><td>Fight an enemy operative within control range.</td></tr><tr><td>Pick Up / Place Marker</td><td>1</td><td>Pick up or place a marker if the mission allows it.</td></tr></tbody></table><p>Some combinations are excluded: an operative that performs a Charge cannot perform Reposition, Dash or Fall Back in the same activation, and vice versa. Fall Back and Reposition also exclude each other. On top of that there are actions from the mission, killzone and team, such as Door Fight on Volkus.</p>',
    a: [['Rules tab', 'tab', 'rules']],
  },
  {
    s: 'A Turning Point',
    h: 'Shooting',
    b: '<ol class="flow"><li><b>Select a weapon</b> and take as many dice as its Atk stat.</li><li><b>Select a valid target</b>: an Engage target must be visible, a Conceal target visible and not in cover. No friendly operative can be within its control range.</li><li><b>Attack dice</b>: each roll equal to or above the Hit stat is a success, each 6 is critical, each 1 fails.</li><li><b>Defence</b>: the defender rolls 3 dice against their Save. If the target is in cover, they retain one of them as a normal success without rolling it (cover save).</li><li><b>Blocking</b>: one normal save blocks one normal success, two normal saves block one critical success, one critical save blocks any.</li><li><b>Damage</b>: each unblocked success inflicts the weapon\'s normal or critical damage.</li></ol><p>A target is <b>in cover</b> if intervening terrain is within its control range, unless the shooter is within 2". It is <b>obscured</b> behind Heavy terrain that is more than 1" from both: the attacker then loses one success and critical successes count only as normal successes.</p><p class="tt-tip">The Dice tab calculates all of this, including cover, obscured, Vantage and weapon rules. Try it with the example.</p>',
    a: [['Example: roll a shot', 'demo', 'shoot']],
  },
  {
    s: 'A Turning Point',
    h: 'Melee',
    b: '<ol class="flow"><li>Select an enemy operative within control range. It retaliates.</li><li>Both select a melee weapon and roll simultaneously. Each assisting operative improves the Hit stat by 1.</li><li>Then they take turns, the attacker first. Each turn uses up one success, to <b>strike</b> or to <b>block</b>.</li><li>The fight ends when an operative is incapacitated or all successes are used up. If one side has none left, the other goes on alone.</li></ol><p><b>Strike</b>: the enemy suffers the damage at once, the normal value for a normal success, the critical value for a critical one.</p><p><b>Block</b>: the enemy loses one success that it has not used yet. A normal success only blocks a normal one, a critical success blocks any.</p><p><b>Example.</b> The attacker (damage 4, critical 5) rolled 1 critical and 1 normal success, the defender (damage 3) 2 normal ones. Both have 10 wounds.</p>' +
      fightList(
        [
          { n: 'Attacker', c: '#e0483e', w: 10, m: 10 },
          { n: 'Defender', c: '#41a9c9', w: 10, m: 10 },
        ],
        [
          { s: 0, k: 'c', d: 5 },
          { s: 1, k: 'bn', t: 'The attacker has nothing left, so the last success of the defender cannot be stopped.' },
          { s: 1, k: 'n', d: 3 },
        ],
      ) +
      '<p>An <b>assisting</b> operative is a friendly operative within the enemy operative\'s control range that doesn\'t have another enemy operative within its own control range.</p><p class="tt-tip">In the Dice tab, melee takes you through the fight in the same way, one success at a time.</p>',
    a: [['Example: roll a fight', 'demo', 'fight']],
  },
  {
    s: 'A Turning Point',
    h: 'Counteract',
    b: '<p>If all your operatives are activated but your opponent still has ready ones, you can <b>counteract</b> instead of activating:</p><ul><li>An activated operative with an <b>Engage</b> order performs a 1AP action for free (not Guard).</li><li>It moves no more than 2" doing so.</li><li>Each operative only once per TP. Counteracting is optional.</li><li>Then it is your opponent\'s turn again.</li></ul><p class="tt-tip">In the Firefight phase, the tracker shows when counteracting is possible and which operatives qualify.</p>',
    a: [],
  },
  {
    s: 'A Turning Point',
    h: 'Damage and incapacitation',
    b: '<ul><li>Damage removes wounds.</li><li>Below half its starting wounds, the operative is <b>injured</b>: −2" Move, Hit worsened by 1.</li><li>At 0 wounds it is <b>incapacitated</b> and removed after the current action.</li><li>Incapacitated enemy operatives count for the Kill Op.</li></ul><p class="tt-tip">Tap −1 or +1 on a datacard in the Firefight step or in the Operatives tab to change its wounds. After a dice result you can apply the damage with one tap.</p>',
    a: [['Operatives tab', 'tab', 'ops']],
  },
  {
    s: 'A Turning Point',
    h: 'End of the Turning Point',
    b: '<p>At the end of each TP you check the scoring. Many ops only score from the end of TP 2. Exactly what counts is shown on the Crit Op and on each Tac Op.</p><ul><li>Score the Crit Op</li><li>Reveal a Tac Op as soon as its condition is met, and score it</li><li>Check the kill grade: each new grade scores 1VP</li></ul><p class="tt-tip">In the “End of TP” step you enter the VP. The Scoring tab shows all ops and the kill grade table.</p>',
    a: [['Scoring', 'tab', 'vp']],
    f: 'endtp',
  },
  {
    s: 'End of the game',
    h: 'The battle ends',
    b: '<p>The battle ends after the fourth TP:</p><ol class="flow"><li>Final scoring of the ops</li><li>Reveal the Primary Op: it scores half its VP again, rounding up</li><li>Kill Op: the player with the higher kill grade scores 1 additional VP</li><li>The player with the most VP wins</li></ol><p class="tt-tip">The tracker calculates the Primary Op bonus itself and shows the final result.</p>',
    a: [],
    f: 'end',
  },
  {
    s: 'End of the game',
    h: "Let's go",
    b: "<p>You now know the whole sequence. In the game, the tracker guides you through all phases step by step.</p><p>Turn on the <b>in-game explanations</b> and each step additionally shows a short beginner's explanation with a link to the matching chapter.</p>",
    a: [['Go to setup', 'setup', '']],
  },
];
const TUTX = {
  'pre-setup': [
    "This is where the battlefield takes shape: terrain according to the map, the Crit Op's objective markers, then the roll-off. The winner determines who has the initiative, and the player who has it selects the drop zone.",
    8,
  ],
  'pre-select': [
    'Now selections are made in secret: which operatives take part, which equipment and which Tac Op. Only then is everything revealed together.',
    9,
  ],
  'pre-scout': ['Scouting only exists in Approved Ops 2024: each player secretly selects a small advantage before the battle.', 9],
  'pre-deploy': [
    "Setting up alternates: first equipment, then one third of the kill team at a time. All operatives start with Conceal and therefore aren't valid targets while in cover.",
    10,
  ],
  init: [
    'The player with the initiative activates first this TP. That is usually an advantage, but the player without the initiative gains more CP in return.',
    12,
  ],
  ready: ['New CP and all operatives ready again. Here you only need to check that the order tokens on the table are flipped.', 13],
  gambit: [
    'Now alternate using Strategy Ploys or passing. Expand a ploy to read what it does. When both pass in succession, the Firefight phase begins.',
    14,
  ],
  fire: [
    'Alternate activating one operative each: select an order, actions up to the APL, done. A player with no ready operatives left can counteract.',
    15,
  ],
  endtp: ["Now it's time to score. Check the Crit Op, Tac Op and kill grade and enter the VP.", 21],
  end: ['The battle is over. The Primary Op scores half its VP again, then the total counts.', 22],
};
function tutS() {
  if (!S.tut) S.tut = { on: false, i: 0, ex: false };
  return S.tut;
}

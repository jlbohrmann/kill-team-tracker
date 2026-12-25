/* rules/changes: Rules that Games Workshop changed lately, with old and new value: mark (yellow dot) at the name of the rule, box in its pop-up, list in the Rules tab */
/* One entry per changed rule, newest first. The texts are our own wording, never copies of the official text.
   k   = keys of its info pop-up, as chgKey() returns them: 'eq|stun', 'fe|<team>|<equipment>', 'p|<team>|<ploy>', 'f|<team>|<faction rule>',
         'a|<team>|<ability>', 'o|<pack>|<op>', 'ctx|<Chapter Tactic>', 'kw|<keyword id>', 'kz|<killzone>|<rule>', 'ua|<unique action>'
   d   = month of the official document that changed it (YYYY-MM), src = that document
   old = before, neu = now. If the old text is not known, leave old out: the box then says so.
   Monthly check: add what changed, delete entries older than six months. */
const CHG = [
  {
    n: 'Stun Grenade',
    k: ['eq|stun'],
    d: '2026-11',
    src: 'Universal Equipment',
    old: 'Stun test: on a 3+ the operative has 1 less APL.',
    neu: 'Still on a 3+, but already on a 2+ if the operative is a valid target for the one that throws the grenade.',
  },
  {
    n: 'Dominate',
    k: ['o|ao25|Dominate'],
    d: '2026-11',
    src: 'Approved Ops update log (card pack 2025)',
    old: 'Two dominate tokens for an enemy operative with a Wounds stat of 12 or more.',
    neu: 'Two dominate tokens for an enemy operative with a Wounds stat of 13 or more.',
  },
  {
    n: 'Broken vent and gaps',
    k: ['kz|Volkus|Broken vent and gaps'],
    d: '2026-11',
    src: 'Core Rules update log',
    neu: 'The broken vent and all gaps in the floors of the upper stronghold levels are Blocking terrain.',
  },
  {
    n: 'Fight',
    k: ['kw|fgt'],
    d: '2026-10',
    src: 'Core Rules update log',
    old: 'The rule did not say that the action ends early when an operative is incapacitated.',
    neu: 'As soon as one operative in the fight is incapacitated, the action ends. Then incapacitated operatives are removed.',
  },
  {
    n: 'Vantage',
    k: ['kw|van'],
    d: '2026-10',
    src: 'Core Rules update log',
    old: 'No special rule for ramparts when an operative on Vantage terrain is targeted from below.',
    neu: "Targeted from below, a rampart above the targeting line is intervening if it is within the target's control range.",
  },
  {
    n: 'Hardy',
    k: ['ctx|Hardy'],
    d: '2026-08',
    src: 'Angels of Death team rules',
    old: 'Defence dice results of 5+ are critical successes. When retaliating, the first attack dice with a Normal Dmg of 3 or more also inflicted 1 less damage.',
    neu: 'Only the first part is left: defence dice results of 5+ are critical successes when it is being shot at.',
  },
  {
    n: 'Toxic',
    k: ['kw|tox'],
    d: '2026-08',
    src: 'Plague Marines team rules',
    old: 'Both Dmg stats +1 against an enemy operative that has one of your Poison tokens.',
    neu: 'Both Dmg stats +1 only if the enemy operative already had the token at the start of the action.',
  },
  {
    n: 'Obsessive Bloodlust',
    k: ['a|goremonger|Obsessive Bloodlust'],
    d: '2026-08',
    src: 'Goremongers team rules',
    old: 'Once during each activation of this operative, after its own Fight action.',
    neu: 'Once per Turning Point for the whole team, but no longer only during its own activation.',
  },
  {
    n: 'Drag',
    k: ['kw|drag'],
    d: '2026-08',
    src: 'Goremongers team rules',
    old: 'The ranged fleshskewer had a second rule, Prey, that allowed you to discard unblocked successes. It had no Piercing Crits.',
    neu: 'Discarding unblocked successes is now part of Drag, Prey is gone. The ranged fleshskewer has Piercing Crits 1.',
  },
  {
    n: 'Gore-Fuel',
    k: ['a|goremonger|Gore-Fuel', 'ua|gfu'],
    d: '2026-08',
    src: 'Goremongers team rules',
    old: 'This action did not exist.',
    neu: 'New unique action of the Impaler (1AP): it empties its Gore Tank by one step, and its fleshskewer has Severe until it is used.',
  },
  {
    n: 'Wrist Chains',
    k: ['fe|goremonger|Wrist Chains'],
    d: '2026-08',
    src: 'Goremongers team rules',
    old: 'It was not stated whether the melee weapons keep rules from Enhanced Violence.',
    neu: 'Melee weapons used at range keep Balanced or Relentless from Enhanced Violence.',
  },
  {
    n: 'Sweep & Clear',
    k: ['o|ao25|Sweep & Clear'],
    d: '2026-08',
    src: 'Approved Ops update log (card pack 2025)',
    old: 'VP for any cleared marker except your own. Sweeping placed one of your Swept tokens on the marker.',
    neu: "VP for the centre marker or your opponent's marker. The marker itself is swept, until the next Ready step.",
  },
];
/* one key per rule: the pop-ups of a ploy or an ability have several */
function chgKey(k) {
  const r = String(k).split('|'),
    rest = i => r.slice(i).join('|');
  if (r[0] === 'p') return 'p|' + ((S.cfg.p[+r[1]] || {}).team || '') + '|' + rest(2);
  if (r[0] === 'tp') return 'p|' + rest(1);
  if (r[0] === 'tf' || r[0] === 'ta') {
    const t = TD[r[1]],
      x = t && (r[0] === 'tf' ? t.fac[+r[2]] : ((t.ops[+r[2]] || {}).ab || [])[+r[3]]);
    return x ? (r[0] === 'tf' ? 'f|' : 'a|') + r[1] + '|' + glBare(x[0]) : '';
  }
  if (r[0] === 'ch' && CTX[rest(3)]) return 'ctx|' + rest(3);
  if (r[0] === 'kz') {
    const z = Object.values(KZ).find(x => x.n === r[1]);
    return z && z.rules[+r[2]] ? 'kz|' + r[1] + '|' + z.rules[+r[2]][0] : '';
  }
  return String(k);
}
let CHGK = null;
function chgOf(k) {
  if (!CHGK) CHGK = new Map(CHG.flatMap(c => c.k.map(x => [x, c])));
  return CHGK.get(chgKey(k)) || null;
}
const chgDate = c => ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][+c.d.slice(5) - 1] + ' ' + c.d.slice(0, 4);
const chgLines = c => `<p><b>Before:</b> ${c.old ? esc(c.old) : 'not stated in the official update log.'}</p><p><b>Now:</b> ${esc(c.neu)}</p>`;
/* in the pop-up of the rule */
function chgBox(k) {
  const c = chgOf(k);
  return c ? `<div class="chgb"><p class="chgh"><i class="chgd"></i>Changed ${chgDate(c)}</p>${chgLines(c)}<p class="hint">Source: ${esc(c.src)}</p></div>` : '';
}
/* list in the Rules tab */
function chgHtml() {
  if (!CHG.length) return '';
  return `<h3>Changed rules (${CHG.length})</h3><p class="hint"><i class="chgd"></i>A yellow dot at the name of a rule means: changed since ${chgDate(CHG.reduce((a, c) => (c.d < a.d ? c : a)))}. Tap the name for old and new.</p><ul class="chgl">${CHG.map(
    c => `<li><b>${esc(c.n)}</b> <span class="sm mut">${chgDate(c)} · ${esc(c.src)}</span>${chgLines(c)}</li>`,
  ).join('')}</ul>`;
}

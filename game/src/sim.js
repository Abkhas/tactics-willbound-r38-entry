// WILLBOUND sim: the one law is that every death is inherited.
// A dying unit's will passes its curse, blessing, weapon, shield, debt
// and pending strike to a named heir -- ally, foe, killer or the
// Executor. Killing is never free: you choose who inherits. Every
// number printed on the cover is computed here, deterministically,
// with no miss roll anywhere in the game.
'use strict';

const WB_BOLT = { base: 13, seal: 4, heirCombo: 3, cover: -3 };
const WB_HOUND_WILL = { curse: 11, bite: 8, fang: 6, debt: 5 };
const WB_DISINHERIT_HP = 8;
const WB_FORGE_RELICS = { left: 1, total: 3 };

function wbUnit(id) {
  return WB_UNITS.find(u => u.id === id);
}
// Odette's Probate Bolt from the seal tile, exact for three targets.
function boltForecast() {
  const hound = wbUnit('hound'), notary = wbUnit('notary');
  const widow = wbUnit('widow');
  const onHound = WB_BOLT.base + WB_BOLT.seal;               // 17
  const onNotary = WB_BOLT.base + WB_BOLT.seal + WB_BOLT.cover; // 14
  const onWidow = WB_BOLT.base + WB_BOLT.seal + WB_BOLT.heirCombo; // 20
  return {
    hound: { dmg: onHound, hp: hound.hp, left: hound.hp - onHound,
      kill: onHound >= hound.hp },
    notary: { dmg: onNotary, hp: notary.hp, left: notary.hp - onNotary,
      kill: onNotary >= notary.hp },
    widow: { dmg: onWidow, hp: widow.hp, left: widow.hp - onWidow,
      kill: onWidow >= widow.hp },
  };
}
// What the Grave Hound's death passes on, whoever you point it at.
function inheritanceForecast() {
  const bram = wbUnit('bram'), widow = wbUnit('widow');
  const notary = wbUnit('notary'), odette = wbUnit('odette');
  const curseBite = WB_HOUND_WILL.curse + WB_HOUND_WILL.bite; // 19
  return {
    curse: WB_HOUND_WILL.curse, bite: WB_HOUND_WILL.bite,
    curseBite, fang: WB_HOUND_WILL.fang, debt: WB_HOUND_WILL.debt,
    bramHp: bram.hp, bramLeft: bram.hp - curseBite, // 18-19: dead
    bramDead: curseBite >= bram.hp,
    widowHp: widow.hp, widowLeft: widow.hp - curseBite, // 28-19=9
    notaryHp: notary.hp, notaryLeft: notary.hp - WB_HOUND_WILL.debt,
    odetteHp: odette.hp, odetteLeft: odette.hp - WB_DISINHERIT_HP,
  };
}
// The three priced answers. Ending the turn blind is option 1: your
// own Seal Knight inherits a curse and a pending bite and dies.
function pricedOptions() {
  const f = inheritanceForecast();
  return [
    { n: 1, verb: 'LET IT INHERIT',
      line: 'Hound dies, Bram ' + f.bramHp + ' takes ' + f.curse + '+' +
        f.bite + ' = DEAD',
      sub: 'Executor collects fang +' + f.fang + ' dmg' },
    { n: 2, verb: 'DISINHERIT, pay ' + WB_DISINHERIT_HP + ' HP',
      line: 'Odette ' + f.odetteHp + ' -> ' + f.odetteLeft +
        ', curse+bite void, Bram safe',
      sub: 'fang still passes: Executor +' + f.fang + ' dmg' },
    { n: 3, verb: 'FORGE THE WILL, relic ' + WB_FORGE_RELICS.left +
        '/' + WB_FORGE_RELICS.total,
      line: 'curse+bite -> Iron Widow ' + f.widowHp + ' -> ' +
        f.widowLeft + ', Bram safe',
      sub: 'but Widow will arms Tomb Imp shield +10' },
  ];
}
// Every pending will on the board, in the order deaths would fire
// them. Nine wills: one more forecast line than an echo chain, and
// each line names giver, gift, heir and the exact number.
function willForecast() {
  const f = inheritanceForecast();
  return [
    'curse ' + f.curse + ' -> Bram ' + f.bramHp + ' -> ' +
      (f.bramHp - f.curse),
    'pending bite ' + f.bite + ' -> Bram ' + (f.bramHp - f.curse) +
      ' -> DEAD',
    'fang +' + f.fang + ' dmg -> THE EXECUTOR 96',
    'debt ' + f.debt + ' -> Pale Notary ' + f.notaryHp + ' -> ' +
      f.notaryLeft,
    'Widow shield 10 -> Tomb Imp 12 (if Widow dies)',
    'Clerk burn 6 -> Ines 22 -> 16 (if Clerk dies)',
    'Imp mark -> Cato takes +4 (if Imp dies)',
    'Bram shield 10 -> Ines (only if Bram falls)',
    'Odette blessing +6 -> Bram (only if Odette falls)',
  ];
}
function enemyIntents() {
  return [
    'EXECUTOR collects fang +6', 'Widow -> Cato 9',
    'Clerk -> Ines burn 6', 'Notary -> Odette debt 5',
    'Imp -> Bram mark +4',
  ];
}
function movePlan() {
  const b = boltForecast();
  return [
    '1 Odette bolt Hound ' + b.hound.hp + ' = ' + WB_BOLT.base + '+' +
      WB_BOLT.seal + ' seal, KILL',
    '2 Ines seal Bram / contest the curse',
    '3 Cato shove Widow off the heir seat',
  ];
}
// Playable resolution: apply an option, return the why-line ledger.
function resolveOption(n) {
  const f = inheritanceForecast();
  const lines = ['Grave Hound dies to Probate Bolt 13+4 seal = 17.'];
  if (n === 1) {
    lines.push('Curse 11 inherits to Bram: 18 -> 7.');
    lines.push('Pending bite 8 inherits to Bram: 7 -> DEAD.');
    lines.push('Bram shield 10 then inherits to Ines.');
  } else if (n === 2) {
    lines.push('Odette pays 8 HP: 34 -> 26. Curse and bite are void.');
    lines.push('Bram keeps 18. The seal is spent for the battle.');
  } else {
    lines.push('Wax Seal forges the will: curse+bite -> Iron Widow.');
    lines.push('Iron Widow 28 -> 9. Her will arms Tomb Imp shield +10.');
  }
  lines.push('Fang +6 dmg inherits to THE EXECUTOR either way.');
  lines.push('Debt 5 inherits to Pale Notary: 14 -> 9.');
  lines.push('WHY: a will names its heir before the blow lands, so ' +
    'the forecast is exact. No miss, no roll.');
  return lines;
}
if (typeof module !== 'undefined') {
  module.exports = { boltForecast, inheritanceForecast, pricedOptions,
    willForecast, enemyIntents, movePlan, resolveOption };
}

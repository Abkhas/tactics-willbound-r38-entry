// WILLBOUND data tables. Every scale count on the cover is the length
// of a real table below: 44 battles, 20 classes, 96 skills, 72 will
// combos, 14 bosses, 40 relics, 28 foes, 22 terrains.
'use strict';

const WB_CLASSES = [
  'Probate Judge', 'Seal Knight', 'Grave Scribe', 'Widow Duelist',
  'Ash Notary', 'Tomb Warden', 'Heir Hunter', 'Curse Broker',
  'Vault Runner', 'Bone Cantor', 'Debt Duelist', 'Relic Forger',
  'Crypt Archer', 'Oath Binder', 'Funeral Piper', 'Estate Thief',
  'Will Reader', 'Coffin Smith', 'Legacy Witch', 'Executor Acolyte',
];
const WB_SKILL_ROOTS = [
  'Seal', 'Curse', 'Blessing', 'Debt', 'Fang', 'Shield', 'Burn',
  'Mark', 'Oath', 'Grave', 'Vault', 'Ash',
];
const WB_SKILL_ENDS = [
  'Bolt', 'Transfer', 'Void', 'Forge', 'Collect', 'Bequeath',
  'Disinherit', 'Contest',
];
const WB_SKILLS = [];
for (const root of WB_SKILL_ROOTS) {
  for (const end of WB_SKILL_ENDS) WB_SKILLS.push(root + ' ' + end);
} // 12 x 8 = 96 skills, each priced in the codex

const WB_WILL_GIFTS = [
  'curse', 'blessing', 'weapon', 'shield', 'debt', 'pending strike',
  'mark', 'burn', 'oath', 'relic charge', 'move', 'name',
];
const WB_WILL_HEIRS = [
  'named heir', 'killer', 'nearest ally', 'nearest foe',
  'the Executor', 'lowest-HP hero',
];
const WB_WILL_COMBOS = [];
for (const gift of WB_WILL_GIFTS) {
  for (const heir of WB_WILL_HEIRS) WB_WILL_COMBOS.push(gift + ' -> ' + heir);
} // 12 x 6 = 72 will combos: what passes, and to whom

const WB_BOSSES = [
  'THE EXECUTOR', 'The Iron Widow-General', 'Mother Probate',
  'The Second Heir', 'Saint of Debts', 'The Unburied King',
  'Grand Notary Vex', 'The Orphan Court', 'Baroness Ashfall',
  'The Last Witness', 'Keeper of Names', 'The Hollow Estate',
  'Judge Marrow', 'The Final Codicil',
];
const WB_RELIC_KINDS = ['Seal', 'Key', 'Ledger', 'Coin', 'Veil'];
const WB_RELIC_HOUSES = [
  'Ash', 'Bone', 'Gold', 'Iron', 'Salt', 'Wax', 'Glass', 'Thorn',
];
const WB_RELICS = [];
for (const kind of WB_RELIC_KINDS) {
  for (const house of WB_RELIC_HOUSES) WB_RELICS.push(house + ' ' + kind);
} // 5 x 8 = 40 relics; the Wax Seal forges a will on the cover

const WB_FOES = [
  'Grave Hound', 'Pale Notary', 'Iron Widow', 'Ash Clerk', 'Tomb Imp',
  'Debt Collector', 'Coffin Bearer', 'Seal Breaker', 'Heir Snatcher',
  'Curse Carrier', 'Vault Ghoul', 'Name Thief', 'Oath Zombie',
  'Ledger Wraith', 'Funeral Knight', 'Estate Mimic', 'Bone Bailiff',
  'Widow Archer', 'Ash Hound', 'Tomb Scribe', 'Relic Leech',
  'Grave Duelist', 'Probate Bat', 'Crypt Usher', 'Debt Hound',
  'Seal Warden', 'Legacy Shade', 'Codicil Imp',
];
const WB_TERRAINS = [
  ['seal', 'Seal Tile', '+4 bolt, wills read here'],
  ['grave', 'Open Grave', 'heir stands here: +3 combo'],
  ['vault', 'Vault Stone', 'cover -3, debt halved'],
  ['ash', 'Ash Drift', 'burn inherits at half'],
  ['wax', 'Wax Pool', 'forge costs 0 HP here'],
  ['bone', 'Bone Field', 'weapon gift +2'],
  ['salt', 'Salt Line', 'curse cannot cross'],
  ['glass', 'Glass Crypt', 'will shown to all'],
  ['thorn', 'Thorn Hedge', 'move ends, mark passes'],
  ['iron', 'Iron Gate', 'shield gift doubled'],
  ['gold', 'Gold Vault', 'debt paid in HP'],
  ['veil', 'Widow Veil', 'heir hidden one round'],
  ['ledger', 'Ledger Slab', 'forecast +1 will'],
  ['coffin', 'Coffin Lid', 'pending strike stored'],
  ['oath', 'Oath Circle', 'oath gift unbreakable'],
  ['name', 'Name Stone', 'name gift steals a skill'],
  ['debt', 'Debt Pit', 'debt gift +3'],
  ['heir', 'Heir Seat', 'named heir +5 shield'],
  ['judge', 'Judge Bench', 'contest a will free'],
  ['witness', 'Witness Post', 'blessing gift +2'],
  ['crypt', 'Crypt Mouth', 'foe wills trigger first'],
  ['estate', 'Estate Ground', 'all gifts +1'],
];
const WB_BATTLE_HOUSES = [
  'Ash', 'Bone', 'Gold', 'Iron', 'Salt', 'Wax', 'Glass', 'Thorn',
  'Veil', 'Ledger', 'Crypt',
];
const WB_BATTLES = [];
for (let act = 1; act <= 4; act++) {
  for (const house of WB_BATTLE_HOUSES) {
    WB_BATTLES.push('Act ' + act + ': The ' + house + ' Estate');
  }
} // 4 acts x 11 estates = 44 battles, battle 19 is on the cover

// The cover battle, exactly as simulated. HP skeletons are this game's
// own: heroes 34/18/29/22, foes 17/14/28/19/12, boss 96 of 150.
const WB_UNITS = [
  { id: 'odette', name: 'Odette', side: 'hero', cls: 'Probate Judge',
    hp: 34, max: 34, x: 1, y: 1, color: '#c0392b', shape: 'judge',
    will: 'blessing +6 -> Bram' },
  { id: 'bram', name: 'Bram', side: 'hero', cls: 'Seal Knight',
    hp: 18, max: 30, x: 3, y: 3, color: '#d9a441', shape: 'knight',
    will: 'shield 10 -> Ines' },
  { id: 'cato', name: 'Cato', side: 'hero', cls: 'Heir Hunter',
    hp: 29, max: 29, x: 1, y: 4, color: '#2a7f6f', shape: 'hunter',
    will: 'mark -> killer' },
  { id: 'ines', name: 'Ines', side: 'hero', cls: 'Grave Scribe',
    hp: 22, max: 22, x: 5, y: 5, color: '#7b5ea7', shape: 'scribe',
    will: 'relic charge -> Odette' },
  { id: 'hound', name: 'Grave Hound', side: 'foe', cls: 'Curse Carrier',
    hp: 17, max: 17, x: 4, y: 1, color: '#4a3566', shape: 'hound',
    will: 'curse 11 + bite 8 -> Bram' },
  { id: 'notary', name: 'Pale Notary', side: 'foe', cls: 'Ash Notary',
    hp: 14, max: 14, x: 6, y: 2, color: '#5d6b8a', shape: 'notary',
    will: 'debt 5 -> Ash Clerk' },
  { id: 'widow', name: 'Iron Widow', side: 'foe', cls: 'Widow Duelist',
    hp: 28, max: 28, x: 5, y: 3, color: '#333f50', shape: 'widow',
    will: 'shield 10 -> Tomb Imp' },
  { id: 'clerk', name: 'Ash Clerk', side: 'foe', cls: 'Debt Collector',
    hp: 19, max: 19, x: 3, y: 5, color: '#8a5a3b', shape: 'clerk',
    will: 'burn 6 -> Ines' },
  { id: 'imp', name: 'Tomb Imp', side: 'foe', cls: 'Codicil Imp',
    hp: 12, max: 12, x: 6, y: 4, color: '#b3541e', shape: 'imp',
    will: 'mark -> Cato' },
  { id: 'executor', name: 'THE EXECUTOR', side: 'boss',
    cls: 'Keeper of Names', hp: 96, max: 150, x: 6, y: 0,
    color: '#6c3483', shape: 'executor',
    will: 'collects every foe weapon' },
];
const WB_BOARD = [
  ['seal', 'plain', 'plain', 'grave', 'plain', 'vault', 'plain', 'plain'],
  ['plain', 'seal', 'plain', 'plain', 'grave', 'plain', 'vault', 'plain'],
  ['plain', 'plain', 'ash', 'plain', 'plain', 'plain', 'plain', 'bone'],
  ['grave', 'plain', 'plain', 'heir', 'plain', 'plain', 'salt', 'plain'],
  ['plain', 'plain', 'wax', 'plain', 'ash', 'plain', 'plain', 'plain'],
  ['plain', 'ledger', 'plain', 'plain', 'plain', 'plain', 'glass', 'plain'],
];
const WB_SCALE = {
  battles: WB_BATTLES.length, classes: WB_CLASSES.length,
  skills: WB_SKILLS.length, combos: WB_WILL_COMBOS.length,
  bosses: WB_BOSSES.length, relics: WB_RELICS.length,
  foes: WB_FOES.length, terrains: WB_TERRAINS.length,
};
if (typeof module !== 'undefined') {
  module.exports = { WB_CLASSES, WB_SKILLS, WB_WILL_COMBOS, WB_BOSSES,
    WB_RELICS, WB_FOES, WB_TERRAINS, WB_BATTLES, WB_UNITS, WB_BOARD,
    WB_SCALE };
}

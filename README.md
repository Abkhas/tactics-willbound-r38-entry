# WILLBOUND: every death is inherited — kill the Grave Hound 17 and its curse 11 + pending bite 8 pass to Bram 18, who dies, unless you pay 8 HP to disinherit him or forge the will so curse and bite land on the Iron Widow 28 -> 9 while her shield 10 arms the Tomb Imp; 44 battles, 20 classes, 96 skills, 72 will combos, 14 bosses, 40 relics, 28 foes, 22 terrains

[![make.fun bounty](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-willbound-r38-entry/rank.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/Abkhas/tactics-willbound-r38-entry/reward.svg)](https://make.fun/competitions/best-turn-based-tactics-game-20261214-1600)

One law: **every death is inherited**. A dying unit's curse, blessing,
weapon, shield, debt and pending strike pass to the heir its will
names — ally, foe, killer, or THE EXECUTOR, who collects every foe
weapon. Killing is never free; you choose who inherits, and the
nine-will inheritance forecast prints giver, gift, heir and exact
number before you confirm. There is no miss roll anywhere.

On the cover (battle 19/44, round 5): Odette's Probate Bolt 13 from
the seal tile kills the Grave Hound 17 = 13+4, kills the Pale Notary
14 = 13+4-3 cover, or leaves the Iron Widow at 8 = 28-(13+4+3 heir
combo). But the Hound's will passes **curse 11 + pending bite 8 to
Bram 18, who dies** — and its fang +6 damage passes to THE EXECUTOR
96/150 either way, its debt 5 to the Notary 14 -> 9. Three priced
answers, all computed live in `game/src/sim.js`:

- **1 LET IT INHERIT** — Hound dies, Bram 18 takes 11+8 = DEAD,
  Executor collects fang +6. Ending the turn blind is this option:
  negative-EV by design.
- **2 DISINHERIT, pay 8 HP** — Odette 34 -> 26, curse and bite are
  void, Bram keeps 18; the fang still passes.
- **3 FORGE THE WILL, relic 1/3** — curse and bite are redirected to
  the Iron Widow 28 -> 9 and Bram is safe, but the Widow's own will
  then arms the Tomb Imp with shield +10 when she falls.

Depth is the interlock, not one trick: 72 will combos (12 gifts x
6 heirs), 22 terrains that price the inheritance (seal +4, heir seat
+3 combo, vault cover -3 and debt halved, salt lines curses cannot
cross, wax pools where forging is free), enemy intents printed exact,
a move-level plan, and 14 bosses who each break the law a different
way — the Second Heir inherits twice, Mother Probate contests your
forge, Saint of Debts makes debt gifts heal foes.

44 battles, 20 classes, 96 skills, 72 will combos, 14 bosses,
40 relics, 28 foes, 22 terrains — every count is a real table in
`game/src/data.js`, and every cover number comes from
`boltForecast()` / `inheritanceForecast()` / `pricedOptions()` /
`willForecast()` in `game/src/sim.js`, node-verified exact.
Play: click a unit to read its will, **1/2/3** take the priced
option, **E** ends the turn, **U** undo, **C** codex, **M** campaign
ledger, **Esc** battle. Static files under `game/`, no network
request, keyboard and mouse.

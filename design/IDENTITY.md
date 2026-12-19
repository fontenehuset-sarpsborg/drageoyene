# Dragon Identity 2.0

Choose a lead for a matchup in Dragon Book. Filter by role, open a portrait to see the base values and growth, then check Abilities during battle to compare your lead and the current target.

A concrete opening at Wind Pass illustrates the trade. Galespark gets a first-hit bonus against a healthy target. Mossback reduces direct damage even when entering on a switch. Reedwing can then cast to restore the most injured ally. Spring Tide triggers as part of the spell and uses no extra focus.

## Native roster

| Species | Element | Role | HP / ATK at Lv. 1 | Gain per level | Automatic effect |
| --- | --- | --- | ---: | ---: | --- |
| Embertail | Fire | Bruiser | 116 / 24 | +6 / +1 | **Last Ember** · Deal 22% more damage at half health or less. |
| Reedwing | Water | Healer | 104 / 23 | +5 / +1 | **Spring Tide** · Spells restore 14 HP to the most injured teammate. |
| Mossback | Nature | Tank | 168 / 17 | +9 / +1 | **Stone Shell** · Take 18% less damage from direct hits. |
| Galespark | Storm | Assassin | 72 / 43 | +3 / +2 | **Live Wire** · Deal 12% more damage to a full-health foe. |
| Copperhide | Fire | Tank | 161 / 20 | +8 / +1 | **Copper Guard** · Take 40% less damage while at full health. |
| Pearlfin | Water | Mage | 96 / 31 | +4 / +2 | **Moon Lens** · Spells deal 20% more damage. |
| Barkhorn | Nature | Bruiser | 146 / 26 | +7 / +1 | **Antler Rush** · Deal 18% more damage to a foe with higher current HP. |
| Northsail | Storm | Mage | 103 / 32 | +5 / +2 | **Polar Lights** · Spells deal 26% more damage above half health. |
| Starflare | Fire | Mage | 113 / 34 | +4 / +2 | **Solar Crown** · Deal 18% more damage on strong elemental hits. |
| Sunroot | Nature | Healer | 132 / 22 | +6 / +1 | **Bloom Chorus** · Spells restore 8 HP to each living teammate. |
| Skytide | Storm | Controller | 128 / 24 | +6 / +1 | **Cloud Veil** · Cut strong elemental hits against you by 35%. |
| Jadestream | Water | Bruiser | 149 / 28 | +7 / +1 | **River Rush** · Deal 16% more damage while above half health. |
| Mistpuff | Water | Controller | 127 / 19 | +6 / +1 | **Bubble Screen** · Cut incoming hits by 28% while above half health. |
| Sprigstep | Nature | Assassin | 83 / 34 | +4 / +2 | **Briar Ambush** · Deal 25% more damage to injured foes above half health. |
| Flintjaw | Fire | Bruiser | 142 / 27 | +7 / +1 | **Fault Line** · Deal 18% more damage to foes with higher max HP. |
| Ribbonbolt | Storm | Assassin | 79 / 38 | +3 / +2 | **Slipstream** · Deal 15% more damage while at full health. |
| Coralbell | Water | Healer | 116 / 25 | +5 / +1 | **Rescue Chime** · On hit, restore 20 HP to the most injured teammate at half health or less. |
| Acornshield | Nature | Tank | 177 / 19 | +9 / +1 | **Curl Up** · Take 32% less damage at half health or less. |
| Candlewick | Fire | Mage | 91 / 30 | +4 / +2 | **Long Wick** · Spells deal 30% more damage in neutral matchups. |
| Squallfin | Storm | Controller | 135 / 25 | +7 / +1 | **Wind Shear** · Cut incoming spells by 35%. |
| Glacierune | Water | Tank | 186 / 20 | +9 / +1 | **Ice Bastion** · Take 27% less damage from foes with lower max HP. |
| Orchidveil | Nature | Healer | 119 / 26 | +6 / +1 | **Dew Mist** · Every hit restores 7 HP to the most injured teammate. |
| Cometmane | Fire | Assassin | 88 / 40 | +3 / +2 | **Meteor Chase** · Deal 30% more damage to foes at half health or less. |
| Eclipsewing | Storm | Controller | 137 / 28 | +6 / +1 | **Moonshadow** · Cut incoming hits by 45% on power turns. |

## Rules

- The level-one profile plus one growth increment for each level gained yields native stats. Personal genes, mastery and Academy training apply separately. Building bonuses apply in combat. Wild descendants use their base species as the key. The same IDs and levels continue to work on existing saves.
- In the campaign and hidden trials each foe uses the encounter budget weighted by its species health and attack. A guardian receives its extra bonus on top. Moving a regular foe to a different slot cannot change its stats.
- Direct damage checks the offensive and defensive passive at impact, before rounding. Tag partners use their own condition. Flat combo damage and damage over time stay separate. Spells include techniques, signatures and ultimates. Powerful counters and guardian casts count as rival spells.
- Healing excludes the caster, fallen teammates and full-health teammates. The most injured teammate is the one missing the most HP. Team order breaks ties. A heal never exceeds missing HP. The forecast resolves on a copy of the whole turn.
- Daily keeps its ranked team and replay values. Duels keep their shared server rules. Academy lessons keep fixed training stats. These modes skip native passives. No purchase, reroll, new timer or save migration is required.

The runtime source is [BALANCE.identity](../docs/identity.mjs). Keep this table and [the art guide](ART-DIRECTION.md) current when changing that data.

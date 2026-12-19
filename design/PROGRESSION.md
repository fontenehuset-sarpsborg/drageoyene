# Dragon Progression 3.0

## Feeding and evolution

Open **Dragons** and choose **Feed**. The row of four meals tracks the current level. The longer track shows the dragon’s lifetime progress, including partial meals. **Feed** buys one meal. **Level up** spends only the food needed to finish this level. Both actions are instant.

| Level | Form | Milestone |
| --- | --- | --- |
| 1–4 | Hatchling | First skill point at 2 |
| 5–11 | Young | First evolution at 5 and a second point at 7 |
| 12–14 | Adult | Second evolution and the first possible specialization at 12 |
| 15–19 | Adult | Fourth point at 15 |
| 20 | Adult | Fifth point and the Dragon Elder crest |

Every level adds the species’ [own HP and ATK gains](IDENTITY.md). The price per meal, from levels 1 through 19, is 4, 6, 8, 10, 12, 14, 16, 18, 21, 24, 27, 30, 34, 38, 42, 46, 50, 54 and 60 food. One dragon needs 2,056 food in total. A max-level dragon keeps its preview, skills and genes.

### Playing without farm timers

The expedition briefing shows its suggested level and food payout. Any unlocked fight is playable immediately. Winning pays food, including an extra amount on the first clear. Later fights give more food even on replays. This lets players bring a new hatchling into an experienced team.

With just the initial 16 food and the first three victories, one dragon can reach level 4. In the automated playthroughs, spreading those meals across the starting team yielded levels 3, 3 and 2. Balanced teams reached 9, 9 and 9 at the end of Story and 20, 19 and 19 after Master. These examples use building upgrades and skill points. Farms, quests, trials and collection rewards can change the pace.

## Master chart

Clear all 12 Story nodes to open **Master** from the island or map. Each Master win unlocks the next node. A win earns a star, meeting the turn target earns another and completing the listed tactic earns the third. A victory over the target still counts. Beat both goals in the same win to earn three stars. Each node keeps the highest star count and score independently.

The regular reward is 60 coins plus food. The first victory adds 120 coins and a food bonus. Each newly earned star adds 30 coins. An active Windmill adds 8 coins. Story stars, weekly tactics, trials and Daily scores remain separate.

| Master expedition | Suggested level | Turn goal | Tactic | First food | Replay food |
| --- | ---: | ---: | --- | ---: | ---: |
| Glasswater | 10 | 22 | Use Tag Strike twice | 216 | 60 |
| Thunder Bay | 10 | 23 | Land a Perfect Guard | 248 | 66 |
| Ashen Keep | 11 | 25 | Cast two signatures | 280 | 72 |
| Tidal Crown | 12 | 24 | Interrupt the guardian | 314 | 80 |
| Thornwatch | 12 | 25 | Use a technique | 340 | 86 |
| Moon Garden | 13 | 26 | Switch the lead twice | 374 | 94 |
| Blazing Grove | 14 | 27 | Cast an ultimate | 404 | 100 |
| Solar Thorn | 15 | 27 | Interrupt the guardian | 444 | 108 |
| Frostline | 15 | 27 | Cast two signatures | 474 | 116 |
| Falling Stars | 16 | 26 | Keep all three alive | 514 | 124 |
| Storm Citadel | 17 | 29 | Use Tag Strike twice | 546 | 132 |
| Last Eclipse | 18 | 30 | Interrupt the guardian | 628 | 148 |

Wear **Eclipse Master** after clearing the route or **Zenith** after collecting all 36 stars. Find both in **Journey → Honors → Master skies**. Crests are cosmetic.

## Train a dragon

Open **Dragons → Skills**. The **Skill points** filter shows dragons with points to spend. The budget comes from the milestones above. The first three points can complete a path, and five points permit one full specialization.

Tap the first skill on a path to learn it. Tap a higher locked rank to read its effect. Learn three consecutive ranks in a path to unlock a specialization and its adult ornament. Use the two remaining points on a second path or split them across both other paths. For instance, a Sunfang with one Wing point can open with a Tag Strike or build focus toward a technique, signature or ultimate.

Tap a learned rank to refund that rank and those above it. **Reset** clears the preview for this dragon. **Save skills** commits the preview. **Close** discards it. Both refunds and resets are free and immediate.

## Skills in Story, Master and trials

| Path | First point | Second point | Third point |
| --- | --- | --- | --- |
| Fang | +2 ATK | Hunt adds 15% to Attack against foes at half health or lower. | Sunfang gains 1 focus on a direct knockout with Attack, a technique, a signature or an ultimate. |
| Scale | +12 HP | Mend increases healing from Guard by 6 HP. | Tideguard survives the first lethal counter at 1 HP. |
| Wing | Start with 1 focus | Slipstream reduces damage on entry through Switch or Tag Strike by 25%. | Stormwing passes 1 bonus focus to a partner on its first outgoing Tag Strike per battle. |

Focus stays capped. Sunfang excludes Tag Strike and lingering damage. Tideguard absorbs damage only, so a guardian can still drain focus or heal. Each Stormwing can pass focus once per encounter, even if it switches back in. The pause menu lists the team's skills and whether a once-per-battle ability was used. Restarting a fight restores those abilities. Daily expeditions and PvP retain their fixed rules.

## Art and saves

The nine brass-framed illustrations share a 3 × 3 transparent atlas in `docs/talents.webp`. Columns correspond to the paths in the table and rows to ranks. Adult ornaments are drawn over the original markings and inherited mutations before the existing skeleton animates the dragon. The preview follows the draft. Island, collection, sanctuary and combat use the saved path. Changing a specialization does not change species, rarity, inherited traits or appearance choices.

Tune the paths in `BALANCE.mastery` in `docs/game.mjs`. The save stores only the three allocated ranks per trained individual in `mastery[id]`. Each Wild dragon retains its unique identifier. Level determines the budget, so evolution replays and repeated loads cannot award extra points. Combat flags are transient. The same save object goes through local storage and the existing versioned cloud save.

## Returning players

| Previous level | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| New level | 1 | 5 | 8 | 12 | 15 |

The client applies this conversion once on local or cloud load and marks the save with `growthVersion: 3`. It preserves forms, partial meals, previously allocated skill ranks, individual Wild IDs, teams, hatches, training and rewards. The level cap leaves five levels for a previous max-level adult. A completed campaign unlocks Master immediately.

## Tuning and verification

Use `BALANCE.growth`, `maxLevel`, `care.serving`, `mastery.pointLevels`, `progression`, `stages` and `masterStages` in [game.mjs](../docs/game.mjs). Rebuild the island with `npm run island` after changing the imported species data.

Run `npm run studio`, `node qa/identity-balance.mjs` and `node qa/progression-balance.mjs`. The latter uses all six starter orders and two tactical policies. It checks early growth, all 24 encounters and the feasibility of 36 Master stars. Run `node qa/progression-mobile.cjs`, `node qa/evolution-mobile.cjs` and `node qa/mastery-mobile.cjs` with Playwright for migration, feeding, growth previews, specialization, the Master chart and offline reloads.

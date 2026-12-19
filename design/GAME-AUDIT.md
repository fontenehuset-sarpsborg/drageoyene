# Dragon Isles · Gameplay review

**19 December 2026 · Baseline 5dd662c · 12 species, three recipes.** This review captures the game before the next roster expansion. Run `node qa-balance.mjs` from the project root to refresh the measurements. The simulation uses local game code and simulated time. Human playtests, deployed services and physical devices require separate verification.

## What to change first

1. **Explain the Forge before Pearl Strait.** With the default team order, automatic feeding and a skill whenever possible, the first defeat was stage 6. The same team with buildings cleared the whole campaign on its first pass. Offer a free link from the loss screen to the Forge with its exact attack bonus and price. Show the opponent lineup when starting from the island too. Keep replay rewards.
2. **Address first-turn advantage before adding ranked PvP.** The host always opens. In the simplified duel model, the host won 392 of 576 pairings (68.1%) and all 24 identical lineups. Test a two-game rematch with alternating opening seats and combined results. Then repeat with defensive and switching policies, humans and latency. Avoid changing damage based on a single policy.
3. **Check compatibility before releasing each species.** The duel function validates IDs against its own roster. Test every new species on both sides of a room. Verify client and server elemental relationships and fallbacks for older clients. The Daily and duel engines are separate copies. Keeping gameplay changes synchronized is a release responsibility.
4. **Help players plan longer sessions.** At level 3, repeating free Rubyberries yields 240 food per hour with 20 harvests. Sungrain yields 216 at 36 coins with six harvests. Moonplums yields 144 at 30 coins with two harvests. These ceilings assume immediate replanting. The long option rewards absence with a larger single harvest but loses 40% of the free crop's hourly yield. Test 90 Moonplum food at level 3 instead of 72 if players feel penalized for leaving. Preserve free planting and instant campaign food.

## Reproducible campaign findings

Each row uses the six permutations of the three starters. Only the default order is available at the very beginning. Other permutations probe lineup sensitivity. Each bot spends available food on the cheapest complete level, then retries losses after one Reed Beach win per retry. Runs stop at 50 replays or a loss with no further training available for a non-builder. Builders buy and upgrade the Forge, Watchtower, then Fire, Water and Nature homes as soon as possible. No farm, egg or external resources were used.

| Decisions | No buildings, clears | Extra wins among clears | With buildings, clears | Extra wins among clears |
| --- | ---: | ---: | ---: | ---: |
| Attack only | 3/6 | 8–24 | 6/6 | 0–18 |
| Use skill when ready | 6/6 | 4–23 | 6/6 | 0 |
| Switch for a large damage gain, use skill, guard at low HP before heavy hits | 6/6 | 1–10 | 6/6 | 0 |

A non-builder loss describes that fixed strategy. Players can change their team and decisions. All 365 dates in 2026 were won by the adaptive Daily bot. Replaying the same moves with the checked-in API engine produced identical scores and medals. Daily should test score mastery, so record the distribution of scores before raising difficulty.

The PvP model covers the 24 ordered trios of distinct elements against one another, with both bots attacking and using skills at the first opportunity. It reads server constants and elemental multipliers and models turn order and replacement locally. The measurement is a design diagnostic, not an observed player win rate.

## Systems review and acceptance checks

| Area | Current behavior | Next check |
| --- | --- | --- |
| First session and building | The initial 90 coins cover an Ember Den and Farm with 35 left. Preview, cancel, obstacles, group movement, swaps, storage and expansion share the same land rules. | Complete the first build without instructions. Try moving an occupied home onto a blocked cell. Verify the original position, residents and balance after cancel and reload. Update the uniqueness wording in ISLAND-SYSTEM for repeatable farms and habitats. |
| Homes and food | Two maximum-level homes per element allow six residents. The Nursery protects overflow and four meals give a level. Finishing one level-5 dragon from level 1 costs 140 food. | Run the roster count by element after each batch. Test a full island, full habitat and empty pantry together. Show which building bonus is active when two homes match. |
| Collection and nest | All 12 baseline IDs were reachable after story completion, including three deterministic recipes. Breeding and hatching each take 30 minutes. Jobs use device time. The player owns one of each species. | Test every recipe at its earliest advertised unlock, reverse parents, offline return, delayed collection and a full matching habitat. Keep timers separate from competitive scoring. Add explicit outcome selection before allowing two recipes to share parents. |
| Art and growth | Species have portraits, rarity, outfit choices and fixed-view rigs. Level scaling alone does not deliver three authored growth stages. | Use [ART-DIRECTION](ART-DIRECTION.md) and [ARMATURES](ARMATURES.md). Review 64 px silhouettes, head and tail landmarks, upper-left light, dark and light edges, mirrored attack, idle and flight. Review both 844 × 390 and 390 × 844. |
| Campaign and mastery | A linear map awards three medals for victory, speed and team survival. Named skills share a damage multiplier. New species mainly change stats, element and visuals. | Prototype one optional skill tradeoff and preview expected damage. Check medals, switch cost, pause, restart and a defeat with zero resource loss. Revisit fixed 12-stage and 36-medal labels before expanding the route. |
| Friendly PvP and Daily | PvP normalizes health and attack. Daily uses fixed teams and server score replay. | Run an actual two-device duel, leave and reconnect, test simultaneous input, stale turns and expiry. Check UTC rollover and leaderboard submission with a test account. |
| Saves, notifications and accessibility | Guest progress is local. Cloud saves use revisions. The Daily sender in the baseline repository contains Norwegian notification text. | Translate notification payloads and errors to English. Test a cloud conflict, interrupted sync, denied notifications, muted sound, reduced motion and PWA upgrades on iOS and Android. Confirm local progress remains available before accepting a replacement. |

## Human playtest sheet

Use a fresh guest save unless specified. Record device, build, task time, first wrong tap, retries, assistance, the player's own words and a reproducible issue. These are proposed checks. The simulation does not establish enjoyment.

| Player | Task | Success signal |
| --- | --- | --- |
| Newcomer | Win a fight, feed a dragon and place its home | Completes the loop without help or waiting |
| Collector | Find a locked hatchling, state its requirements and choose a home after hatching | Correctly predicts the result and both timers |
| Strategist | Defeat a difficult stage with two different lineups | Can explain the effect of switching and the incoming power strike |
| Builder | Rearrange two homes, cancel a blocked move, then restore a stored property | No unexpected charge, lost levels or overlapping buildings |
| Short-session player | Start a crop, close the game and return after it matures | Finds the harvest immediately and knows how to earn food while waiting |
| Completionist | Improve a medal and identify the next attainable unlock | Can explain which rewards recur and which are one-time |

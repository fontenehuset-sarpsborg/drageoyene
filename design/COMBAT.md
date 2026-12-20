# Combat 7.0 · Battle Feel

## Sky League on the island

[Open the league](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/#league) or choose **Arena → Sky League**. Combat 7.0 runs the entire league inside the game. Story, Master, Daily, friend rooms and standalone practice keep their existing formats. The league offers all eleven species with equal training from the first turn. Account levels, equipment, currencies and crests never enter damage or target calculations.

**Voyage** has 12 permanent chapters. Beat each opposing squad to advance through the six battles in a chapter. Win all six and earn 12 of its 18 stars for immediate access to the next chapter. Time provides a second route. Chapter N is available after N−1 weeks from the first league visit, including time away. Each chapter opens at its first battle and stays open. No streak, weekly claim, ticket or paid skip is involved.

**Dragon trials** offers a separate fight for each species from day one. The featured dragon must act in the winning attempt. Across both modes, victory gives one star, with two more for tactical goals. Earn those across any number of wins. A partial replay preserves old stars. A defeat or interrupted attempt earns nothing and costs nothing.

**Crests** are cosmetic. Win the named trial to claim Bronze. Each species that took a turn in a victory gets credit for that encounter once, even before its trial. Silver takes 6 distinct victories, Gold 18 and Crown 36. Returning with a different team can credit new participants. The equipped crest appears at the island's Arena entrance to the league and in the combat HUD.

### Implementation and verification

- Keep chapter IDs, trial IDs and the species order stable. The island save stores the first visit, open chapter count, squad, crest and one compact record per encounter. Each record holds three goal bits, the best winning turn count and an eleven-bit actor mask. No combat history or separate currency is saved.
- The parent owns the encounter. The same-origin arena sends decisions with a session token. The parent verifies the frame and token, then replays each cast with the shared resolver before granting progress. These are local solo results, with no server leaderboard or competitive rewards.
- Rebuild both clients with `npm run arena`. The arena worker caches battle assets on demand. The island worker owns the host bundle and stylesheet. The standalone practice preferences and the Dragon Book nest stay separate.
- Run `npm run league:test` with Playwright installed. Set `QA_BROWSER=webkit` for WebKit. The route suite includes a complete three-star solution for each of the 83 encounters. Browser tests use the island entrance, cast through the touch UI, check HP against the forecast and verify an offline return.

## Standalone practice

[Play the standalone lab](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/) · [Try Total Eclipse](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?species=umbra&arena=2) · [Art direction](ART-DIRECTION.md)

### First critical hit

[Play Storm in Sunlit Grove](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=storm&arena=0). Drag Reedwing’s **Mark** to Ashdrift. After the counter, tap Voltclaw. **Shock** is selected for preview. Check the two striped HP bars, then tap **Cast**. Ashdrift takes 66 and Cinderwing takes 34. The forecast shows 100 in total. The other target is never credited with a critical hit.

The speaker toggles sound, initially off. For a different finish, [lead with Umbracrown](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?species=umbra&arena=2). Mark a rival, then use **Ultimate**. Every species has its own attack motif and musical call. Low motion keeps the numbers, HP and target feedback while disabling camera movement, impact stops and podium motion.

### Try a quick team

The fourth button is each species’ signature. One focus pays for it, then the dragon rests that ability for two team turns. Switching allies costs nothing. Hold to preview, drag to a target and release. A wrong-side drop cancels. For taps or keyboard play, select the move, select the recipient and confirm. Tap an active support spell again to cancel it. A suggestion on a teammate previews the follow-up when you switch. You always choose whether to cast it.

| Team | Opening in Sunlit Grove | Result |
| --- | --- | --- |
| [Storm](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=storm&arena=0) | Mark Ashdrift with Reedwing. Tap Voltclaw and Cast. | A 17 HP mark sets up a critical Shock and one chain hit. |
| [Venom](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=venom&arena=0) | Drag Venom to Mossback. Switch to Duskfire and use Burst on Mossback. | Venom deals 25, Poison ticks for 9, then Detonate deals 86 and spends the remaining poison. |
| [Shatter](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=frost&arena=0) | Use Frost on Mossback, switch to Embertail and cast Skill on the same rival. | Frostbite deals 31. Shattering the ice increases Solar Burst to 57. |
| [Guard](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?team=guard&arena=0) | Drag Thorns onto Reedwing before Mossback strikes. Switch to Reedwing and drag Rain onto yourself. | Reedwing takes 8 instead of 24. Mossback takes 22 in return. Rain restores the missing 8 and grants Veil. |

### Eleven signatures

| Dragon | Button | What to watch |
| --- | --- | --- |
| Embertail | Inferno | Add 18 base damage against a burning target, then burn for 7 twice. |
| Reedwing | Rain | Healing Rain heals the chosen ally for up to 26, other allies for 6 and the most injured for another 14. Cleanse Burn, Poison, Haze and Freeze. The main target gains 45% Veil. |
| Mossback | Thorns | Thorn Armor blocks 65% of the next direct hit on one ally and returns 22 to the attacker. Reflections cannot bounce. |
| Voltclaw | Stun | Storm Cage interrupts the announced attacker. Other targets lose one focus if available. |
| Ashdrift | Venom | Venom Cloud applies 9 Poison damage after each of the next three enemy actions. Poison and Burn can coexist. |
| Cinderwing | Slash | Ember Slash hits all living rivals and applies the species’ burn on each hit. |
| Duskfire | Burst | Detonate consumes remaining Burn and Poison, adding their future damage and 18 base damage. Last Light uses the target’s state before detonation. |
| Nightveil | Step | Shadow Step strips Ward, Thorns and Veil. A successful dodge preserves them. |
| Wraith | Frost | Frostbite freezes a rival. The next direct hit deals 40% extra damage. A dodge or timed damage leaves the ice intact. |
| Nightbolt | Reap | A primary knockout with Storm Reap grants one focus to each survivor on your team. |
| Umbracrown | Drain | Soul Tide hits the group and restores up to 7 HP per foe actually hit. |

On Phantom Falls and Eclipse Peak, watch for the rival’s signature badge and the incoming move above the arena. The enemy locks its intent before you choose your move. Stun cancels that response. Timed damage still applies. The battle guide and log give a separate breakdown for the cast and counter.

### First match

1. Start with Embertail, Reedwing and Voltclaw in Sunlit Grove. Hold **Skill** to compare the same Fire spell on Mossback (▲ ×1.45, −41 HP), Ashdrift (×1, −31) and Cinderwing (▼ ×0.76, −26). These are three possible choices. Drag over a rival to preview one cast. Release on that rival to commit or drag into open space and release to cancel. With taps or a keyboard, select the spell, pick a rival and confirm with the gold button.
2. Try [Voltclaw first](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?species=voltclaw&arena=0). Aim **Skill** at Ashdrift. The coral target loses 40 HP and the cyan reserve Cinderwing loses 18. For a bigger chain, use Reedwing’s **Mark** on Ashdrift first, then switch to Voltclaw and cast **Skill** for **Shock**.
3. Stripes while aiming show the immediate change to each dragon. A signed number shows HP lost or restored. Haze and Ward can apply without damage. Outside aiming, follow the curved arrow and ally bars to anticipate a counter. Knock the attacker out to cancel it. Open the portrait for a breakdown of attacks, upkeep and the response. Tap the lead dragon to inspect all six kits, statuses and passives. Open **Pause → Battle log** to review a turn.
4. Choose **Squad** to change arena or replace a teammate. Tap an occupied slot and pick a new member. **All 11** includes loan dragons. **My nest** reads discoveries in this browser from the 36-species book. The book and campaign remain independent. Only lineup, arena and preferences persist under `windfarers-arena-v1`. Reloading starts a fresh match.

### Aim and elemental rules

Mark, Skill, offensive signatures and Ultimate each use their own element. Strike is physical (×1). Fire beats Nature, Nature beats Electric, Electric beats Water and Dark, Water beats Fire, Dark beats Smoke, and Smoke beats Nature. A favorable matchup gives ×1.45. A matching or opposing element gives ×0.76. With two types, opposing bonuses cancel to ×1. A multiplier describes affinity alone. The HP prediction includes passives, marks, shields, evasion and remaining health.

The forecast uses the same first action as the animation. A chain and its combo bonus form one hit per recipient, so a single shield or dodge protects against both. Every recipient uses its own defenses. Upkeep and counters are separate events.

A move may use `filter.only` or `filter.except` on the primary target. Its `spread` can have its own filter, a damage scale, a status and a mode of `all` or `weakest`. Check every element of living candidates before choosing the weakest. Exclusions take precedence. In [Phantom Falls](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/?species=ashdrift&arena=1), use Ashdrift’s Mark then Smoke Screen on Duskfire. Nightveil gets Haze, Wraith resists this secondary Haze. Wraith can still take a direct hit or separate Flashover damage.

### Combat rules

One ally acts each turn, then one rival answers if still able. Switch allies for free. Everyone starts with one focus and can bank three. Strike gains one, Mark gains two, Skill costs one and Ultimate costs three. A Mark primes a rival for the next Skill, offensive signature or Ultimate. Elements can be paired in either order. Other pairs give 20% more damage. A surviving team wins. A double knockout or 30 unresolved turns ends in a draw.

| Pair | Combo | Effect |
| --- | --- | --- |
| Water + Electric | Shock | 20% more damage and 16 base damage to another rival |
| Fire + Water | Steam Burst | 50% more damage |
| Fire + Smoke | Flashover | 20% more damage and 8 base damage to each other rival |
| Smoke + Dark | Blackout | 20% more damage and Haze on the target |
| Water + Nature | Bloom | 20% more damage and 10 HP for each living ally |

**Team criticals.** The five listed combinations gain a further ×1.25 on the main hit when one dragon places the mark and another on that team spends it. Apply this after the normal combo multiplier and before defense, affinity, rounding and the remaining HP cap. Both teams follow this rule. A dodge preserves the mark and its owner. Replacing the mark also replaces the owner. Self-combos, ordinary Mark bursts, physical strikes, healing, timed damage and collateral hits receive no critical multiplier.

**Battle rhythm.** Strike lasts 0.82 seconds, Mark, Skill and signatures 1.08, and ultimates 1.52 before impact adjustments. The cast reaches contact at 57%. Heavy hits briefly hold a visible impact frame for 72–96 ms at normal speed. The 2× setting also speeds up windups and impact holds. A low-motion action takes 0.31 seconds. A single animation clock advances the turn, including after a pause.

**MVP.** Each HP dealt, healed or actually saved by Ward or Veil is worth one point. The dragon that sets up a team critical or cancels a response with Stun earns 12 assist points. Credit ticks and Thorns to their source. Count Detonate on the finisher and never count the spent ticks again. Cap damage at remaining HP and healing at missing HP. Apply Ward then Veil, awarding each only the extra HP that survived that layer. Ties follow squad order. The MVP can be a support dragon or a fallen teammate. The battle log explains the scoring. The best hit totals direct damage across its recipients.

Practice scales the base stats to a shared training budget while keeping the species’ health and attack split, full trait bonus and passive. Book rarity and appearance stay fixed. The starter four and seven discoveries on the route to Umbracrown have distinct combat kits. The book’s separate sparring preview remains available for all 36 models.

### Encounters and balance

| Arena | Opposing team | What to try |
| --- | --- | --- |
| Sunlit Grove | Mossback, Ashdrift, Cinderwing | Chain an elemental combo and try cleansing burns with Reedwing. |
| Phantom Falls | Duskfire, Nightveil, Wraith | Spend a free Strike to remove Dodge before casting. |
| Eclipse Peak | Umbracrown, Wraith, Nightbolt | Protect wounded allies and interrupt announced attacks. |

The deterministic simulation tries 165 trios in all six orders against all three arenas with three policies. A further 90 runs check whether Wraith can win alone by repeating the same dodge loop. In 7.0 the forecast-based policy accounts for pending Poison, Burn and Freeze. It won 990, 977 and 690 of 990 matches, respectively. Every signature appeared in a tactical win. All-starter trios won 20 of 24 on Eclipse Peak. Wraith won none of the 90 solo trials. These figures describe the scripts. Human difficulty still needs playtesting.

### Build and test

- `npm run arena` bundles the lab and refreshes the isolated offline cache. `node studio/build-arena.cjs --check` checks both artifacts.
- `npm run arena:bake` rebuilds both sets of 132 fallback poses, checks margins and jaw positions and rebuilds the lab. Use Playwright with Chromium available as in Studio QA.
- `npm run arena:test` runs the rules, atlas, layout, simulation and mobile tests. Use `QA_BROWSER=webkit` for WebKit. The forecast tests compare 396 classic casts and 99 signatures, including ally targeting. Tests cover reflection, poison, freeze, stun, dispel, other side effects, cooldowns and exact damage accounting. Critical and contribution tests cover both sides of the five pairs, evasion, scoring, a double KO, changing animation speed and contact during a dropped frame. The mobile test covers six viewport sizes, preset squads, allied casts, touch replay, moving outlines in both renderers, touch controls, elemental comparisons, striped HP previews, type exclusions, cancellation, pause during a cast, knockouts, a complete win and loss, podium painting, MVP rankings, retry, squad editing, an ultimate, offline play with WebGL disabled and unchanged campaign and book saves.
- `?species=wraith` changes the lead for a trial. `?arena=0`, `?arena=1` and `?arena=2` pick the encounter. The settings menu offers sound, speed, reduced motion and 3D or 2.5D. The fallback uses poses baked from the same models.
- With full motion, sustained slow 3D rendering switches to 2.5D between actions. This leaves your saved preference alone. Choose **Pause → Art** to switch back for the rest of the session. The monitor ignores warmup frames and resets after a resize, a dialog or a hidden tab.

# Combat 4.1

[Play the 3 vs 3 lab](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/formation/) · [Compare the original duel](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/combat/)

All six dragons start on the field. The dragon by the gold ring leads. The party, abilities, encounters and turn resolver are shared with the 4.0 lab. The 4.1 artwork and controls are an independent experiment. Neither lab reads or writes campaign progress.

- Drag an available offensive move onto a rival. The target ring lights up and the preview changes. Release to commit. A skill or ultimate opens the existing timing meter. Drag Guard onto the lead dragon.
- Release in empty space or cancel the gesture to keep the original selection and turn. A locked move cannot spend a turn.
- Alternatively tap a move, tap a rival, then confirm with the gold button. Tap a reserve to switch or start a tag attack. Tap the lead for move details.
- Open **Pause → Dragon silhouettes**. Toggle **Silhouettes** and **4.0 models** independently to compare the same four species. Open **Choose arena & team** to change the lineup or encounter.

### Automated checks

Studio QA runs on pushes to main, pull requests and manual dispatch. Its Node test step includes `qa/formation.test.mjs`. Its existing Graphics Lab browser step runs `qa/lab-mobile.cjs`, which also calls `runFormation(browser)` in `qa/formation-mobile.cjs`. Each lab uses its own local server. The formation checks cover six layouts, two renderers, drag cancellation, taps, casting, victory, replay, model comparisons, offline use and unchanged save data. A failure fails the shared job. Run `npm run formation:test` for this lab alone or `QA_BROWSER=webkit npm run formation:test` for WebKit.

Use the browser prerequisites below. Run `npm run formation:bake` after a model change, or `npm run formation` to rebuild just the live renderer. Both builds select `src/lab/shapes.ts` in the existing rig builder. Bump the formation service worker version for any dependency change, and the duel worker version for shared code.

## Combat 4.0

[Play Combat Lab](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/combat/) · [Art direction](ART-DIRECTION.md)

The standalone lab uses the campaign combat rules. Each dragon starts with one focus. A preview resolves a copy of the turn, including traits, counters and healing. Confirming a move uses that result. A timed skill or ultimate can improve on its base forecast. No campaign save, rewards, account or analytics are involved.

## First duel

- Attack is already selected. Press **Strike** twice, waiting for each response. Choose **Ultimate → Cast** and press **Cast now** in the gold zone. A perfect cast grants a 22% bonus. Waiting gives an ordinary cast. Reduced motion skips the timing bonus.
- Restart for a combo. Keep Mossback targeted and press **Strike**, then **Mark → Cast**. Choose **Team → Reedwing → Tag Strike → Tag**. Steam Burst finishes the marked rival and Reedwing stays in.
- Try **Target** to change rivals, or the **i** button for the current move, passives and combos. Check both striped bars before confirming. The forecast includes damage from a counter and caps healing at missing HP.
- Open **Pause → Choose arena & team**. Tap members to remove them and select three in order. The first leads. Pause also controls speed, sound, motion, rendering and vibration on supported devices.

| Arena | Difficulty | Tactic to try |
| --- | --- | --- |
| Sunrise Run | Practice | Build focus and finish a rival on a power turn. |
| Coral Strait | Veteran | Guard to break Reedwing's Riptide charge. |
| Thunder Peak | Expert | Use Switch or Tag Strike to interrupt Nightfall. |

## Build and verify

Run `npm ci` and `npm run combat` to bundle the live rigs. For browser tests and court renders install `npm install --no-save --package-lock=false playwright@1.62.1` and `npx playwright install chromium webkit`. Run `npm run combat:ring` when the court changes. Bump the cache version in `docs/lab/combat/sw.js` when updating cached resources.

- `node --test qa/combat-lab.test.mjs` checks forecasts, counters, combos, boss interruptions and the 24 ordered parties in every arena. The tactical simulation uses the visible previews and takes no timing bonus.
- `node qa/combat-lab-mobile.cjs` and `QA_BROWSER=webkit node qa/combat-lab-mobile.cjs` exercise touch layouts and offline behavior in test browsers. Verify heat, frame pacing, touch timing, sound and haptics separately on physical phones.

## Combat 3.0

## Dragon Academy 2.0

The [Dragon Academy](ACADEMY.md) lets each dragon choose between a species move and an elemental alternative in each of the three slots. The Dragon Book, battle previews and combat resolver use the saved choices. Training applies to the campaign and hidden trials. The Daily Arena and PvP keep their existing rules.

## Dragon Abilities 2.0

Tap **Abilities** next to Pause to open the active dragon's moves. The diamonds show the focus cost. Tap a rival first to check damage and counters against that specific target. Close the panel to change target without spending a turn. The original signature button remains a shortcut.

| Move | Cost | Use |
| --- | --- | --- |
| Technique | 1 focus | Immediately strike, apply the species effect and mark a surviving foe with your element. |
| Signature | 2 focus | Cast the species' signature skill with optional precision timing. |
| Ultimate | 3 focus | Cast a powerful move with two effects and optional precision timing. Each individual can use it once per battle. |

Each of the 24 species has its own three moves. Wild dragons follow their species and keep their own stats, talents and ultimate use. A retry restores every dragon's ultimate. Pausing before the timing sweep commits spends nothing. The panel shows standard damage before a timing boost. A well-timed cast can change a knockout or a counter.

### Elemental combinations

Build two focus with Attack or Guard. Try Embertail's **Cinder Fang** on a healthy rival. Then use **Tag Strike** and choose Reedwing for **Steam Burst**, or Mossback for **Wildfire**. The partner preview includes immediate combination damage. Watch for a knockout on the opening hit, which can end a Tag Strike before the partner can attack.

A mark stays on its own rival through Guard, switches, burn ticks and same-element hits. The next direct hit from another element consumes the mark. Either order works. A technique can consume a different mark and leave a new one. Healing and focus from a Tag combination go to the incoming partner. Repeated effects retain the stronger value and longer duration when a combination and skill apply together.

| Elements | Combination | Effect |
| --- | --- | --- |
| Fire + Water | Steam Burst | 18 extra damage on the triggering hit. |
| Fire + Nature | Wildfire | 10 burn damage on each of the next two exchanges with that foe. |
| Fire + Storm | Thunderclap | The next hit deals 55% extra damage. |
| Nature + Water | Bloom | Restore up to 24 HP. |
| Storm + Water | Static Surge | Reduce the next two counters by 50%. |
| Nature + Storm | Tailwind | Recover one focus and up to 8 HP. |

Open **Dragons → portrait → Abilities & combinations** to study a species, or inspect team members in the pause menu. These moves are free in the campaign and trials. Daily challenges and PvP keep their existing rules. No new save fields or account setup are needed.

### Tuning and verification

Tune `BALANCE.abilities` and `BALANCE.signatures` in `docs/game.mjs`. New species need a technique, signature and ultimate. The art sheet `docs/abilities.webp` contains Fire, Water, Nature and Storm columns, with technique, signature and ultimate rows. Keep this order aligned with `BALANCE.elements`. The battle engine and previews share the same turn resolver. `docs/ability-fx.mjs` draws elemental effects and honors reduced motion.

Run `npm run studio` and `node qa/abilities-mobile.cjs` with Playwright and Chromium installed. The mobile journey checks the Dragon Book, selecting a reserve, Tag combinations, interrupted and completed precision casts, the once-per-battle limit, retry, trials and Daily while offline.

## Boss Encounters 2.0

The crowned guardians in Mist Reef, Root Temple and Sky Guardian enter phase II at 70% HP or less. Their original passive stays active. The notch in the health bar shows the transition. There is no invulnerable phase, so a finishing hit can still win the battle immediately.

Read the strip below the turn counter. The number counts player actions, including the one you are about to take. **NOW** means the guardian will cast after your next action. The red warning and highlighted controls show how to interrupt it. Inspecting a rival, pausing or waiting for a precision cast never spends an extra turn.

| Guardian | Special | How to interrupt | If the attack lands |
|---|---|---|---|
| Jadestream | Riptide | Guard on the warning turn. | Takes up to one focus from the defending dragon. |
| Starflare | Briar Cage | Target Starflare with a signature, ultimate or Tag Strike on either warning turn. | Heals Starflare by up to 10 HP after the hit. |
| Eclipsewing | Nightfall | Switch or Tag during the warning. Guard if only one ally survives. | Deals a heavy hit, amplified further by Fury at half health. |

A freeze on the charging guardian also works. An interrupt cancels the counter and leaves the guardian Exposed for at least 25% bonus damage on the next hit. A stronger mark is preserved. A defeated guardian cannot cast. Knocking out or freezing a different rival still leaves the guardian free to attack.

The special replaces a normal counter or power strike, including from the back row. There is never a second counter. The next cast is scheduled three actions after a break or a hit. Healing does not reset the phase. Retry clears the encounter. Daily, friendly duels, minibosses and hidden trials keep their existing rules.

Tune thresholds, warning lengths, damage, effects and animation duration in BALANCE.encounters. The engine owns charge state in docs/game.mjs. The strip, pause guide and three cast animations are in docs/guardians.mjs. Test with node --test qa/guardians.test.mjs and node qa/guardians-mobile.cjs.

## Signature skills

Every species has a distinct signature profile. Inspect a dragon in the Dragon Book, or open Pause → Team skills in a campaign battle or hidden trial. A wild dragon uses its species profile. Levels and genetics still affect its base stats.

A skill costs two focus. Tap a rival for forecasts against that target. Damage includes any burn due during the exchange. The skill forecast assumes standard timing. The incoming damage preview uses the same battle rules as the real move, so a power strike, a lethal tick, a frozen target and a guardian at half health all affect the forecast.

| Effect | When it matters |
| --- | --- |
| Burning | Damages the marked foe on later exchanges after your action and before its counter. A benched rival does not tick. Guarding against a burning lead can finish it. |
| Frozen | Cancels the immediate counter, including a power strike. It ends on the same turn. |
| Mend | Restores the acting dragon’s HP before retaliation, capped at its maximum. |
| Exposed | Amplifies the next hit, including a Tag Strike opener. Guard leaves this mark intact. |
| Weakened | Reduces counters and counts down only when a counter occurs. |

Different effects coexist. Reapplying an effect replaces its remaining duration or strength. An existing burn ticks once before it is refreshed. Some species combine effects or recover a focus point. These rules live in BALANCE.signatures in docs/game.mjs.

## Precision

When a skill is charged, tap its button. The timing track replaces the action row for one sweep. Tap anywhere on it as the marker reaches gold for a 22% boost or teal for 10%. Only the direct hit receives this multiplier. Missing or letting the sweep finish still casts at normal strength with the full species effect.

Pause cancels an unfinished cast without spending a turn. Toggle timing in Pause to skip the track. The preference is saved and the device's reduced motion setting also skips it. The moving marker uses the last rendered position to judge a tap. BALANCE.precision contains the duration, hit zones and multipliers.

Daily and friendly duels retain their server rules and visual formations. They do not receive precision, status effects or Tag Strike.


Both sides field three dragons. The front pair are larger. The gold ring marks the acting ally and selected enemy. Each combatant shows its element, name, remaining HP and health bar. In campaign, the multiplier next to each enemy compares its element with your current lead. The diamonds in the header show that lead's focus.

## Campaign

Tap a foe to preview damage and retaliation. Selection is free. Attack or use a charged skill to commit. A surviving target moves to the front and strikes back. A knockout prevents retaliation. Tap a living ally to spend a turn switching with reduced incoming damage. Guard and switching always face the front enemy, even after previewing another target.

Every third turn is a power strike. Perfect Guard grants two focus on that turn, up to three. Regular Guard grants one. Both recover up to eight HP before damage. Read the Guard preview to see incoming damage after mitigation. A basic hit adds one focus and a special spends two.

The first five stages split their original health budgets across three foes. All twelve stages can award three stars using the original trio, ordinary meals and building upgrades. Daily and friendly duels share the formation and spell visuals while retaining their server rules, fixed opposing lead and standard focus rewards.

## Art and checks

The Sunspire arena uses the portrait skeletons in src/armature.ts. Species profiles in docs/spells.mjs control cast trajectory, sweep, projectile count, silhouette and body movement. The two endpoints come from live portrait bounds. Reduced motion suppresses camera movement, projectiles and impact animations.

Run npm run island after editing the rig or spell profiles. Run npm run studio for gameplay, full campaign, server replay and balance checks. Run node qa/combat-mobile.cjs with Playwright and Chromium to test touch layouts, damage previews, power turns, interruption, victory, restart, offline play and simulated PvP.

## Tag Strike and Power Break

In campaign and hidden trials, earn a focus with Attack or Guard. Tap Tag Strike, then aim at any living rival. Both available partners display the actual damage and counter for that target. Select a partner by tapping the dragon or its action button. Cancel returns to normal actions without spending a turn or focus.

The lead spends one focus and opens with 55% strength. If the target survives, the incoming partner follows at 85% strength. Each strike uses its own element. The incoming dragon takes the lead and receives any retaliation. A KO on either hit grants the partner one focus, capped at three. On a power turn an incoming partner with elemental advantage cancels the retaliation entirely. Look for Break! on the choice button. A regular attack or signature move may still deal more damage. A guard remains useful for healing and charging.

BALANCE.tag sets cost, hit strengths, knockout focus and effect duration. The preview plays a copy through act(), including Ward, Fury and trial turn limits. Only the completed move commits. Daily and PvP keep their previous rules.

## Regression checks

Run npm run studio, then node qa/precision-mobile.cjs with Playwright Chromium available. The signature tests cover the complete species roster, status lifetimes, knockouts, guardian interactions, precision boundaries and server parity. The touch tests use an isolated save, pause mid-cast, step the clock into the gold zone, and compare the result to standard, timed-out and reduced-motion casts.

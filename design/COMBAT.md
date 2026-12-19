# Combat 3.0

## Boss Encounters 2.0

The crowned guardians in Mist Reef, Root Temple and Sky Guardian enter phase II at 70% HP or less. Their original passive stays active. The notch in the health bar shows the transition. There is no invulnerable phase, so a finishing hit can still win the battle immediately.

Read the strip below the turn counter. The number counts player actions, including the one you are about to take. **NOW** means the guardian will cast after your next action. The red warning and highlighted controls show how to interrupt it. Inspecting a rival, pausing or waiting for a precision cast never spends an extra turn.

| Guardian | Special | How to interrupt | If the attack lands |
|---|---|---|---|
| Jadestream | Riptide | Guard on the warning turn. | Takes up to one focus from the defending dragon. |
| Starflare | Briar Cage | Target Starflare with a skill or Tag Strike on either warning turn. | Heals Starflare by up to 10 HP after the hit. |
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

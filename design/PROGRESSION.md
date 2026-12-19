# Dragon Progression 2.0

## Train a dragon

Open **Dragons → Skills** on an owned dragon. Feed it to earn one point at each level from 2 to 5. The Dragon Book highlights the number of points left. The **Skill points** filter shows dragons with points to spend. Older saves immediately receive the budget for their current levels.

Tap the first skill on a path to learn it. Tap a higher locked rank to read its effect. Learn three consecutive ranks in a path to unlock a specialization and its adult ornament. Spend a fourth point on a second path or spread points across all three. For instance, a Sunfang with one Wing point can open with a Tag Strike or build focus toward a technique, signature or ultimate.

Tap a learned rank to refund that rank and those above it. **Reset** clears the preview for this dragon. **Save skills** commits the preview. **Close** discards it. Both refunds and resets are free and immediate.

## Skills in the campaign and trials

| Path | First point | Second point | Third point |
| --- | --- | --- | --- |
| Fang | +2 ATK | Hunt adds 15% to Attack against foes at half health or lower. | Sunfang gains 1 focus on a direct knockout with Attack, a technique, a signature or an ultimate. |
| Scale | +12 HP | Mend increases healing from Guard by 6 HP. | Tideguard survives the first lethal counter at 1 HP. |
| Wing | Start with 1 focus | Slipstream reduces damage on entry through Switch or Tag Strike by 25%. | Stormwing passes 1 bonus focus to a partner on its first outgoing Tag Strike per battle. |

Focus stays capped. Sunfang excludes Tag Strike and lingering damage. Tideguard absorbs damage only, so a guardian can still drain focus or heal. Each Stormwing can pass focus once per encounter, even if it switches back in. The pause menu lists the team's skills and whether a once-per-battle ability was used. Restarting a fight restores those abilities. Daily expeditions and PvP retain their fixed rules.

## Art and saves

The nine brass-framed illustrations share a 3 × 3 transparent atlas in `docs/talents.webp`. Columns correspond to the paths in the table and rows to ranks. Adult ornaments are drawn over the original markings and inherited mutations before the existing skeleton animates the dragon. The preview follows the draft. Island, collection, sanctuary and combat use the saved path. Changing a specialization does not change species, rarity, inherited traits or appearance choices.

Tune the paths in `BALANCE.mastery` in `docs/game.mjs`. The save stores only the three allocated ranks per trained individual in `mastery[id]`. Each Wild dragon retains its unique identifier. Level determines the budget, so evolution replays and repeated loads cannot award extra points. Combat flags are transient. The same save object goes through local storage and the existing versioned cloud save.

## Verification

Run `npm run studio` for rules, art, balance and Daily replays. With Playwright and its Chromium installed, run `node qa/mastery-mobile.cjs` for offline feeding, prerequisites, adult previews, filtering, refunds, persistence, combat and Daily checks. The test covers portrait and landscape, including 320 × 568 and 568 × 320. The browser suite in Studio QA also runs the existing island, evolution, sanctuary, combat and guardian scenarios.

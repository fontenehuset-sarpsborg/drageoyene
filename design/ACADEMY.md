# Dragon Academy 2.0

Win a campaign battle, then open **Island → Shop → Buildings** and place the Dragon Academy on a free 3 × 3 plot for 60 coins. Tap the building and choose **Enter Academy**. You can also open a dragon in the **Dragon Book** and tap **Academy** to train that individual.

## Lessons

Pick a student and tap a lesson. Every student starts with 100 HP, 20 ATK and its original moves. Levels, genes, buildings and training bonuses stay outside the practice arena. There are no timers or entry fees. A failed attempt offers a hint and an immediate retry.

| Lesson | Goal | Turn limit | Unlock |
| --- | --- | ---: | --- |
| Element Relay | Mark a rival with a technique and trigger an elemental combo with the practice partner's Tag Strike. | 4 | Technique |
| Break the Cage | Interrupt Briar Cage with the student's signature. | 2 | Signature |
| Final Blow | Land the knockout with a direct ultimate hit. | 5 | Ultimate |

The first clear of a lesson opens its alternative slot for the entire collection, including future hatchlings. Each dragon earns one personal training point per distinct lesson it clears. Replays can improve a best turn count. They award no extra points, coins, medals or campaign progress.

<details>
<summary>Practice routes that work for every species</summary>

- **Element Relay** — Guard twice, use the technique in Abilities, then Tag Strike with the other dragon.
- **Break the Cage** — Attack once, then use the signature while the warning is active.
- **Final Blow** — Attack twice, Guard the heavy strike, then use the ultimate.

</details>

## Loadout

Choose the original or elemental move independently in each slot. The three choices give eight combinations per dragon. Both options have the same focus cost, and the ultimate can be used once per dragon per fight.

| Element | Technique · 1 focus | Signature · 2 focus | Ultimate · 3 focus |
| --- | --- | --- | --- |
| Fire | Smoke Screen | Phoenix Feather | Forge Heart |
| Water | Brine Fang | Riptide Spear | Tidal Lance |
| Nature | Nectar Sip | Snaring Vines | Briar Storm |
| Storm | Rain Charm | Chain Spark | Thunder Ward |

Spend a point for **+1 ATK**, **+6 HP** or **+2 healing per Guard**. You can put all three into one stat or split them. **Save** applies the draft. **Undo** discards a draft. To redistribute points, use **Reset**, pick new stats and moves, then **Save**. Resetting is free and keeps lesson records.

For example, Embertail can trade Cinder Fang's damage and follow-up bonus for Smoke Screen to soften the next counter. Combine it with the original Solar Burst and Crown of Embers to keep both burn attacks.

## Persistence and fair play

Training works in campaign battles and hidden trials, including their bosses. Daily Arena and PvP ignore Academy bonuses and move choices. Storing the building preserves saved loadouts and records. Place it again to edit or train.

Lesson records and choices use the existing save under `academy[dragonId]`. Each Wild individual has its own ID. Shared unlocks and available points are derived from owned dragons' records. The client replays the submitted turns with the original lesson setup before recording a result. Existing saves need no migration.

## Implementation and testing

- `docs/game.mjs` holds tuning under `BALANCE.academy` and the building entry under `BALANCE.land.goods`. The battle resolver reads the selected move for each active dragon.
- `docs/lessons.mjs` sets up encounters, checks the committed move and returns hints. `docs/academy.mjs` and `docs/academy.css` render the training desk and results.
- Run `npm run studio` for gameplay checks. With Playwright and Chromium available, run `node qa/academy-mobile.cjs` for the offline touch journey from building placement to combat and reloading the save.

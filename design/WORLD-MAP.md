# World Map 2.0

Open Map and tap a region or swipe across the chart. Gold marks the next expedition. Each region has two regular battles, a miniboss and a crowned guardian. The briefing previews the arena and explains the guardian’s ability. The gold outline follows that opponent during combat. At 70% HP the guardian starts charging its [phase II special](COMBAT.md#boss-encounters-20).

| Region | Guardian | Tactic | Hidden trial | Turn limit | First win |
|---|---|---|---|---:|---|
| Tidehaven | Jadestream | Break Reef Ward with a basic hit before using a skill. | Sunken Vault | 14 | 100 coins + 30 food |
| Mosscrest | Starflare | Save focus for a skill that bypasses Root Armor. | Thorn Maze | 17 | 160 coins + 30 food |
| Northsail | Eclipsewing | Finish with a skill to avoid a Fury counter below half health. | Midnight Rift | 20 | 220 coins + 30 food |

Earn six stars in a single region to reveal its chest. Each expedition awards one star for victory, one for meeting the turn goal and one for keeping everyone alive. Replay to improve the best result. Trials enforce a hard turn limit and allow a win on the last turn. Retries are free. Trial wins are recorded separately in save.trials and never change the 36-star campaign, breeding guarantee or Daily rankings. Existing saves reveal eligible chests immediately.

## Maintenance

Keep route coordinates and chests in docs/world.mjs. Use the Windfarers palette in voyage.css, live labels, warm upper-left highlights and cool shadows. Keep navigation reachable in both orientations. Balance is in BALANCE.atlas, encounters, stages and trials in docs/game.mjs. Update the cache version in docs/sw.js when changing the map or its artwork.

Run npm run studio and node qa/map-mobile.cjs with Playwright Chromium available. The mobile check uses an isolated local origin and saves screenshots for review.

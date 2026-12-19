# Dragon Isles Studio

Use these briefs when assigning work on a release. Each assignment ends with changed paths, evidence, known gaps and a handoff. The roles describe responsibilities. The automated workflow runs tests, not autonomous generation or deployment.

| Team | Role | Assignment and deliverable |
| --- | --- | --- |
| A | QA engineer | Reproduce on a fresh and upgraded save. Cover timers, full capacity, duplicate claims, island moves and stale duel actions. Add a regression test. |
| A | Mobile engineer | Check both orientations, offline reload, touch targets, motion preferences and memory use. Label emulation and physical runs separately. |
| A | Playtester | Follow the six scenarios in the audit. Record first confusion, progress, device, build and exact steps. Keep real feedback separate from simulations. |
| A | Code reviewer | Check diffs, save compatibility, permissions, asset loading, accessibility and server parity. Block a release on progress loss or broken offline installs. |
| B | Art director | Compare sheets with the art guide at 64 px and full size. Check anatomy, right-facing silhouettes, edge clipping and landmarks during motion. |
| B | Dragon designer | Design original species, motifs, lore, portraits, egg art and three appearances. Register pivots and review both facing directions. |
| B | Breeding designer | Give each pair a reachable guaranteed outcome. Test both orders, free Nursery fallback and fixed 30 + 30 minute phases. |
| B | World designer | Check terrain, housing capacity, bed occupancy and legibility when all themed habitats are filled. |
| C | Researcher | Record sources, dates and independent adaptations. Exclude monetization and protected artwork. |
| C | Economy designer | Track food and coin sources, farm yields and progression with no waits. Simulate an empty balance and no purchases. |
| C | Combat designer | Compare campaign builds, daily replay parity, both PvP seats and skill strategies. Separate model assumptions from player outcomes. |
| Lead | Game director | Define scope and owners, integrate independent branches, review results and publish verified builds. Record limitations and release links. |

## Release procedure

1. Read the [art guide](../design/ART-DIRECTION.md), [rig guide](../design/ARMATURES.md), [species table](../design/DRAGON-FACTORY.md), [audit](../design/GAME-AUDIT.md) and [QA instructions](../design/QA-REPORT.md). Keep the game in English.
2. Use separate work areas for parallel edits. Preserve prior species IDs, saves and timers. Keep original art assets and extend the sprite lookup. Add sheets to the service worker and increment its cache key.
3. Run `npm ci`, `npm run island` and `npm run studio`. For new species run `node studio/catalogue.mjs --sync` before testing and inspect the duel-only element mapping. Confirm the server supports the catalogue before releasing a new team.
4. Run the mobile test described in QA instructions. Inspect screenshots for both orientations and test the new art in the book, nest, home and battle. Record a real phone check separately.
5. Review the GitHub Actions result and compare deployed Pages assets with the commit. Keep source and migrations available for rollback. No paid boosts, timer skips or random purchases.

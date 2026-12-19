# Keeper’s Journey 2.0

Tap Mira’s portrait on the island or select **Journey** after a campaign victory. A red number shows how many permanent rewards are ready. The player can keep playing without opening the book.

## Mira’s story

Mira’s compass has lost its light. Find its sparks across the three campaign regions, unlock the last beacon and read the ending with Mira. Each chapter has three objectives that can be completed in any order. **Go** takes the player to the relevant feature. It never spends resources or starts a timed action. Complete the objectives to open the next chapter. **Collect** and **Collect all** pay each available reward once. Claiming the last item in a chapter moves to the next page. The arrows revisit earlier pages.

| Chapter | Objectives |
| --- | --- |
| First Light | Win Reed Beach, feed a dragon and build a Farm. |
| Ember Trail | Raise a dragon to level 2, build an elemental habitat and reach three wins. |
| The Reef Bell | Build the Academy, complete a lesson and defeat Jadestream. |
| Through the Canopy | Unlock Cinder Ridge, upgrade a building and defeat Starflare. |
| Northern Lights | Raise a dragon to level 12, collect 18 stars and clear Aurora Peak. |
| The Last Beacon | Finish all three Academy lessons across the collection, win a hidden trial and defeat Eclipsewing. |

## Side quests and honors

Nine side quests cover the Nest, Wild hatching, Sanctuary favorites, decor, species discovery, Petal Bay, dragon growth and hidden trials. Starting a pair counts immediately. Hatching requires the existing 30 minutes for pairing and 30 minutes for incubation. Story chapters have no timer. Players can reach the last rank without breeding, waiting for crops or playing weekly challenges.

**Honors** shows twelve enamel crests. The fourth page covers Dragon Elder at level 20, Eclipse Master after 12 Master victories on distinct nodes and Zenith for all 36 Master stars. Earn them through campaign milestones, training, hatching or Keeper levels. Wear one on Mira’s island portrait or remove it for free. Crests are cosmetic. Rank advances every 100 XP from Deckhand to Windfarer at level 10. Story and side quests offer 1,130 XP in total. No Keeper level, time limit or purchase blocks an existing game mode.

## Weekly tactics

Every Monday at 00:00 UTC, three challenges rotate through a twelve-week cycle. Use the requested tactics in any victorious campaign battle, including replays. Each pays 10 XP automatically once that week. A single win can complete more than one challenge. Missing a week costs nothing. The next rotation keeps lifetime XP. Daily Arena, Academy lessons, trials and PvP have separate rules and award no weekly XP.

## Save compatibility

Current campaign records, buildings (including stored buildings), meals, levels, hatches, Academy records, favorites, regional unlocks and trials provide evidence for permanent objectives. A prior achievement in a later chapter counts as soon as that chapter opens. A meal that completed a level still counts. Weekly credit starts with actual winning moves after this release.

The existing local and cloud profile stores claim IDs, a remembered Sanctuary bond, the equipped crest, current weekly results and cumulative weekly XP under `journey`. Opening the book pays nothing. The player must explicitly collect permanent rewards. A stale dialog cannot apply a claim to a different profile. No database migration is required.

## Maintenance

Keep quest IDs stable. Tune Keeper ranks, rewards, requirements, crests and the weekly pools through `BALANCE.journey` in `docs/game.mjs`. The weekly configuration is imported from `docs/keeper-week.mjs`. Eligibility and payouts live in `docs/journey.mjs`. The book and island portrait use `docs/journal.mjs`, `docs/journey.css` and `docs/mira.webp`.

Run `npm run studio`, then `node qa/journey-mobile.cjs` with Playwright and Chromium. Run the same journey with `QA_BROWSER=webkit` and Playwright WebKit installed. The mobile test covers an empty profile, five layouts, real input, a weekly victory, crest selection, offline reload and an advanced save. The iOS Safari workflow checks the quest receipt, equipped crest and Academy loadout in Apple’s simulator after the test server stops serving game assets.

## Opening playtest

An automated player started with a fresh guest profile and used the mobile interface. It reached the first pairing transition after about 7½ minutes of active play and 23 minutes of accelerated waits. The test used reduced motion, knew the mechanics and never edited its save. This is a check for progress blockers. A new human player's pace and enjoyment need a separate test.

- The first three objectives helped the player find feeding, the Farm and the campaign. The chapter now turns automatically after the last individual reward. Side quests open at the first available reward.
- A single Wind Pass victory fulfilled all three weekly tactics. The first guardian encounter ended with Mossback on 6 HP. Guard mattered even with a trained team.
- The player earned 24 stars in eight wins, unlocked both island expansions and reached Keeper level 7 with 723 coins and 96 food left. The opening rewards were generous. Check where players spend their coins in the final region before adjusting rewards.
- Breeding changed to hatching at the 30-minute mark offline. A follow-up test started a second pairing during incubation. The Nest now only reports a free den when no pairing is active. Both hatch rewards survived a reload.

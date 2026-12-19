# Dragon Nest

The [Tides expansion](DRAGON-FACTORY.md) adds twelve guaranteed recipes to the three original pairs below.

Open Breed or tap the Nest on Tidehaven. Pick the parents in either order or choose a recipe from the guide. The preview shows the guaranteed species and local completion time. Confirm with Breed. Parents remain available for battles.

| New dragon | Parents | Distinct campaign stages cleared |
| --- | --- | ---: |
| Sunroot | Embertail + Mossback | 0 |
| Skytide | Reedwing + Galespark | 6 |
| Jadestream | Mossback + Pearlfin | 10 |

One den serves one pair at a time. At 30 minutes the egg enters the hatchery automatically and another pair can start. With equal phase lengths, the previous egg always finishes by the next transfer. At 60 minutes the hatchling is ready and no longer occupies the hatchery. Open ready eggs in any order. Selective Breeding unlocks each recipe once. A matching empty bed is selected automatically. The free Nursery takes overflow. Use the welcome screen to switch homes or feed the hatchling.

Timers use the device clock and persist through offline play. There is no server clock check. No level, rarity, payment or upgrade changes the duration. The latest pair uses the original egg and pairedAt fields. Older eggs remain in clutch with their original timestamps. Legacy eggs without a timestamp are ready immediately.

Design references include the [Breeding Den](https://www.dragon-mania-legends.wiki/wiki/Breeding_Den) parent picker and [Hatchery](https://www.dragon-mania-legends.wiki/wiki/Hatchery) incubation stage. Tidehaven uses original artwork and offers deterministic recipes alongside optional Wild pairings. The den and hatchery share a building.

## Dragon Genetics

Selective Breeding guarantees all 15 recipe species. Wild Breeding is free and creates a new individual of either parent's species with equal probability. Two distinct individuals of the same species always pass on that species. Wild offspring can breed again. Their level, name, home and family history stay separate from those of other dragons. Open Dragon Book → Genes for family links and naming.

Wild rarity is independent of species. Two Common parents start at 80% Common, 16% Uncommon, 3% Rare, 0.9% Epic and 0.1% Legendary. The forecast uses the same balance table as the roll. Every non-Legendary adds one percentage point to Legendary from the lowest available tiers. After 19 misses the next pairing guarantees Legendary. Earning 36 campaign stars also guarantees the next Wild pairing once. Both guarantees apply to that same egg if they coincide.

Each of seven mutations rolls independently. Each carrier parent adds 25 percentage points to that trait. Rarity grants up to 8 extra HP and 2 extra ATK in campaign. Duels require three distinct species and use standard stats. Daily challenges use a fixed team.

Starting a Wild pairing records the outcome and updates guarantees immediately. After 30 minutes the shell reveals the primary element and rarity. The Egg Book records the first hatchling for each of 20 shells across both modes, including previous hatches. Tap a discovered shell to revisit its first dragon.

Balance lives in BALANCE.genetics in docs/game.mjs. Run npm run studio for logic tests and node qa/wild-mobile.cjs with Playwright and Chromium installed for the offline mobile journey.

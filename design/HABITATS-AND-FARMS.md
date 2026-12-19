# Tidehaven · Homes and harvests

Tap the food counter to manage farms, harvest every ripe crop or visit the Dragon Book. Shop → Buildings → Farm costs 25 coins. One farm is available immediately. Clear four and eight distinct campaign stages to open additional farm slots. Building and upgrading are instant.

| Crop | Minimum farm level | Coins | Minutes | Food at levels 1 / 2 / 3 |
|---|---:|---:|---:|---|
| Rubyberries | 1 | 0 | 3 | 8 / 10 / 12 |
| Sungrain | 2 | 6 | 10 | — / 30 / 36 |
| Moonplums | 3 | 15 | 30 | — / — / 72 |

Each farm grows one crop. Yield is fixed when planted. Moving or upgrading preserves it. Harvest before storing. The device clock runs offline and ready crops never spoil. There are no purchases, boosts or skips. Each Story or Master win grants food immediately. The briefing shows the exact amount, including any first-clear bonus. Replaying later nodes helps train newly hatched dragons. Daily challenges and duels use their existing independent rules.

Each individual elemental habitat has one bed per level up to three. A second of each type becomes available after four distinct campaign clears. Only the strongest matching habitat grants a campaign health bonus. A dragon can live in one matching home or the free Nursery. Storing a home returns residents to the Nursery with all progress intact. Housing never blocks feeding, hatching or battle.

Start with 16 food. Choose Feed for a single meal or Level up to pay for the remaining meals at once. Every level takes four meals. The price per meal rises from 4 food at level 1 to 60 at level 19. [Dragon Progression](PROGRESSION.md) covers the milestones up to level 20. Feeding is instant.

## Design and implementation

The [habitat](https://www.dragon-mania-legends.wiki/wiki/Category%3AHabitats), [farm](https://www.dragon-mania-legends.wiki/wiki/Farm) and [feeding](https://www.dragon-mania-legends.wiki/wiki/Feeding) references informed elemental housing, crop choice and meal progress. Values above are tuned for this campaign. Farm art uses the island palette and separate crop silhouettes. Growth, status and cost are given in text too.

Tune BALANCE.care and BALANCE.land in docs/game.mjs. docs/care.mjs uses stable site indices for homes and a crop snapshot on each farm. Migration fills missing fields on load and preserves existing zero balances. Run npm test to check these rules.

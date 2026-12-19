# Dragon Factory · Tidehaven

This release adds twelve breedable species. Each element now has six species, exactly the bed count in two fully upgraded matching habitats. The free Nursery remains available. Every pair uses campaign adults so the next species never depends on an earlier timed hatch. Wins count distinct campaign stages. Parent order has no effect.

| Species | Element | Tier | Parents | Wins | HP / ATK | Visual cue |
|---|---|---|---|---:|---:|---|
| Mistpuff | Water | Common | Embertail + Reedwing | 0 | 121 / 19 | Bubble ears and a cloud tail |
| Sprigstep | Nature | Common | Reedwing + Mossback | 1 | 110 / 23 | Fern antlers and a vine curl |
| Flintjaw | Fire | Uncommon | Embertail + Copperhide | 3 | 143 / 21 | Basalt plates and hammer tail |
| Ribbonbolt | Storm | Uncommon | Embertail + Galespark | 2 | 102 / 26 | Ribbon horns and zigzag tail |
| Coralbell | Water | Rare | Reedwing + Pearlfin | 5 | 117 / 26 | Coral crown and shell fan |
| Acornshield | Nature | Rare | Mossback + Barkhorn | 7 | 154 / 22 | Oak crest and overlapping scales |
| Candlewick | Fire | Uncommon | Copperhide + Mossback | 4 | 113 / 27 | Flame horns and lantern tail |
| Squallfin | Storm | Rare | Galespark + Copperhide | 6 | 130 / 25 | Manta wings with electric edging |
| Glacierune | Water | Epic | Pearlfin + Northsail | 9 | 158 / 24 | Crystal crest and ice spines |
| Orchidveil | Nature | Epic | Barkhorn + Pearlfin | 8 | 131 / 28 | Flower frill and petal fan |
| Cometmane | Fire | Legendary | Starflare + Copperhide | 12 | 129 / 32 | Gold mane and trailing sparks |
| Eclipsewing | Storm | Legendary | Northsail + Galespark | 11 | 144 / 28 | Crescent horns and a star tail |

## Building a batch

1. The designer assigns a permanent lower-case ID. Add a species record in the dragons array in docs/game.mjs with a unique skill name, short English lore, element, distinct parent pair, campaign gate and level-one stats. Use a defense versus attack tradeoff within the element. Add a distinct entry in BALANCE.signatures using the same species ID and a cast profile in docs/spells.mjs. Run node --test qa/signatures.test.mjs for both the founder and wild variants. Keep daily teams, duel rules and existing stage data stable.
2. The artist follows [the style guide](ART-DIRECTION.md). Draw a readable head and tail silhouette and a matching egg. Check all edges on light and dark backgrounds at 64 pixels. A color change alone counts as a look. Register each additional sprite in docs/atlas.mjs with its sheet index and add the sheet to the offline cache.
3. The animation designer enters a row in docs/traits.mjs and a unique closed Path2D marking. The row stores tier, marking name, palette name, hue angle, ink, normalized head, shoulder and tail pivot pairs, wing frequency and optional ornament. Check those points against the final cropped sprite. All three looks use the same combat stats. The marked look adds a pattern and the palette look also rotates the hue.
4. The existing nine-bone rig supports idle, flight and strike. Check preview and mirrored battle motion, home scale, shadow and wing or tail clipping. Current growth scales one illustration. Separate age illustrations, damage and victory poses are future work.
5. Run the release checks below and test on a phone. Verify both parent orders, the 30-minute automatic transfer, another 30 minutes of incubation, offline reload, Nursery fallback, feeding and equipping every look. Collect all recipes in one save to catch shared IDs. Treat a failed check as a release issue.

```sh
npm run island
npm test
node --test factory-tests.mjs
```

The tests exercise the game rules and skinning math. The marking test checks path uniqueness and hue transformation using a mock drawing context. It does not establish visual quality or real device performance.

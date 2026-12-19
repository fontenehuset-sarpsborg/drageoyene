# Dragon Collection 2.0

Open **Dragons → Collection**. The Dragon Book still manages individuals, teams, feeding and skills. Its current filter and page survive a trip to the Collection.

## Finding a species

Tap a silhouette to see the expedition or guaranteed pairing that unlocks it. The clue leads to the World Map or the Nest. A pending egg stays a silhouette. The first successful expedition or hatch that adds a species stages its living portrait on the compass dais. The player can continue immediately. Repeat victories and Wild siblings skip the reveal.

**Progress** counts distinct species and groups them by their element and native rarity. Tap a group to open the matching page. Each entry shows how many individuals are in your care. A legendary Wild Embertail belongs to the Common species Embertail and still has its individual Legendary grade in Genetics and the tree.

## Finding a relative

**Tree** starts on your team leader. For a specific individual, open **Genes → Family Tree** from the Dragon Book. Tap either parent or an offspring to center them. The center card opens Genetics. When returning to a parent with many children, the book opens on the page containing the child you just visited. Only five family portraits are rendered at once.

**Variants** records the seven mutation flags on hatched Wild dragons. Tap a discovered mutation to see its carriers. Colors group Wild dragons by species, inherited hue, Albino and Prismatic flags. The example opens the family tree. A child can inherit a color without rolling the original mutation again. A cosmetic look never counts as a genetic variation.

## Earning a set reward

Each family has a fixed roster. For example, clear Reed Beach to add Galespark to the three starters and finish **First Flight**. Open **Families** and claim 30 coins and 12 food. Pair Embertail and Mossback and hatch Sunroot to finish **Sunlit Roots**. All nine sets can be completed through campaign wins and Selective Breeding. They have no deadlines, random requirements, prices or competitive bonuses.

## Saves and balance

- Edit the permanent set IDs, member species, rewards and page size in `BALANCE.collection` in `docs/game.mjs`. Keep claimed IDs stable across releases.
- `docs/codex.mjs` derives the catalogue from the playable roster. `docs/lineage.mjs` uses individual IDs, preserving namesakes across generations. No roster or genetic data is copied into the save.
- Only a successful claim creates `collection.claimed`. Its ID and both resource changes go through the existing save path together. Existing keepers can claim already completed sets on first visit.
- The offline shell includes the new modules, styles and `discovery.webp`. Collection artwork uses existing age sprites, rigs and the Windfarers emblems. Reduced motion keeps a still portrait and skips the arrival effect.

Run `npm run studio` for the rules. Run `node qa/collection-mobile.cjs` with Playwright and Chromium, or set `QA_BROWSER=webkit` with WebKit installed. The offline journey covers both orientations, first reveals, clues, a saved reward, a pending egg, named Wild relatives and legacy progress. The iOS Safari smoke test also opens Collection and claims a set with the origin offline.

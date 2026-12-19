# Dragon Isles · Windfarers

Tidehaven uses an illustrated shoreline on an orthographic plane. Keep the nine saved plot indices stable when editing the shoreline. The ocean is a separate animated surface.

## Dragon pipeline

- Add the stable ID to the gameplay roster, portrait atlas and traits table. Preserve existing IDs and storage keys across translations.
- Each age uses a separate bind pose. Record head, shoulder and tail pivots as percentages from the top left of each atlas cell in `docs/traits.mjs`. Set a wing beat rate and verify movement against the silhouette.
- The rig has a spine, neck, head, wing, wing tip, tail, tail tip, hind leg and foreleg. Each surface vertex uses up to four normalized weights. The visible side is rigged for a fixed camera. These are runtime Three.js rigs, not full turnaround models or Blender assets.
- Preview Idle, Flight and Strike. Check both facing directions, the small island view and the full Dragon Book preview. Verify identifying features at the lowest zoom.
- Define an original marking, palette and accent. Rare and higher tiers also receive head accessories. Common, Uncommon, Rare, Epic and Legendary indicate collection rarity. The silhouette signals the native combat role. Health, attack, growth and passive conditions follow the [identity roster](IDENTITY.md). Appearance never modifies damage.
- Saves store a look per species under looks. Zero is original, one adds markings, two also switches the palette. Existing saves default to zero. Appearance choices are local to the player's save and are not transmitted as opponent cosmetics in duels.
- Rebuild with npm run island and run npm test. Update the service worker cache version when shipping. The island and the portrait renderer share the same armature implementation.

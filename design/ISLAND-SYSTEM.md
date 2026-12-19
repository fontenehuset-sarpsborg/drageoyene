# Tidehaven · Building and expansion

## How to play

Open **Shop** to browse Buildings, Decor, Islands and Storage. A blueprint costs nothing until **Place** succeeds. Green shows an available footprint. Red stripes and an explanation identify conflicts. Tap land to reposition, drag the blueprint, or drag the background to pan. Pinch or use the zoom buttons. **Flip** mirrors the artwork and exchanges the footprint axes on rectangular objects.

Hold a placed object for 420 ms, or tap it and choose **Move**. Select **Edit** to show the grid. Tap empty land to start a purchase nearby, or select multiple objects and move them as a group. Two items of matching dimensions can swap positions. Store one or several items for free. Storage keeps levels but pauses bonuses. The nest always remains on the map. **Cancel** abandons the preview. All edits, purchases and clearing are instant. Breeding and hatching still take 30 minutes each.

| Area | Cells before obstacles | Access |
| --- | ---: | --- |
| Tidehaven | 205 | Starting island |
| Cinder Ridge | 36 | Four different stages won and 100 coins |
| Petal Bay | 37 | Eight different stages won and 180 coins |

The marketplace opens the shop directly. The windmill adds eight coins to each campaign victory while placed. Buildings are unique. Decorations can be repeated and do not affect duels. Brush, boulders and ruins cost 10, 25 and 50 earned coins to clear. No premium currency, paid bundles, purchase timers or speed-ups.

## Reference review

The DML community wiki provided mechanical references. The artwork, silhouettes, terrain boundaries, economy and unlock thresholds are original choices for Dragon Isles. Scope is the home island and editing loop. The campaign map is separate.

| Reference | Adaptation |
| --- | --- |
| [Islands](https://www.dragon-mania-legends.wiki/wiki/Island) and [obstacles](https://www.dragon-mania-legends.wiki/wiki/Clearing_Obstacles) | Progress opens new buildable terrain. Permanent clearing never charges twice. No timer. |
| [Buildings](https://www.dragon-mania-legends.wiki/wiki/Build) and [Edit mode](https://www.dragon-mania-legends.wiki/wiki/Update_6.5) | Different footprints, hold to move, group translation, same-size swaps and explicit confirmation. |
| [Main Shop](https://www.dragon-mania-legends.wiki/wiki/Main_Shop) and [Shop](https://www.dragon-mania-legends.wiki/wiki/Shop) | Categorized catalog plus an optional physical marketplace. No real-money shortcut. |
| [Inventory](https://www.dragon-mania-legends.wiki/wiki/Inventory) | Store individual objects or groups. Restore one item at a time from Storage. |
| [Habitats](https://www.dragon-mania-legends.wiki/wiki/Housed) | Element buildings remain movable with levels and health benefits. Each habitat houses 1–3 matching residents. See [Homes and harvests](HABITATS-AND-FARMS.md) for farm and feeding rules. |

## Art direction and implementation

Use the [art guide](ART-DIRECTION.md) for silhouettes, readable forms, upper-left lighting, contact shadows and fixed camera angle. The original continuous meadow has been replaced by three distinct coastlines. A carved stone dragon and waterfalls mark Tidehaven, an amber volcanic plateau marks Cinder Ridge and a flowering crystal grove marks Petal Bay. The grid is visible only during editing. The atlas is drawn at 1536 × 1024, with a separate transparent sprite sheet for items and shop illustrations.

Land data and transactions live in docs/land.mjs. The row spans follow the illustration, with 40 × 32 artwork units per cell. Prices and flags are in BALANCE.land. Keep the save version and stable item indices. The first nine indices preserve old buildings, levels and relative locations. New positions snap to land. Old cleared fields stay clear. The three new obstacles on the starting island are outside the legacy footprints. Camera position and unfinished previews are session-only.

Run npm test and npm run island. Verify portrait and landscape, inventory, placement on each expansion, offline reload and movement without a balance change. On devices without WebGL, the same editor and terrain remain available without the real-time dragon and water effects.

## Living Tidehaven

Tap the weather below the island name to cycle Sunshine, Rain and Twilight. The preference is local to the device. Choose Close-up from a habitat or farm to see its details on the island, then center the camera for an overview.

Each upgradeable building has three visual tiers. Farms also depict planting, growing and harvesting states. Occupied habitats use a ground composite while rigs walk and fly in front. During editing, the original movable sprites and grid take over. Compact views use occupancy counts to avoid overlapping names. Stepping stones and grass are noninteractive and never reserve space.

WebGL devices animate the inhabitants with the existing armature. A static fallback positions portraits at the same homes. Reduced motion freezes the scene and weather particles. Run qa/island-visual.cjs with the same Playwright environment as qa/mobile.cjs. Compare the resulting images at normal zoom, in the editor, and in Close-up.

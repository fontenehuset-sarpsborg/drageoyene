# Dragon Isles Graphics Lab

## Graphics Lab 2.0 · Suncrest Cove

[Open the new island](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/cove/) · [Art direction](ART-DIRECTION.md)

**Recommendation.** Keep one 3D source for every island object and use the fixed 32° orthographic camera for play. Try **Mix** first for crowded islands. It preserves continuous motion on the featured dragon while cutting the cost of drawing the rest. Use full 3D when inspecting a model or when several dragons need smooth simultaneous motion. Keep Sprites as the fallback. Verify on physical phones before changing the main game.

### Try it on a phone

1. Select 1, 6 or 12 dragons. Change the featured species with the arrow beside its name. Compare Embertail (Fire Bruiser), Reedwing (Water Healer), Mossback (Nature Tank) and Galespark (Storm Assassin) in Idle, Walk, Flight and Strike. Watch the feet, wing tips and mouth.
2. Tap a model or the portrait to inspect it. Drag a live model to turn it. Pinch to zoom and tap the sea to return. Cycle **Buildings** to compare the Sunmill, Ember Den and Pearl Spire across all three levels. Inspect the Voyager’s chest and Moonstone egg.
3. Switch modes while watching the same subject. **3D** renders all models live. **Mix** layers a live featured dragon over pre-rendered surroundings and renders inspected objects live. **Sprites** uses pre-rendered views throughout. Rotation needs a live model. Fresh visits try 3D. iOS reloads start on Sprites. Without WebGL 2, the scene runs on Sprites alone.
4. Open the bar chart and choose **Compare performance**. Leave the page visible and in the same orientation for about 36 seconds. Each load runs each available mode with level-three buildings, one second of warm-up and three seconds of idle animation. Sprites alone takes about 12 seconds. Tap Stop to cancel. Switching tabs or resizing also ends the run. The previous view and motion setting return after the test. Expand **Frame timing** for the 95th percentile of the frame intervals.

### What the tests showed

Medians of three consecutive runs in headless Chromium with SwiftShader, 844 × 390, device scale factor 1. Each cell gives redraws per second and the median P95 frame interval in milliseconds. The software renderer shares host resources. These measurements describe a short idle scene and cannot predict phone GPU, battery or sustained thermal performance.

| View | 1 dragon | 6 dragons | 12 dragons |
|---|---:|---:|---:|
| Live 3D | 22.9 / 50 ms | 17.6 / 67 ms | 14.0 / 83 ms |
| Mix | 55.3 / 33 ms | 59.0 / 17 ms | 53.4 / 33 ms |
| Sprites | 60.0 / 17 ms | 60.0 / 17 ms | 60.0 / 17 ms |

A later check of the compact results panel on the same host under high load returned 1.6, 3.6 and 60.0 FPS at twelve dragons for 3D, Mix and Sprites respectively. The host reported a one-minute load above 30 with nine CPUs available. This separate check illustrates the variability of software WebGL. Keep Sprites usable when both live paths struggle.

At 12 dragons, Mix redrew the scene about 3.8 times as often as full 3D in the initial three-run series. Sprites reach the refresh ceiling here, but each baked motion still cycles through eight distinct poses. Look at a close-up wing beat before choosing on FPS alone.

Chromium and WebKit passed touch and layout checks at six viewport sizes, including offline reload, a WebGL-disabled path, inspection, motion, building tiers and unchanged local saves. Chromium also exercised loss of the WebGL context. In the idle sprite layout check the worst covered silhouette measured 3.1% with six dragons and 10.2% with twelve. This check measures dragon against dragon. Moving wings, buildings and live meshes need separate visual inspection.

**Next device check.** On an iPhone and a mid-range Android phone, record device, browser, orientation, resolution and three runs. Exercise zoom, switching, Flight and Strike on the twelve-dragon island for ten minutes, then repeat. Compare P95 before and after warming up, check temperature and power use, and reload in airplane mode after the first online visit. No telemetry or game save is used. The separate offline cache fills only after visiting this lab.

### Rebuild and verify

Use the repository dependencies and install Playwright with its browser binaries for the bake and mobile checks. Set `CHROMIUM_PATH` or `WEBKIT_PATH` if using compatible local executables.

```sh
npm ci
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium webkit
npm run cove
npm run cove:bake
node --test qa/lab.test.mjs qa/cove.test.mjs
node qa/cove-mobile.cjs
QA_BROWSER=webkit node qa/cove-mobile.cjs
```

`npm run cove` builds the live renderer. The bake command also builds it, renders 128 poses, checks sheet bounds and exports jaw anchors, nine building variants and two land surfaces, including the two treasures on the main island. The seven WebP sheets total about 1.4 MB. Bump the cache version in `docs/lab/cove/sw.js` after asset changes. The original lab and the game retain separate caches.

## Original lab · Sunrise Cay

[Open Sunrise Cay](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/) · [Download Embertail.glb](../docs/lab/Embertail.glb) · [Art direction](ART-DIRECTION.md)

The lab is a separate preview. Open the adult Embertail study from its Dragon Book profile at any level. It never reads or writes a player save. Use the back arrow to return to the island.

## Try the comparison

1. Start in **3D** and drag to orbit. Tap Embertail, then drag to inspect the horns, wing joints and flame tail. Tap the selected name or the frame icon to reset. Pinch or use the mouse wheel to zoom. Keyboard controls on the stage include the arrows, plus, minus and Home.
2. Tap **Walk**, **Flight** and **Strike**. Check foot contact, the arc of the wings and the fire starting at the moving jaw. Strike returns to idle. Sound is optional. Reduced motion starts from the system preference and uses held poses.
3. Change the **Ember Den** level with the arrows. Look for the volcano, paired torches and crown. Tap the name to inspect and turn the building.
4. Switch to **2.5D**. It uses an orthographic view of the same models with studio lighting. Zoom, tier selection, focus and all four motions still work. Free rotation requires 3D. Devices without WebGL 2 open directly in 2.5D. On iPhone and iPad, page reloads start from the 2.5D assets to avoid allocating a second GPU context during the transition. Tap **3D** to resume free rotation.
5. The split frame icon compares the original adult portrait and the selected building with new renders. The bar chart opens frame rate, motion, sound and model export controls. The FPS readout measures scene redraws. Each animation sheet has a separate pose cadence.

## Art and export

Embertail preserves the Fire Bruiser silhouette with a wide chest, heavy front feet, swept horns, orange wings and a curling flame. All three tiers use a shared basalt doorway, red banners, gold and a glowing hearth. Warm light from the upper left and a cool underside tie both subjects to the planted shore. The background is an original illustrated lagoon. The island, foliage, building and dragon are geometry.

- Source in [src/lab](../src/lab) uses the existing Three.js dependency. The live renderer shades per vertex. The browser bake uses the full studio lights and a directional shadow map. The foreshore follows the waterline at y = −0.72.
- [motion.mjs](../docs/lab/motion.mjs) sets the clip timing, frame counts, camera projection and placement. The browser renders each pose into a transparent cell and saves jaw coordinates. The online reference sheets use the same sprite rectangles as the game. Keep a transparent margin around every sampled pose.
- The glTF binary contains a single skinned mesh with 18,807 vertices, 31,530 triangles, 19 editable bones and four named clips. In Blender use **File → Import → glTF 2.0** and Material Preview. Select the armature and choose Idle, Walk, Flight or Strike in the Action Editor. The flight clip includes lift. The travel path and fire particles belong to the game.
- The offline exporter creates a fresh model from source. The direct GLB download is the same model and stays out of the offline cache. The lab has its own worker and a separate cache of about 3.44 MB. The main game never requests these files on a normal island visit.
- Run `npm ci` and `npm run lab` to compile the preview and exporter. With Playwright and Chromium available, use `npm run lab:bake` to regenerate all sheets, anchors, reference crops and the GLB. Bump the lab cache name after asset changes. The parent cache only changes when a game file changes.
- Run `npm run studio` and `node qa/lab-mobile.cjs`. Use `QA_BROWSER=webkit` for the WebKit pass. The separate iOS Safari workflow opens the game and lab and reloads each after blocking their respective assets.

## Measurements and next decision

Local Chromium 158 with SwiftShader, 844 × 390 mobile viewport at DPR 1. Three alternating fresh contexts per mode, a 1.1 second warmup and five seconds of idle motion per sample. The worker and external requests were blocked for first-view comparisons. Byte counts are before transport compression. The normal island includes gameplay and more assets, so the size figures compare first views rather than equivalent content.

| View | Median scene redraws/s | First scene request set | Draws per scene |
| --- | ---: | ---: | ---: |
| Existing island | 28.3 | 3.98 MB | 12 WebGL calls |
| Lab 3D | 28.3 | 0.77 MB | 32 WebGL calls |
| Lab 2.5D | 58.5 | 0.72 MB | 2 image draws plus effects |

The first full-lighting prototype measured 5.9 redraws/s at the median. The lighter shader improved that result. The 2.5D idle clip contains 16 poses over three seconds. Walk, Flight and Strike sample 16, 20 and 24 poses respectively. Their four sheets total about 1.42 MB. A hundred similar sets would approach 142 MB before age variants. Load sheets by species and active motion and evict unused ones.

For a crowded island, keep 2.5D as the working option. Reserve live 3D for close inspection and a few focal characters. Verify thermals, battery, frame pacing and memory on physical phones with a populated island before changing the main renderer. These measurements cover one dragon and one building in an emulator.

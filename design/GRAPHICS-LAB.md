# Dragon Isles Graphics Lab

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

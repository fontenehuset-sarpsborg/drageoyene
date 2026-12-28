---
name: dragon-rigging
description: Give a finished Dragon Isles dragon mesh a skeleton, weights, sockets and animation clips with headless Blender, then check it and show it in the Playground. Use when rigging or re-rigging a dragon, adding or changing an animation, making landmarks for a new body, or fixing holes, stretching, sliding feet or a dragon that moves wrongly.
metadata:
  status: experimental
  area: dragons
  triggers: "haleflamme, halefeste, halespiss, festepunkt, tail, flame, slukking, flight, hover, glide, takeoff, flyging, fly, flystart, svev, landing, vingeslag, young, juvenile, adult, voksen, vekst, growth, aldersstadium, kroppsspråk, rigg, skjelett, bein, beina, beinet, animasjon, animer, beveg, gange, løping, løpe, hopp, føtte, foten, glir, hull i, folde, vinge, wing, klipp, blender, landemerke, vekter, munn, munnen, munnhule, bitt, kjeve, blunk, øyelokk, bryn, øyenbryn, ansikt, blikk, teeth, expression, portrait, baby, ungdrage, playground, rig, rigge, rigging, skeleton, bone, bones, animat, clip, clips, walk, walking, sliding, feet, jaw, blink, eyelid, glb"
  docs: "production/docs/DRAGON_PRODUCTION_STANDARD.md production/docs/ASSET_STANDARD.md production/docs/DRAGON_FACTORY.md production/docs/CLASSIC_EVOLUTION.md"
  norsk: "Gi en drage skjelett og bevegelser, kontrollere filen og vise den i Playground."
  evidence: "Classic, Titan and Strider rigged with one set of clips in 10 to 15 seconds each. An independent run gave identical files."
  limits: "Tested on four-legged winged bodies. Classic v8 has a jaw and flight. Baby and Juvenile v3 keep the six grounded clips and add five flight clips. Mid-beat interrupts and mobile cost remain untested. Strider v2 still has wing collisions."
  evaluated: "2026-12-27"
---

# Rigging a dragon

Follow [Dragon Production Standard](../../../production/docs/DRAGON_PRODUCTION_STANDARD.md). Check the owner's exact Asset Pipeline decision before deriving a different asset. Growth 2.14 is one private v8 viewed three ways. Give new age bodies their own joint measurements, contact checks and attachment tests.

Run everything from `production/`. The originals are in `files/` in the private repository `fontenehuset-sarpsborg/dragon-isles-references`. The file is named after its fingerprint, and `source.sha256` in `data/assets.json` says which one belongs to which dragon.

```
pip install --require-hashes --only-binary=:all: -r requirements-blender.txt
python tools/blender/rig.py <original.fbx> data/rigs/<body>.json private/rigged --pictures --texture 2048
npm run assets -- private/rigged
npm run playground -- private/rigged private/playground.html
```

This 2K trial preserves the private source. Compare against 1K at the same camera settings before choosing a mobile budget. Each export uses `architecture-stage-variant` for the GLB, report and pose pictures. Keep different ages together and revisions in separate folders. The Playground takes optional `id=Title` arguments. Old `architecture=Title` arguments still select the adult base. Check the wing root and mane in motion even when the file passes all structural checks.

For repaired wing roots, export a separate candidate with `--collar` and run `python tools/blender/compare_collar.py original.glb candidate.glb`. Inspect the top of the wing beat and the bite as well as the midpoint. Keep the three-attempt count in NOW.md. A shader blink is calibrated by GLB hash in `data/eyelids.json`. Check both viewers after a new export.

## A new body

1. Render it from the side and the front with a grid of half units. Length is 6, snout towards +X, ground at 0.
2. Copy the landmark file of the closest body in `data/rigs/` and move the points. Joints lie in the middle of the limb, not on the skin. Only the left side is written.
3. Run it. `bones_inside` was 1.00 for all three good ones and 0.40 for one that was turned around.
4. **Look at every picture.** Titan once had a hole in its neck while every test was green.

## A new face

Follow the [age and expression checklist](../../../production/docs/CLASSIC_EVOLUTION.md#oppskrift-for-neste-drage) before copying any parameters. Inspect the palate, brow islands and iris seams. Keep jaw, brow shapes and reaction timing in the GLB. Calibrate the eye profile and portraitFrame for the exact export. Test manual blinking, seek, neutral reset and full-body readability in the viewer. The private archive includes a verified rebuild of the two Classic faces.

## Flight

Use the [flight checklist](../../../production/docs/CLASSIC_EVOLUTION.md#flyoppskrift-for-neste-drage) and the private Classic Evolution 3.0 recipe. Keep timing in common where possible. Fit the wing paths to each body. Inspect both membranes, the strip between roots, head and leg clearance, foot slip, transition speeds and all 18 joins on the exported clips. Verify the previous clips and eye profile, then compare at small scale with an independent reviewer.

## Living tails

Use the [socket checklist](../../../production/docs/CLASSIC_EVOLUTION.md#halefeste-for-neste-drage). Measure the anchor and the deepest point of the moving part independently at maximum size. Bind each profile to the exact export. Check the bare tip, untouched source, wing clearance and actual lethal versus surviving hits. Compare the whole silhouette with a close view of the underside.

## A clip

- Clips live in `tools/blender/motion.py`. They are turns about world directions, measured in leg lengths. Share the motion, calibrate the joints for each body and verify each transition. Keep body-specific dimensions in data.
- Feet are placed by goals. Move the goal, never the leg bones.
- A repeating clip ends exactly where it began. A blow sets the share of the clip where it lands.
- Try a clip on all bodies in the family, and watch it move in the Playground at slow speed. One picture hides sliding feet.

## A new kind of bone

A jaw, a membrane or a second neck touches five places: the points in `data/rigs/`, `skeleton()` and `weigh()` in `rig.py`, a module in `src/dragons/families.ts` so the check demands it, a clip in `motion.py`, and `production/docs/ASSET_STANDARD.md`. Make it a module of its own, so bodies without it still pass.

## When it looks wrong

| You see | It is |
| --- | --- |
| Mane stretched out to the wing | They grew together in the mesh. The tool cuts a few faces between them. If it is many, the mesh needs more air there. |
| Black, bright or see-through patch | Inspect the texture seams and cut faces in `close()` in `rig.py`. A closed surface can still look torn. |
| Tail in the ground | `lowest` in the report. Lift the tail in the clip. |
| A jerk when a clip starts over | The clip does not start at time 0, or `loopGap` is not 0. |
| A flash of the resting shape after an attack | The player let go of the last pose. `clampWhenFinished` must be on for clips that play once. |

## Before you say it is done

Replay the exact export and compare it with the previous revision in matched side and three-quarter views. Separate viewer-only effects and shape keys from clips in the delivered file. Record new evidence in `knowledge/lessons.json`, update the relevant step of the shared standard when justified and run `npm run skills -- --write`. Repeat `npm run brief -- "<task>"` to check that the finding reaches the next session.

`npm run check` and `npm run assets` are green, you have seen all pictures and every clip, and an independent reviewer has checked the exported file against the concept sheet and any previous version. Record the AI decision and evidence for this exact file. Respect owner overrides. Follow the three-attempt rule in `AGENTS.md`. Add `--manifest data/assets.json` only for files that are to be kept, and store those in the private repository.

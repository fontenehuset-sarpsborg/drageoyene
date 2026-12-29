---
name: dragon-references
description: Design, model, compare and refine Dragon Isles dragons. Use when creating references or meshes, revising an existing model, checking silhouettes, parts, textures or LODs, or working with the concept sheet, Tripo or credits.
metadata:
  status: experimental
  area: dragons
  triggers: "modellering, modellere, modellér, modeller en, modeller drage, modeller drake, lag en drake, modelling, modeling, samme modell, forbedre modellen, dragemodell, ny drake, forbedre draken, videreutvikle modellen, 3d skulpt, skulpter, sculpt, retopolog, lod, side view, front view, back view, rear view, profile view, three quarter view, 3 4 view, sideprofil, sidevisning, skråvisning, skråbilde, skrått forfra, trekvart, rett fra siden, sett fra siden, rett forfra, rett bakfra, fire visninger, fire vinkler, multiview, multi view, silhuett, character model, head shape, modell av, drageproduksjon, dragon production, produksjonsstandard, stilark, concept sheet, evolution concept, species creator, dragedel, delbibliotek, lag deler, bytt deler, nye deler, dragon parts, tekstur, texture, tail tip, referanse, dragebilde, bilde av classic, bilder av classic, bilder av en drage, bilde av en drage, bilde av drage, 3d prosess, 3d model, aldersmodell, lag en drage, bygg en drage, lag drager, tegn en drage, classic evolution, draw a dragon, make a dragon, design a dragon, dragon design, create a dragon, build a dragon, model a dragon, konseptark, i stil, stilen, tegn, tripo, ny 3d, nye 3d, new 3d, meshy, kreditt, generer, ny drage, nye drager, ny kropp, ny modell, nye modeller, ny wyvern, ny serpent, ny sprite, ny arkitektur, nye vinger, nytt hode, hode, horn, øye, øyne, blikk, eye, design av drage, designe drage, design en drage, reference, concept, new dragon, new model, generate"
  docs: "production/docs/DRAGON_PRODUCTION_STANDARD.md production/docs/DESIGN_BIBLE.md production/docs/DRAGON_FACTORY.md"
  norsk: "Lage referansebilder av en drage, få en uavhengig vurdering og gjøre dem om til en 3D-modell."
  evidence: "Classic, Titan v2 and Strider, 25 December 2026. The first round was rejected as too far from the sheet, the second was approved."
  limits: "Proven on four-legged dragons with closed mouths. Open mouth and spread wings are not tried."
  evaluated: "2026-12-25"
---

# References and models

Follow [Dragon Production Standard](../../../production/docs/DRAGON_PRODUCTION_STANDARD.md) at the start of dragon work. Compare Baby, Young and Adult together before preparing individual views. An independent review is an AI assessment. Before another asset can build on this one, check the current owner decision for the exact version and content in Asset Pipeline. Confirm any paid scope and price with the owner separately.

Run `npm run brief -- "<task>"` in `production/`. Apply the standard's modelling checks to the current revision. Compare one change at a time against the preserved original. At handover record new evidence in `production/knowledge/lessons.json`, update the affected step if justified, then run `npm run skills -- --write` and `npm run check` in `production/`.

## 1. Look before you draw

All paths and commands here are from the root of the repository.

Open `docs/lab/ember/concept.webp` and keep it beside your work all the time. The first round failed because it was drawn from a description of the sheet. Red is Classic, green is Titan, purple is Strider, blue is a dress for Strider.

Write down the ten largest differences between the sheet and your picture. Fix the outline first, then head and face, then parts, then surface.

## 2. What the pictures must show

- Front, left, back and right at 90° intervals. Same pose, scale, 1024 px, plain ground, orthographic camera. Inspect the actual views and confirm the side convention of the destination. Keep three-quarter views separately for depth, expression and gameplay checks.
- All feet flat on the ground, legs apart, tail stretched out. A serpent lies straight. The bones make the coil.
- Wings half open and clear of the body. Air between mane, horns and wing root. On Titan and Strider they had grown together, and it cost 141 and 248 cut faces.
- Keep the mouth seam readable and eyes large and facing forward. Try a small opening as a separate experiment before making it standard.
- Even light. No painted shadows or many-coloured fades, since the same body gets other colours later.
- Parts that will be swapped are drawn alone as well. Wings cut out of a finished dragon got ragged edges.

Put your picture and the sheet side by side at the same angle. Let somebody who has not seen it made compare them. Record the independent verdict on these four views and keep the comparison available for the owner. Respect any owner objection. An approved reference set does not authorize spending.

## 3. Generate, only after a yes to the price

All new 3D models start in Tripo. Wait if Tripo is unavailable. Verify the exact reference version and contents against a current owner response in Asset Pipeline. Check separate approval of the paid step. Keep edits to Tripo originals and technical tests distinct from new model generation under step 3 of the shared standard.

Use the connected Tripo Studio MCP account first. A signed-out browser says nothing about connector access. Follow [step 3](../../../production/docs/DRAGON_PRODUCTION_STANDARD.md#3-velg-råmodell) for cost verification, duplicate checks and recovery. Keep the same private idempotency key for a single intent. Resume an uncertain submission by task ID or by key. A download failure never calls for a second generation.

- Always from the four pictures. Text alone gave the first Titan the wrong body and dull colours. Words like stone and sandstone made it grey.
- Use Classic 2.3 as a starting point for a new Classic candidate. Smart Mesh, Game Mode and a 4K texture master. Verify available combinations, export format, plan terms and quoted total for the actual job. No charge is authorized by a reference review.
- Count actual quads and triangles in the source before conversion. Inspect both bare wing membranes for holes and check the fit at the shoulder. Compare against the previous version at the same size and angle with and without paint.

## 4. Bring it home the same day

1. Prefer FBX with embedded textures for inspection. Keep the original private. Test a separate GLB in the actual viewer.
2. Put it in front of the owner: `node studio/development-center/deliver.mjs <private clone> < order.json`, then push the private repository. The fields are listed at the top of the script.
3. The download address is a secret for as long as it lasts, about a day. Never print, log or commit it.
4. Try the existing export through the authorized download path. If the file server refuses access, respect that boundary and offer the owner the private delivery. Renew a link with the existing export ID.

Next: `dragon-rigging`.

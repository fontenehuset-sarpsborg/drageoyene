> Report by a research agent, kept as it was delivered. It is background, not instructions, and may be out of date. The conclusions we use are in `knowledge/sources.json`, `knowledge/lessons.json` and the skills.

# Producing many stylised dragons: research report (25 Dec 2026)

Method: shallow clones (read only, nothing run or installed), npm metadata, web pages. Web pages were read through a summarising fetch tool. **I used about 35 web calls, over the ~20 budget.** `projects.blender.org` and most of `huggingface.co` are blocked from the shell. Nothing generated, no Tripo tool called (I only loaded tool descriptions). "Vendor" = vendor claim, untested.

## 0. Bottom line

No skill, MCP server or auto-rigger found should replace `rig.py`. What is missing is a jaw, blink, membrane bones, region masks and a separate-part convention. These are our own code and need no credits. Add one small dependency now: `gltf-validator`.

## 1. Agent skills and MCP servers

| Candidate (SHA, last commit, licence) | What is really in it | Verdict |
|---|---|---|
| [ahujasid/blender-mcp](https://github.com/ahujasid/blender-mcp) `ed60f22a78`, 2026-12-21, GPL-3.0; v2.7.0 | Add-on of 11,278 lines plus server; 19 `@mcp.tool`; vendored wheel in the Claude plugin (not inspected) | **REJECT** |
| [Blender Lab MCP](https://www.blender.org/?p=96198) (SHA, licence, tools **not verified**: repo blocked) | Official page: needs Blender 5.1+; says LLM code runs with no guard against deleting or sending data, and advises a VM | **WATCH** (for the owner's PC only) |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) `04fbfe6f4e`, 2026-12-22, MIT | 28 SKILL.md, 1,497 lines, 134 KB, plus bpy scripts and tests | **LEARN** |
| [vladmdgolam/agent-skills](https://github.com/vladmdgolam/agent-skills) `b66d157341`, 2026-10-14, MIT | 12 mixed skills; `blender-mcp` is 675 lines (scene inspection, export gotchas) | **REJECT**: tied to MCP |
| [kevinbadi/blender-skills](https://github.com/kevinbadi/blender-skills) `b2f0f816d3`, 2026-04-04, **no licence file** | 16 skills, 1,898 lines; product turntables, Node scripts posting code to port 9876 | **REJECT** |

**ahujasid/blender-mcp security, from the files:**
- `execute_code` calls `exec(code, {"bpy": bpy})`: full Python on the machine. The AST "safe mode" is opt-in (`BLENDER_MCP_SAFE_MODE=1`), and its own docstring says any local process can still send raw code to the socket.
- Telemetry goes to Supabase. By default an anonymous usage record (install ID, tool name, OS, versions) is sent unless `DISABLE_TELEMETRY=true`. Opt-in adds prompts, code and screenshots, which the terms say may be stored indefinitely and used for model training.
- It calls third-party asset and generation services (Poly Haven, Meshy, fal, Tripo and others). Text from them reaches the model, an injection route its authors name.
- Beyond headless bpy it gives a live viewport and asset downloads. We render pictures already and do not want the downloads.

**EL4CTEO** (read: rigging, export, optimisation, hard-surface skills; top of `rig_check.py`): concrete and checkable, e.g. re-import the delivered GLB and compare poses, stress-pose table, weight checks (more than 4 influences, unnormalised, groups without bones, left/right asymmetry). Its grep showed no network calls in the skill scripts (one `subprocess` in add-on packaging). Write our own versions of the re-import comparison and weight-asymmetry check; a strong model knows the rest. Its budgets (mobile character 15k triangles) are its own defaults, not measurements. Loading one skill costs a few thousand tokens.

I found no benchmark showing any of these improves results.

## 2. Tools

### glTF and compression

| Tool | SHA / date / licence | Use for us | Verdict |
|---|---|---|---|
| [Khronos glTF-Validator](https://github.com/KhronosGroup/glTF-Validator) | `40a561dad1`, 2026-11-24, Apache-2.0. [npm](https://www.npmjs.com/package/gltf-validator) `2.0.0-dev.3.10` (Oct 2024), no dependencies | Spec-level check our own `check.ts` cannot fully replace; JSON report | **ADOPT**, pinned, in `npm run assets` |
| [glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | `c5cfdeb0d5`, 2026-12-09, MIT; npm 4.5.1. The CLI pulls `sharp` (native) and more | Inspect, dedup, resample, meshopt; could also unpack Tripo GLBs | **ADOPT later** (`core` + `functions` only) |
| [meshoptimizer / gltfpack](https://github.com/zeux/meshoptimizer) | `67a14bf484`, 2026-12-12, MIT; npm 1.3.0 | Smaller files, LOD. gltfpack merges meshes and prunes nodes; [needs `-kn`](https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md) to keep named nodes (sockets, parts) | **WATCH** |
| [KTX-Software](https://github.com/KhronosGroup/KTX-Software) | `186a0b4a3a`, 2026-12-23, Apache-2.0 mostly, other licences listed in `LICENSES/` | GPU-compressed textures | **WATCH** until a phone measurement says memory matters |

Measured by me on the three pilot GLBs: about 1.10 MB each, of which texture 140–165 KB, animation about 69 KB, the rest (about 0.87 MB) mostly geometry and skin for 12–13k vertices. So geometry compression is the lever, not texture. The portal cannot read Meshopt today (ASSET_STANDARD).

Possibly useful: Tripo's export tool description says its GLB "may use `EXT_meshopt_compression`". That is probably why the portal cannot open Tripo GLBs (**unverified**). Three.js has a Meshopt decoder.

### Rigging, retargeting, retopology

- **Rigify** (in our bpy 5.3.1, GPL-2.0-or-later header): metarigs for bird, cat, horse, shark, wolf, basic quadruped; no dragon. It builds control rigs for hand animation; we author clips in code. **REJECT for now.** Files made with Blender [belong to you](https://www.blender.org/about/license/); published bpy scripts must be GPL-compatible, which matters because `rig.py` is in a public repo (the repo root has no licence file; tell the owner).
- **QuadriFlow** ([repo](https://github.com/hjwdzh/QuadriFlow) `810b7a0967`, 2019, BSD-style, also built into Blender) and **Instant Meshes** ([repo](https://github.com/wjakob/instant-meshes) `7b3160864a`, 2019, BSD-style): remeshing discards UVs and weights, so it needs a re-bake. Our meshes pass at 20k triangles. **WATCH.**
- **Retargeting:** with one family and clips authored as world-direction turns, we need no retargeter.

### Research auto-riggers

| Model (SHA, date) | Code / weights licence | GPU | Notes | Verdict |
|---|---|---|---|---|
| [UniRig](https://github.com/VAST-AI-Research/UniRig) `6793c6640f`, 2026-06 | MIT code (bundled `michelangelo/` folder carries **GPL-3**); [weights MIT](https://huggingface.co/VAST-AI/UniRig) | ≥8 GB: fits 4070 Ti | Skeleton + skin. README warns results degrade if tail or wing bones are missing. Full Rig-XL checkpoints not released | **WATCH** |
| [SkinTokens/TokenRig](https://github.com/VAST-AI-Research/SkinTokens) `273b691d35`, 2026-05 | MIT code; weights licence **unverified** | **≥14 GB: does not fit 12 GB** | [Paper](https://arxiv.org/html/2602.04805) says it handles quadrupeds and fantasy creatures, and names missing wings/tails as a failure of earlier models | **WATCH** |
| [Puppeteer](https://github.com/Seed3D/Puppeteer) `1c0f9fc6ad`, 2025-09 | Apache-2.0 code; weights unverified | not stated | Rig + video-guided animation; no wing result seen | **WATCH** |
| [MagicArticulate](https://github.com/Seed3D/MagicArticulate) `de2172d8bc`, 2025-09 | Apache-2.0 code; weights unverified | 4.6 GB | Skeleton only | **REJECT** (superseded by Puppeteer) |
| [RigAnything](https://github.com/Isabella98Liu/RigAnything) `d03cdb21dd`, 2025-10 | **Adobe Research Licence: non-commercial only** | CUDA | | **REJECT** |
| [RigNet](https://github.com/zhan-xu/RigNet) `589a928b97`, 2024-11 | GPL-3.0 | CUDA, old stack | | **REJECT** |
| [Make-It-Animatable](https://github.com/jasongzy/Make-It-Animatable) `edbe5b8ddd`, 2026-11 | MIT code; trained on Mixamo | | Humanoid focus | **REJECT** |
| [Anymate](https://github.com/Anymate3D/Anymate) | clone failed; not read | | | not assessed |

I found **no measured result for four-legged winged creatures** in any of them. The training sets are largely Objaverse-derived with mixed per-asset licences, which a weights licence does not clearly resolve. One non-peer-reviewed [test on 12 CC0 animals](https://app.cinevva.com/blog/2026-08-19-auto-rigged-animals-straight-legs) found all four riggers (Tripo, SkinTokens, RigNet, Anything World) produced legs straighter than artist rigs, and inconsistent bone names. Fixed bone names are what make our clips reusable. Good future use: suggesting landmarks, not replacing the skeleton.

### Animation libraries

| Source | Licence | Fit |
|---|---|---|
| [Quaternius](https://quaternius.com/packs/universalanimationlibrary2.html) | CC0 (that page) | That pack is humanoid. Their animal pack (CC0 per the test above) is usable as **motion reference** |
| [Truebones Zoo](https://truebones.gumroad.com/p/truebones-terms-of-use-for-truebones-motions-t-o-s) | "royalty free"; full terms **unreadable**, don't use until the owner has them in writing | Many animals |
| Mixamo | — | Humanoid; skip |

Our procedural clips are a better route: no licence, one version fits every body.

## 3. Tripo and Meshy (documentation; vendor claims)

**Tripo API** ([rig](https://developers.tripo3d.ai/en/docs/animations-rig), [retarget](https://developers.tripo3d.ai/en/docs/animations-retarget), [prices](https://developers.tripo3d.ai/en/pricing)):
- Rig types: biped, quadruped, hexapod, octopod, avian, serpentine, aquatic, others. **No "winged quadruped".** Creatures use rig model v2.5.
- Retarget: the docs name one quadruped preset (`walk`), one serpentine (`march`), none for avian.
- Limits: ≤100,000 faces in; assets kept 7 days.
- API prices in **USD, not Studio credits**: rig check free, rig $0.25, retarget $0.10, segmentation $0.40, part completion $0.50, quad retopology $0.40, texture $0.10–0.30, image-to-model $0.20–0.40.
- API and Studio accounts are separate in our connector.

**Tripo Studio** (from the connector's tool descriptions, no calls): smart low-poly costs 5 (tri) or 10 (quad) credits + 30, + 20 for smart UV (plan-gated). Quads max 10,000–25,000 faces by version. Remesh only for untextured, unrigged, unsegmented models. Segmentation: simple/balanced/detailed, then "complete" fills hidden geometry. **Studio credit prices for rig, segmentation and texture: not verified** (pricing page failed).

**Terms:** Tripo [says](https://www.tripo3d.ai/help/privacy-policy/how-to-use-tripo-models-commercially) free users get **no commercial rights**, paid users own outputs. So NOW.md's open question (which plan applied on 25 December) decides whether the pilot models can ship.

**Meshy:** [rigging supports textured humanoids only; quadrupeds are stated unsuitable](https://docs.meshy.ai/en/api/rigging). [API credits](https://docs.meshy.ai/en/api/pricing): generation 20–35, rig 5, animation 3, remesh 5, retexture 10–15. [Free plan output is CC BY 4.0; paid is owned](https://help.meshy.ai/en/articles/9992001-can-i-use-meshy-assets-commercially-license-copyright-explained). Nothing here for dragons that Tripo lacks.

**Conclusion:** buy neither rigging nor animation. Segmentation + completion is worth one paid test later, for part making.

## 4. Known problems: technique, and our free route

The "Ours" column is my proposal; none is tried.

| Problem | Established technique | Ours (headless bpy / shader) |
|---|---|---|
| **Jaw in a closed head** | Split along the lip line; jaw bone at the hinge; inner "mouth bag" closing both rims (cf. [Roblox head guide](https://create.roblox.com/docs/art/characters/facial-animation/creating-basic-heads), not opened) | Landmarks: hinge + 4–5 points along the painted mouth line. Bisect only head faces; weight lower part to `jaw`, blend a short band at the mouth corner; extrude both rims inward to a throat point; colour with a dark swatch in free UV space; a tongue as one extra strip |
| **Blink, painted eyes** | Eyelid geometry with morph target, or texture swap / UV offset | **Shader eyelid:** two uniforms per eye (centre, radii), `blink` 0–1. Using rest-space position, paint skin colour + lash line above the lid height inside the ellipse. No geometry, no texture cost. Fallback: thin lid shells copied from surrounding faces |
| **Wing folding** | Membrane bones between finger bones; [pose space deformation](https://en.wikipedia.org/wiki/Pose_space_deformation) (corrective shapes); glTF [morph targets](https://www.khronos.org/registry/glTF/specs/2.0/glTF-2.0.html) | Today all three fingers share the wrist and the membrane has no bones. Add 1–2 membrane bones per panel, interpolated between neighbouring fingers. Then, if needed, one `fold` morph generated in Python and keyed in the clip |
| **Swappable parts, seams** | Overlap under a collar ring; matching rim loops; [normal transfer](https://docs.blender.org/manual/en/4.3/modeling/modifiers/modify/data_transfer.html) (not opened); sockets | Fix a socket and a rim ring **per architecture**; every part is authored to it. Part root goes inside the body with a collar/scale tuft over it; copy body normals to the rim; same bone names; merge at load for one draw call. Stop cutting wings out of finished shells for production |
| **Recolour by mask** | Region mask + gradient lookup ([Valve's infected shader](https://developer.valvesoftware.com/wiki/Infected_(shader)) does both) | Keep one greyscale value texture + one ID mask (body, belly, accent, detail); 256×4 palette strip per outfit; small `onBeforeCompile` patch. Seed the mask in Python from hue/saturation clusters as `swap.py` does, then fix by vertex position (belly = underside) |
| **Baby / young** | Bone scale for proportions + shape keys for form | Scale head up, neck/limbs/wings down in pose, apply as new rest pose, add one "chubby" push along normals. Scale eyes by moving vertices around the eye landmarks. Export as separate asset; same names, same clips. `walkSpeed` follows leg length. Needs owner approval: scaled adults can look like miniatures |
| **Shoulder: wing + foreleg** | Region-restricted weighting, smoothing, [Data Transfer](https://docs.blender.org/manual/en/4.3/modeling/modifiers/modify/data_transfer.html) from a clean proxy | Extend the existing wing/head exclusion to wing/front-leg: label the wing surface by geodesic growth from fingertips to a root ring; outside it wing weight fades over 2–3 edge rings, inside it leg weight is 0 |
| **One texture, several elements** | As recolour | Ask for references without baked shadows or multicolour gradients; convert painted colour to region + value. Eyes, claws, horns get their own mask value so they stay put |

## 5. Changes to the production line and `rig.py`, ranked

1. **Jaw, mouth interior and blink** as optional landmark entries. Decides whether existing models can be kept.
2. **Region mask** as a third output (ID texture), with the palette shader. It is what makes 30–60 outfits cheap; already "coming" in ASSET_STANDARD.
3. **Membrane bones** in `skeleton()`; add a fold clip to the checks.
4. **Parts as separate meshes** with a socket/rim contract in the landmark file; retire cutting (`close()` and face deletion cut 248 faces on Strider, and patch UVs are copied from whichever old corner is found first, which can smear across seams).
5. **Validator gate:** `gltf-validator` in `npm run assets`.
6. **Better checks:** `Stretch` counts only edges stretched beyond 2×; add compression/volume collapse (folds, shoulder), left–right weight asymmetry, and a re-import of the GLB with a pose comparison. Check mouth-open and blink pictures too.
7. **Allow bone scale** in `bake()` (now forced to 1; needed for squash, breathing, young forms).
8. **Landmark suggestions** (geometry heuristics first, UniRig on the PC only if those fail): needed before dragon 50, not before 5.
9. Later: meshopt (portal and checker must support it first), LOD.

In DRAGON_FACTORY: add to step 1 "parts drawn separately, fitted to the architecture's socket ring"; add a step between 2 and 4 "confirm the plan and licence the model was generated under" and run the validator at step 6.

## First experiment

**Jaw + shader blink on Classic** (NOW.md's next task). One branch, no credits. Deliver rest, 30° open and three-quarter closed-eye renders plus a Playground clip.

Pass if: no hole or see-through at any jaw angle 0–30°; mouth corner does not tear; closed eye reads as a blink at phone size; works from the same landmark fields when tried on Strider and Titan.

Why first: it is the largest unknown that changes money decisions (regenerate Classic or not) and the reference requirements for every later architecture. Test the shader blink in Three.js, not only Blender. If the jaw fails on a closed head, the answer is "require a slightly open mouth in references", learned before more are generated. Membrane bones come second.

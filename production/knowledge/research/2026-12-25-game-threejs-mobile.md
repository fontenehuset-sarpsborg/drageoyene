> Report by a research agent, kept as it was delivered. It is background, not instructions, and may be out of date. The conclusions we use are in `knowledge/sources.json`, `knowledge/lessons.json` and the skills.

# Game development, Three.js, mobile performance, testing

Researched 25 December 2026. Nothing downloaded was run, installed or built. "Read" means I opened selected files, not the whole repository. Project paths are relative to `production/`, and line numbers are from commit `9c32383`.

## 1. Skill candidates

### The four names

| Owner's name | What exists | SHA / date / licence file |
|---|---|---|
| Awesome Gamedev Agent Skills | [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | `2edd54a` / 2026-12-21 / Apache-2.0 |
| Three.js Game Skills | [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | `def2d5b` / 2026-12-10 / MIT |
| Awesome 3D Skills | [zhuyansen/awesome-3d-skills](https://github.com/zhuyansen/awesome-3d-skills) is a link list, not skills. [moh4696/open-3d-skills](https://github.com/moh4696/open-3d-skills) has a similar name. | `ea0befb` / 12-25 / CC0; `abb53d2` / 11-30 / MIT |
| Three.js Skills | [cloudai-x/threejs-skills](https://github.com/cloudai-x/threejs-skills). Also [OpenAEC](https://github.com/OpenAEC-Foundation/Three.js-Claude-Skill-Package), [mintdotgg](https://github.com/mintdotgg/mint-threejs-skills) | `9dd1234` / 12-23 / MIT; `6c190f0` / 03-30 / MIT; `567a405` / 12-24 / MIT |

`kndoshn/threejs-skill-plugin` appeared in search, but I could not clone it.

### Evaluation

| Candidate | Contents, context cost | Scripts, network | Quality and value beyond a strong model | Verdict |
|---|---|---|---|---|
| gamedev-skills | 83 `SKILL.md`, 3.3 MB; router 10 KB, typical skill 5-11 KB | Python validators, a local Playwright runner; some skills mention web calls | Read game-feel, rpg, web-game-playtest, gltf-loading. Concrete and dated (glTF skill checked against r187). Game-feel code is mostly for other engines. Its [evals](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/2edd54a/evals/RESULTS.md) are self-run and model-judged, mainly of triggering | **LEARN**: playtest "before → input → after", hit-stop with one owner, reduced shake/flash, RPG balance table that fails a test |
| majidmanzarpour | 10 skills, 1.1 MB; `SKILL.md` 28-130 lines | `install.sh` writes to home skill folders; generators call `openapi.tripo3d.ai` and `api.elevenlabs.io` | Read qa-release, debug-profiler, VFX, visual-test harness. Good test-hook contract and mobile VFX budget (≤20 extra draw calls, unmeasured). Pushes heavy bloom and post | **LEARN**: test hooks, VFX timing and budget. Do not install: paid generators |
| zhuyansen list | 480-line README | none read | A discovery index. Its "SAFE" grades cover README and install steps, not code | **WATCH** |
| moh4696 | 9 skills, 845 lines | Python/Playwright/ffmpeg scripts | 3D websites and video, starter pinned to r169; not game work | **REJECT** |
| cloudai-x | 18 skills, 312 KB; 9-14 KB each | none seen | Read loaders, performance. Targets r188 with exact old → new API notes, useful against stale model knowledge. Would mislead on r180 | **LEARN** now; **ADOPT** pinned `loaders` + `performance` only after upgrading to r188, once spot-checked |
| OpenAEC | 24 skills, about 8k lines | not inspected | "r160+", nine months old; sampled only by size and version | **REJECT** (stale) |
| mintdotgg | router plus Mint suite | `npx` of a remote tarball; Mint service | Tied to a second generation service | **REJECT** |

### Alternatives

| Candidate | Finding | Verdict |
|---|---|---|
| [abagames/agentic-gamedev-skills](https://github.com/abagames/agentic-gamedev-skills) `85d072d`, 12-19, MIT | 7 plugins, about 3,900 lines of `SKILL.md`. The best balance method I read: monotonous against exploratory bot policies, difficulty only from "human-limited" bots, min-max bands for non-deterministic runs. Built for small arcade games; harness reference alone is 30 KB | **LEARN**, the most valuable find |
| [scottstts/Threejs-Awesome-Graphics-Agent-Skills](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) `9384ecd`, 12-04, MIT | 28 graphics `SKILL.md` files. Read VFX and visual-validation: rigorous (clay view, layer isolation, fixed seeds), largely WebGPU/scenery-oriented | **LEARN** validation list; **WATCH** VFX |
| [openai/plugins game-studio](https://github.com/openai/plugins/tree/e9ae26d/plugins/game-studio), 12-23; MIT stated in `plugin.json`, no licence file | 9 skills, 856 lines. Sensible but generic. Natural choice if Codex wants a default | **WATCH** |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) `abc0de7`, 11-09, MIT | 78 skills, many shell hooks, own settings and process. Good rule: report "NOT ASSESSED — NO DATA" instead of a false pass | **REJECT** the framework; keep the rule |
| [transmit-bug/3dskills](https://github.com/transmit-bug/3dskills) `bc64265`, 12-25, MIT | Verification discipline: the executor never validates itself | **REJECT**: `AGENTS.md` already has this |
| [dgreenheck/webgpu-claude-skill](https://github.com/dgreenheck/webgpu-claude-skill) `af2319b`, 04-10, no licence file | TSL/WebGPU guide, 180 KB | **WATCH** |
| [emalorenzo/three-agent-skills](https://github.com/emalorenzo/three-agent-skills) `f950f95`, 01-28, no licence file | Old; only listed | **REJECT** |

I found no skill with measured evidence of better games or combat. For combat and breeding balance, write a short project skill of our own from the LEARN items.

## 2. Three.js: r180 → r188

Latest is **0.188.0, published 2026-12-21** ([npm](https://registry.npmjs.org/three)). From the [migration guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide) (wiki `2883336`):

| Release | What matters here |
|---|---|
| r181 | PBR indirect light and energy conservation changed; rough materials brighter. `KTX2Loader.detectSupportAsync` deprecated |
| r182 | `PCFSoftShadowMap` deprecated (WebGL) |
| r183 | `Clock` deprecated; GLTFLoader gains `KHR_meshopt_compression` ([source](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/loaders/GLTFLoader.js); r180 has only `EXT_`) |
| r185 | `updateWorldMatrix` honours `matrixWorldNeedsUpdate` |
| r186 | `Object3D.dispose()` added |
| r187 | New PMREM; environment-lit materials look slightly different |
| r188 | `HemisphereLight`/`AmbientLight` now add specular to standard materials. Many old passes removed (GTAO, SSAO, SSR, TAA) |

- **SkinnedMesh:** the source diff shows internal changes and previous-frame bone data; I saw no change needed in our code. `SkeletonUtils.clone` is still the way to copy.
- **BatchedMesh:** no skinning support in [r188 source](https://github.com/mrdoob/three.js/blob/r188/src/objects/BatchedMesh.js). Dragons stay one draw call each.
- **WebGPURenderer:** WebGPU ships in [Safari 26 on iOS](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/). Six skinned dragons do not need it, older phones still need WebGL, and custom effects would move to TSL. Stay on `WebGLRenderer`.
- **KTX2/meshopt:** both work in r180 loaders. `docs/ASSET_STANDARD.md` forbids them because the portal cannot show them, a portal limit.

**Upgrade?** Yes, soon, as its own PR in `production/` only; not urgent. Gains: current docs/skills, `KHR_meshopt`, fixes. Cost: the look changes, mainly because of `main.ts:27` (HemisphereLight). It is cheapest **before** the owner approves a look and before screenshot baselines exist. r188 is four days old; I would wait two or three weeks or for a patch. `three` and `@types/three` move together. I did not build or test r188, or check the portal's version needs.

## 3. Mobile performance

### Measured

| Fact | Source |
|---|---|
| Pilot dragons: 19,600-20,000 triangles, 1 draw call, 1024 texture, 1.1 MB. **No phone measurement** | `docs/ASSET_STANDARD.md`, `NOW.md` |
| One asset: 512² PNG 1.5 MB on GPU, KTX2 277 KB, files 118 vs 116 KB | [Khronos artist guide](https://github.com/KhronosGroup/3D-Formats-Guidelines/blob/main/KTXArtistGuide.md) |
| A multi-texture model: 13 MB disk / 96 MB GPU (JPG+PNG) vs 10 / 21 MB (KTX2) | same |
| One Android demo: about 210,000 triangles per frame at about 30 fps; not a general limit | [Android geometry guide](https://developer.android.com/games/optimize/geometry) |
| iOS Low Power Mode caps `requestAnimationFrame` at 30 fps, by design | [WebKit 215745](https://bugs.webkit.org/show_bug.cgi?id=215745) |

### Computed

- 1024² RGBA8 with mipmaps: 5.6 MB per texture, **34 MB for six**. KTX2 at 8 bits/pixel: 8.4 MB; at 4: 4.2 MB.
- Six dragons: 120,000 triangles, 6 draw calls, 246 bones. Shadows would add a pass.
- 41 bones fit a 16×16 float bone texture per skeleton (about 4 KB), so uniform limits are not the constraint ([Skeleton.js](https://github.com/mrdoob/three.js/blob/r180/src/objects/Skeleton.js)).

### Guidance and rules of thumb

- **Triangles/draw calls:** my judgement is that six such dragons are light for a recent phone; fill rate (pixel ratio, transparent VFX, post) is the likelier limit. Unproven until measured. Android advises triangles above about 10 px and halving per LOD level ([guide](https://developer.android.com/games/optimize/geometry)). At full-screen size, do not add LOD yet; add one 8-10k level when many dragons appear small.
- **KTX2 vs JPEG:** JPEG saves download, not GPU memory. ETC1S is small but weak on complex textures; UASTC is higher quality ([Khronos](https://github.com/KhronosGroup/3D-Formats-Guidelines/blob/main/KTXArtistGuide.md)). Keep JPEG for now; revisit with dozens of dragons resident or a memory crash, and compare by eye. MDN warns compressed textures look worse than JPEG ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)).
- **Meshopt:** helps download and storage, not frame rate. Worth a test once the portal can read it; with a 1.1 MB file first find how much is animation.
- **iOS memory:** I found **no published Apple limit for WebGL memory**. Do not invent one. There is no API for video memory; handle `webglcontextlost` ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)). Safari has had a separate 2D canvas cap (384 MB in reports, bug fixed 2023); zeroing canvas size frees them ([WebKit 195325](https://bugs.webkit.org/show_bug.cgi?id=195325)).

## 4. Testing

**Cheapest first**

1. **No GPU (Node):** load the GLB, set the mixer to fixed times, assert bone positions, bounds, feet on ground, loop first = last. Deterministic. Texture decoding may need stubbing; not tried.
2. **Screenshots (Playwright):** rendering varies with OS, hardware, headless mode and more, so compare only against baselines from the same environment; per-pixel `threshold` defaults to 0.2 ([docs](https://playwright.dev/docs/test-snapshots)). Run in CI with `--use-gl=angle --use-angle=swiftshader-webgl --enable-unsafe-swiftshader`; automatic SwiftShader fallback is deprecated, and the flag is for trusted content only ([Chromium](https://chromium.googlesource.com/chromium/src/+/798e59c5275d4131797e8ea2e96e6c6000256b58/docs/gpu/swiftshader.md)).
   - Determinism: fixed viewport, DPR 1, `?state=classic&clip=walk&t=0.4`, `mixer.setTime`, no rAF clock, seeded effects, wait for a "ready" flag.
   - Start with 3-5 pictures and `maxDiffPixelRatio` about 0.01 (my starting guess; tune from repeated runs). Also assert the canvas is not blank.
   - SwiftShader says nothing about phone speed or iOS rendering.
3. **Playtest:** one scripted journey through real taps, plus console and request errors.
4. **Balance:** `src/core` is already pure with seeded randomness, so thousands of fights run headless in `node --test`. Compare "spam one attack", "random legal", "greedy" and a small lookahead; fail if spam wins too often. Vary seeds, report ranges, and set difficulty only from human-limited bots or real play ([abagames method](https://github.com/abagames/agentic-gamedev-skills/blob/85d072d/plugins/one-button-game-builder/skills/evaluating-gameplay-balance/SKILL.md)). "Restricted play", comparing win rates when one side is limited, is a published formal basis ([Jaffe, thesis](https://digital.lib.washington.edu/researchworks/handle/1773/22797); I read only the abstract). Bots find exploits, not fun.

The AAAI paper page refused my fetch (bot protection); I used the university thesis record.

## 5. Concrete improvements

From reading the code; nothing was run.

| # | Where | Change | Gain |
|---|---|---|---|
| 1 | `apps/playground/herd.ts:54-61` | `next.clampWhenFinished = once`. Now a finished `bite` is disabled before the 0.2 s cross-fade, so `idle` fades in against the rest pose ([AnimationAction](https://github.com/mrdoob/three.js/blob/r180/src/animation/AnimationAction.js), [PropertyMixer](https://github.com/mrdoob/three.js/blob/r180/src/animation/PropertyMixer.js)) | Removes a likely visible pop after every bite |
| 2 | `herd.ts:66-70` | Call `skeleton.dispose()` for each cloned SkinnedMesh; `uncacheRoot` does not free bone textures | Stops GPU textures piling up at each herd change |
| 3 | `herd.ts:35-43` | Set `canvas.width = 0` on dispose | Releases 4 MB canvas copies sooner on iOS |
| 4 | `apps/playground/main.ts:214-231` | Reset yaw, tilt, zoom and clip before measuring; lock gestures (`137-157`) | Comparable numbers between phones and runs |
| 5 | `main.ts:222-228` | Flag a 30 fps cap; report the share of frames over 16.7/33 ms; add a 3-minute run with six | rAF at refresh rate hides headroom; reveals heat throttling |
| 6 | `main.ts:170-204` | Add GPU time where `EXT_disjoint_timer_query_webgl2` exists, else a pixel ratio 1/2 comparison; include `memory.textures` | Separates fill rate from geometry. "prosessor ms" is CPU only |
| 7 | `main.ts:20, 180-182` | Compare pixel ratio 2, 1.5 and antialias off on the owner's phone | Probably the cheapest speed lever |
| 8 | `main.ts` (no handler) | Listen for `webglcontextlost`/`restored`, show a Norwegian note, keep it in the result | A memory failure becomes visible data |
| 9 | `herd.ts:13` | Compute one bounding sphere over all clips at load, set it on the source mesh (clones copy it), drop `frustumCulled = false` | Off-screen dragons are skipped in the game |
| 10 | `main.ts` + small test hook | URL state and fixed time as in section 4 | Makes screenshot tests possible |
| 11 | `src/assets/glb.ts:122-166`, `validate.ts:308-316` | Report vertex count, GPU texture bytes, joint and image counts; warn above budgets | Skinning cost follows vertices; several 1024 textures would pass today |
| 12 | `main.ts:41`, `tools/playground.ts:34` | Fine for a workshop page; the game should fetch GLB files, not inline base64 | About a third less transfer, less string memory |

## Not done

No phone, browser or GPU test. No r188 build. Did not review `tools/blender/rig.py` beyond its export line, the existing tests or the portal. Skill quality is judged from a sample of files; scripts were not audited, so audit any before use.

# Dragon Isles – Production Architecture 2.0
Approved direction, 24 December 2026. Implementation details below are proposals, not completed features.

## Goals
Build a transparent, reusable, multi-agent production studio around the existing game. No pay-to-win, microtransactions or paid boosts. 300 playable forms is a planning milestone, not a ceiling. Preserve existing IDs, saves, English game UI and art direction. Existing PROJECT-STATUS.md, ROADMAP.md, AGENTS.md and DECISIONS.md remain authoritative for current implementation; reconcile discrepancies explicitly.

## Priorities
1. Claude builds a separate Development Center MVP (see root CLAUDE.md).
2. Inventory existing source, assets, dependencies, tests, external tools and outstanding work; distinguish verified facts from proposals.
3. Pilot local Blender/Python production on an authorized Windows workstation with RTX 4070 Ti; no assumption of remote access or permission.
4. Compare local procedural models with Tripo reference meshes and existing game models. Use Meshy only if explicitly approved. No paid generation without agreed budget and license checks.
5. Prove reuse with a second species for Wyvern and Serpent before scaling. Existing Classic, Galehook and Ribbonbolt are baselines, not unfinished blank slates.
6. Expand architecture families and environments in small tested batches.

## Style DNA and asset pipeline
Use existing design/ART-DIRECTION.md, design/ARMATURES.md and existing model builders. Keep named species, recognizable silhouettes, visual combat roles, rarity cues and Baby/Young/Adult anatomy. Candidate families from ROADMAP.md: Titan, Fairy, Aquatic, Feathered, Drake, Eastern, Hydra; further candidates such as Amphiptere require review. Eggs follow elements rather than body architecture; proposed probabilistic outcomes must not silently replace existing fixed recipes or break saves.
Tripo month: plan references before activation; prioritize difficult organic bases and representative buildings/habitats. Verify actual credit costs, export rights and topology before batch generation. Preserve originals, editable Blender sources, scripts, versioned parameters, materials, rig and license/provenance. Use procedural geometry for terrain, buildings, eggs and modular components where suitable. Style matching is a hypothesis to test, not a guarantee.
Local Blender background scripts: fixed seed, named parts, consistent scale, fixed camera/light, early grey silhouette and game-size render; review one model before series. Save blend and export GLB without studio objects; reopen blend and import GLB in clean process; check geometry, normals, textures, triangle count, rig, animation and mobile game integration. Compare against existing 36 moving-part limit; do not change engine limits silently. Retain original assets separately; avoid bloating public repo with raw files. Establish storage and licenses first.

## Remote production (future, not authorized yet)
Workstation requires owner/employer permission, approved installation, power and locked-session tests. Outbound authenticated worker; no public inbound ports, arbitrary remote shell or disabling security prompts. Allowlisted job types and validated parameters, least privilege, job leases, timeout, cancel, retry limits, audit logs, artifact hashes, explicit approvals for downloads/installations, paid services and releases. Never commit secrets, machine identifiers or personal data to public GitHub. Start with local dry-run and mock queue; later consider Supabase with RLS and scoped credentials, and MCP for both agents. No live infrastructure changes without approval. Local AI still consumes provider quota; deterministic Blender jobs do not consume generation credits.

## Collaboration and measurement
Separate branches/worktrees, task ownership and file scope; one integrator reviews PRs. Do not overwrite concurrent work. Record baseline commit, changed files, tests actually run, limitations, handoff and next step. Use preview before major production releases. Measure AI quota where available, external credits, wall time, retries, quality and mobile performance; estimates are not measurements. No automatic paid calls. Existing daily QA remains independent.

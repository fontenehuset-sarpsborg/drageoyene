# Claude – first assignment: Dragon Isles Development Center
Read AGENTS.md, PROJECT-STATUS.md, ROADMAP.md, DECISIONS.md, KNOWN-ISSUES.md, GAME-DESIGN.md, design/ART-DIRECTION.md, studio/README.md and design/PRODUCTION-ARCHITECTURE-2.md before editing. Inspect package.json and actual files. Follow existing instructions; flag conflicts. Speak Norwegian to the owner; game UI remains English.

## Mission
Build a separate responsive Development Center MVP, not a rewrite of the game. Use a dedicated branch such as claude/development-center, inspect git status and current HEAD, avoid concurrent files, and open a PR for review. Do not deploy to main or change game mechanics, saves, production assets, database or existing builds. Prefer existing stack and minimal dependencies. Suggested isolated preview path: docs/development-center/ (check deployment conventions first); do not expose private operational data on public Pages.

## MVP acceptance criteria
- Overview: documented species/forms/body families, milestones, known issues and evidence date; distinguish actual, planned, unverified and simulated.
- Dragon Factory / Asset Library: filter species, architecture, age, model/rig/animation status, links to existing Dragon Book and GLBs where verified. Style DNA section for references, materials, design rules and approval state.
- Roadmap: current milestone, tasks, owners, dependencies, status and evidence. 300 is a milestone not ceiling.
- Agent activity: assignment, branch, changed paths, tests, handoff and blockers. Do not invent historical activity.
- Tools and resources: verified dependencies vs available plugins vs proposed tools; credit ledgers separated for ChatGPT, Claude, Meshy and Tripo. Unknown values stay unknown.
- Remote production: clearly labeled mock/dry-run queue only; pause/cancel controls must actually update mock state. No live worker, secrets, remote shell, or real paid calls in MVP.
- Mobile-first dark UI, accessible contrast, keyboard/touch, useful desktop layout. Prefer a simple static read-only data snapshot generated from existing source/docs, with provenance and timestamps. Local demo edits must be labeled local only. No fake live metrics.
- Provide a local preview command, screenshots if available, test evidence and PR. Test 320x568, desktop, navigation, data consistency, no game regression; report tests not run. Do not install/download without explicit approval; if blocked, document exact requirement.

## Workflow
Start with a short audit and plan, then implement the isolated MVP. Use existing studio roles for review; only claim agent execution if actually performed. Keep changes small and reviewable. Report in Norwegian: what exists, what changed, what was tested, known gaps, next step, branch/PR. Update relevant project docs through PR without replacing generated status tables. No external paid usage or infrastructure changes without approval. The repository is public: no credentials or private workstation data. Future worker and shared MCP are separate milestones.

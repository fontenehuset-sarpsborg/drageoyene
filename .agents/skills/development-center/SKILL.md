---
name: development-center
description: Change the Development Center portal the owner uses on his phone, without breaking it or the frozen prototype. Use when adding or changing a portal page, the office, the log, the asset pipeline or the labs, or when a portal test fails.
metadata:
  status: experimental
  area: portal
  triggers: "portal, development center, kontor, logg, loggen, side i, siden i, en side, lab, laben, labben, labs, asset pipeline, dashboard, knapp, knappen, meny, menyen, kunnskapssiden, office"
  docs: "design/PROTOTYPE-WORK.md production/docs/DEVELOPMENT_CENTER.md"
  norsk: "Endre portalen uten å ødelegge den eller prototypen."
  evidence: "The office and the FBX colours, 25 December 2026. The traps below were all hit once."
  limits: "Never tried on a real phone by an AI."
  evaluated: "2026-12-25"
---

# Changing the portal

The portal is `docs/development-center/`, plain modules without a framework. It is published from `main` together with the frozen game in `docs/`. Do not touch the game. Read `design/PROTOTYPE-WORK.md` for its rules.

## Do

1. Pages are functions that return elements, registered in `pages` in `app.mjs`. Text goes through `el()`, never `innerHTML`.
2. Norwegian text, touch areas of at least 44 px, exactly one `h1`, no sideways scrolling at 320 × 568.
3. `npm run devcenter` after every change to `src/devcenter`, `studio/development-center`, or any note the portal shows, such as `AGENTS.md`. The check fails on stale files.
4. `npm run devcenter:check`, then the browser test of the part you changed. They need Playwright, for example `NODE_PATH=$(npm root -g)`:

| Part | Test |
| --- | --- |
| Any page | `node qa/development-center-mobile.cjs` |
| Front page, labs, sharing | `node qa/functions-lab-mobile.cjs` |
| Models | `node qa/asset-pipeline-mobile.cjs`, `node qa/tripo-mobile.cjs` |
| Office | `node qa/office-mobile.cjs` |
| Sharing status, undo, late models, a failed start | `node qa/studio-trust-mobile.cjs` |

5. Take a picture at 390 × 844 and look at it.

## Traps

- For production, read `production/NOW.md` and `production/data/assets.json` at runtime. Check with `node --test qa/production-review.test.mjs` and `node qa/production-review-mobile.cjs`. Show independent AI decisions for the exact file and version separately from private owner decisions. The owner always takes precedence. Keep private comments out of the public catalogue.
- The first `.quick` on the front page must be Quick Fight. A test, and the owner's habit, depend on it.
- The page may only talk to its own address, `api.github.com` and Tripo's files. Tests fail on any other request, and on links that leave the portal.
- Sharing status comes from `shareState()` in `studio.mjs` only. Never write a second sentence about it on a page.
- A new model needs no camera numbers. `src/devcenter/reach.ts` measures it through the whole move, and `fit()` in `inspector.ts` frames it. Look at a flying clip too, not only the resting pose.
- `npm run devcenter:check` finds the quick portal tests itself, through `qa/portal-tests.mjs`. A browser test must be added to a workflow by hand.
- FBX files bring shiny materials. `painted()` in `src/devcenter/files.ts` makes them matt.
- The Asset Pipeline test in WebKit has timed out once with unchanged code. Run it again once before you look for a fault, and say that you did.
- The owner reads the first paragraph of every pull request in the log. Write it in plain Norwegian.

# Dragon Isles Studio · Release checks

Use a fresh checkout with Node 24 from the repository root. The workflow in [.github/workflows/studio-qa.yml](../.github/workflows/studio-qa.yml) runs on pull requests, pushes to main and manual dispatch. It has read-only repository permissions. A failure on main does not automatically roll back Pages. Inspect the run before calling a release verified.

```sh
npm ci
npm test
node --test qa/*.test.mjs
npm install --prefix node_modules/qa-tools --no-save --ignore-scripts playwright@1.62.1
node_modules/qa-tools/node_modules/.bin/playwright install chromium
NODE_PATH="$PWD/node_modules/qa-tools/node_modules" node qa/mobile.cjs
```

The browser harness serves docs on a random loopback port. It uses a fresh guest context, blocks external HTTPS traffic and changes time only inside that page. Set CHROMIUM_PATH to use an existing Chromium executable. Screenshots land in qa-results, retained as Actions artifacts for seven days. Review landscape, incubation, hatchling and duel lobby frames for cropping, unreadable controls and missing art. A screenshot alone does not rate visual quality.

## Local evidence

- The core suite passed 44 tests on the 24-species build, including rig weights, 365 daily seeds, the campaign, timers, save migration, placement and feeding.
- A collector with simulated stage clears can reach every recipe with no breeding fees. All 24 species can lead a team through each of 12 stages without invalid health or score values. These 288 combat simulations test termination and numeric validity. A loss is a valid result.
- The isolated duel tests passed for room creation, joining, turn order, a stale move, shielding, forfeiture and a 60-turn draw. They execute the local Edge Function with an in-memory room store. Production deployment, authentication, database expiry and network races require a separate staging run.
- The browser walk checks placement cost, farming, meals, automatic transfer after 30 minutes, hatching after 60 minutes, touch controls, battle retry and the PvP lobby. It switches from 844 × 390 to 390 × 844 offline and back again. A real iPhone, installed Safari PWA, live push and physical GPU performance remain outside this test.

## Release risks

The offline cache install failed during staging while the new sprite sheets were missing. The precache test now checks every file listed in the service worker. The browser also decodes each portrait offline, checks rectangle bounds and counts visible pixels.

Before enabling new species in competitive play, verify that the deployed duel catalogue accepts them. The local duel checks use existing species and cannot establish which server version is live. Use two separate staging devices to create and join a room, play alternating moves, reconnect and confirm the same winner.

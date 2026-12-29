# Model requests from Dragon Creator 2.1

This is the **pre-integration** list from PR #60. For current behavior, see the [Studio bridge](../creator-bridge/README.md) merged in #80. Check its tests before treating a request below as outstanding.

For the people who build the models and libraries. The page only shows what it is given. Nothing here has been built in
the UI folder as a workaround.

## Must be done on the model side before integration

Checked against PR 57 to 67 at `c22b7163` with a scratch adapter that is not in Git.

1. **One module for the page.** Wrap `bindManedClassic` as `bind` plus `attach`, with the feature list. Only one module
   may own the mesh, so wings, muscles, horns, manes and the coming back library belong in the same one. Example below.
2. **Bug in classic-horns: leftover shape after changing wings.** Sail wings, neck +1, Classic wings, neck 0, Sail wings,
   Classic wings: the settings are the original, the figure is not (neck 91 points, up to 0.111; back 37, 0.058; shoulders
   75, 0.019; chest 68, 0.006). `classic-horns/classic.mjs:25` disposes the horns first, which brings back an old geometry
   with the earlier muscles baked in, and `restore()` in `classic-muscles-v3/index.mjs:150` then believes that nothing is
   baked. Keep `mesh.geometry` before `current.dispose()`, and copy position and normal of points 0 to 8049 into the
   restored geometry before `body.selectWing`. Tried in 690 random steps without a mismatch.
3. **Four classic controls have no effect behind the composite:** `wingSpan`, `wingFold`, `barbLength`, `ridgeHeight`.
   `bindMuscles` makes the classic controller (`classic-muscles/index.mjs:27`) and does not pass it on. Until it does, list
   them in `hides`, so the page does not show dead sliders. Their saved values are kept.
4. **`resize` for wings** (`classic-wings/index.mjs:288`) is not passed on by `bindMuscles`, so length and width cannot be
   offered.
5. **`controlAt(i)` for the finished mesh.** Only classic-wings has one. `controlAt` in the model answers null for
   everything once the number of points has changed. The page falls back to the part a new point is joined to.
6. **How old values translate.** The page asks for it in `adopt`. The scale is yours to decide: chest, muscle to forearms
   and thighs, hornLength, hornWidth to spread, maneLength.
7. **Names and hashes for every private map** (scales, patterns) in `files`.
8. **A horn finish also changes the body's shine**, because `hornSkin` brings its own body material. Use one material for
   "Original" as well, or limit it to the horns.

Neutral must be the dragon as it was: wing `classic`, horn `antler`, mane `classic`, flex 0 and every range 0.

## How to plug in: `register(module)`

Categories, sliders, libraries, locks, suggestions, saving, comparing, copying and history work without a change in the
page. The number of categories, features and options is up to the module.

```js
register({
  id: 'classic', // a-z, 0-9 and dashes, at most 32
  version: 1, // raised only when the meaning of a saved value changes
  name: 'Classic',
  supports: (profile) => profile.id === 'adult-parts',
  replaces: ['chest', 'muscle', 'hornLength', 'hornWidth', 'maneLength'], // controls taken over
  hides: ['wingSpan', 'wingFold', 'barbLength', 'ridgeHeight'], // controls without effect for now
  adopt: (old) => ({ chest: old.chest, forearms: old.muscle, thighs: old.muscle }), // and the rest of `replaces`
  categories: [{ id: 'claws', name: 'Klør', after: 'leg', view: { yaw: 0.6, pitch: 0.1 } }], // optional
  files: [{ id: 'scales', name: 'scales.png', sha256: '…64 hex…' }], // optional, private, picked by the owner
  features: [
    { id: 'chest', category: 'body', type: 'range', name: 'Bryst', min: -1, max: 1, neutral: 0, low: 'Smalt', high: 'Bredt' },
    { id: 'horn', category: 'horn', type: 'choice', name: 'Hornpar', neutral: 'antler',
      options: [{ id: 'antler', name: 'Gevir' }, { id: 'fork', name: 'Gaffel', line: 'Kort tekst', group: 'Rett' }] },
    { id: 'coat', category: 'horn', group: 'Materiale', type: 'choice', name: 'Materiale', neutral: 'plain',
      options: [{ id: 'plain', name: 'Original' }, { id: 'moon', name: 'Månestein', colors: ['#334466', '#ddeeff'] }] },
    { id: 'tint', category: 'horn', group: 'Materiale', type: 'color', name: 'Farge', neutral: '#ffffff',
      swatches: ['#aa3300'], when: (v) => v.coat !== 'plain' },
    { id: 'glow', category: 'effect', type: 'toggle', name: 'Glød', neutral: false },
  ],
  bind, // only for the one module that owns the mesh
  attach, // makes the working part, once per figure
  migrate: (values, fromVersion) => values, // needed when version is raised
})
```

**Features.** `range` in whole hundredths, at most 100 wide. `choice` with two options or more. `color` as `#rrggbb` in
small letters. `toggle`. `group` splits a category into tabs; without one it is under "Form". `when(values)` hides a
feature and keeps its value. Optional words for a range: `low`, `high`, `more`, `less`. Known categories: `all body head
leg wing tail horn mane ridge material pattern effect more`. Any other gets a place by itself.

**Growing.** Add new options, swatches and features **at the end**, with a neutral value that changes nothing. That needs
no new version, and old dragons and codes keep working. Never remove or rename an option without a new version and
`migrate`.

**Taking over.** Two modules cannot take over the same control. `register` refuses a module if a replaced value would be
lost, or if a dragon with only zeros does not give neutral.

**Another version.** Values the page cannot read are locked and kept as they are. That is so for an unknown key or option,
and for another version without `migrate`.

### `bind({ mesh, profile, bindClassic, THREE })`

Returns the classic controller's methods: `snapshot()`, `apply(values)`, `beforePose()`, `afterPose()`, `dispose()`, and
if possible `controlAt(i)`. It gets the classic recipe through `apply`, with taken-over controls at 0. It alone may replace
`mesh.geometry`. Keep the bones, keep material groups, and leave no trace of the last shape: the same values must always
give the same points. One such module per model.

### `attach({ mesh, profile, scene, material, controller, files, THREE })`

```js
return {
  apply(values) {}, // every value of this module, also the neutral ones
  beforePose() {}, afterPose() {}, dispose() {}, // optional
  get material() {}, // optional: null for the model's own colours
  controlAt(i) {}, // optional: a control, one of your feature ids, or a category id
  layout: 0, // optional: change it when points move to another part while their number is the same
  limited: () => [], // optional: feature ids the model holds back now. Shown as "dempet"
}
```

- `files.bytes(id)` and `files.texture(id, { color: true })` give the module's own files, checked by content.
- `apply` runs many times a second and is also used to measure. It must be fast, and have no memory.
- The owner module is applied first and looks after its own points. For the others the page puts `position` and `normal`
  back before each `apply`. If one of them swaps the mesh, it is switched off.
- A comparison has two figures at once. Nothing may be shared through module-level state, except loaded data.
- The page takes its own attribute `glow` off before any module code runs, and puts its marking on top of your material.
  Keep `#include <begin_vertex>` and `#include <opaque_fragment>` in your shaders, and set `customProgramCacheKey`.
- A module that throws is switched off until the page is loaded again. Its saved values are kept.

## Where the libraries fit

| Library | In the page | State |
| --- | --- | --- |
| Three wing pairs (58) | `choice` in `wing` | works in the scratch trial; needs points 3 to 5 |
| Muscles 2.0 and 3.0 (59 to 63) | `range` in `body` and `leg`, held values through `limited` | works in the trial; point 2 |
| Scales and patterns | `choice` in `pattern`, maps through `files` | the private maps were not here, so not tried |
| 12 horn pairs, 12 finishes | `choice` in `horn`, finishes in the group "Materiale", `colors` as dots | works in the trial; point 8 |
| 12 manes | `choice` in `mane` | works in the trial |
| 12 mane materials, back parts, tail tips | the same, in `mane`, `ridge` and `tail` | not tried, not ready when this was written |
| Colours per body part | `color` or `choice` in the part's own category, in the group "Materiale" | tried with made-up modules only |

## Later wishes

- More visible ranges for chest, wing span and legs. `flex` is hardly visible at rest, so say in its name that it shows in motion.
- Parts for the three younger models. Every library needs `adult-parts` today.
- A head control, such as snout, jaw or eyes.
- `profile.features`, a box and a best viewing side per part from the model itself.
- Combinations to avoid. The five rules in `random.mjs` are the page's own judgement and know the classic controls only.

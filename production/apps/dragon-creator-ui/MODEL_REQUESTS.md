# Model requests from Dragon Creator 2.0

For the people who build the models and the dynamic controls. The page only shows what it is given.
Nothing here has been built in the UI folder as a workaround.

## How to plug in: `register(module)`

`features.mjs` takes a module. Categories, sliders, locks, suggestions, saving, comparing, copying and history then
work without a change in the page.

```js
register({
  id: 'muscles', // a-z and dashes
  version: 1, // 1 to 255, raised when the meaning of a value changes
  supports: (profile) => profile.id === 'adult-parts',
  replaces: ['muscle', 'chest'], // optional: classic controls this module takes over
  features: [
    { id: 'chest', category: 'body', type: 'range', name: 'Bryst', min: -1, max: 1, neutral: 0,
      low: 'Smalt', high: 'Bredt', more: 'Bredere bryst', less: 'Smalere bryst' },
    { id: 'pattern', category: 'pattern', type: 'choice', name: 'Mønster', neutral: 'none',
      options: [{ id: 'none', name: 'Uten' }, { id: 'tiger', name: 'Tiger' }] },
    { id: 'glow', category: 'effect', type: 'toggle', name: 'Glød', neutral: false },
  ],
  bind, // optional, see below
  attach: ({ mesh, profile, scene, material, controller, THREE }) => ({
    apply(values) {}, // always every value of this module, also the neutral ones
    beforePose() {}, // optional, before the mixer
    afterPose() {}, // optional, after the mixer and the classic afterPose
    dispose() {}, // optional
  }),
  migrate: (values, fromVersion) => values, // optional: old saved values to this version
})
```

Categories: `all body head leg wing tail horn mane ridge material pattern effect more`. One without features is not shown.

What the page promises:

- `position` and `normal` are put back to what the model made before every `apply`. Write absolute results from there.
  They are marked for upload afterwards. Set the normals yourself when the shape changes.
- `apply` is called many times a second while a finger drags, and also to measure (directions, framing, touch). It must be
  fast, have no memory of the last call, and take every combination inside the limits.
- `attach` is called once per figure. A comparison has two figures of the same age, so nothing may be shared through
  module-level state.
- `replaces` hides those classic controls and holds them at 0 in the model below.
- `material` is the one on screen. The page already uses `onBeforeCompile` to mark the chosen part. Call the earlier
  function from yours, and set your own `customProgramCacheKey`.
- Range limits and neutral are whole hundredths, at most 2.55 wide.
- A module that throws is switched off until the page is loaded again, and its saved values are kept.
- Codes for suggestions name the modules that took part. A new module leaves old codes alone, unless it takes over a
  classic control. Then old codes are refused with a message, because the same six dragons no longer exist.
- A saved dragon whose module is missing or has another version keeps the values untouched.

`bind({ mesh, profile, bindClassic, THREE })` is for a module that must own the mesh instead of adding to it. It returns an
object with the classic controller's methods: `snapshot()`, `apply(values)`, `beforePose()`, `afterPose()`, `dispose()`. It
gets the classic recipe through `apply` and its own values through `attach(...).apply`. At most one such module per model.

Tested with small made-up modules only: a choice, a range, a toggle, one that moves points, one that owns the mesh through
`bind`, and ones that break. **Not tested with the real muscle, wing or pattern modules.**

## What we need, most important first

1. **Muscles and wings that fit the agreement.** `bindMuscles` owns the body and the wings and takes the place of
   `bindClassic`. Please give it as `bind` plus `attach`, or as an addition on top of `bindClassic`. Two modules that both own
   the mesh cannot be used together, so muscles, wing choice and pattern need one agreed order.
2. **More visible ranges.** At full screen on a phone, muscles, chest and wing span move the outline only a few pixels from
   end to end. Six suggestions therefore look alike. Horns, mane, ridge and tail tip are clear.
3. **The three younger models with the same parts.** Baby, Young and Adult have no horns, mane, ridge or tail controls. Traits
   can only be copied between ages for what both have.
4. **A head control**, such as snout, jaw or eyes. The category exists and is hidden until then.
5. **Separate legs and shoulders.** `muscle` changes all four legs together.
6. **Patterns, materials and effects** as choices, with a pattern that runs unbroken over all loose parts.
7. **Whole wings to choose between.** Today the page cannot promise it, so it says nothing about it.

## Smaller things that would replace guesses in the page

- `profile.features` from the model itself: name, category, limits and ends. Today the page keeps these words in
  `features.mjs`.
- `controlAt` for points a new module changes, so they can be touched directly. Now a touch finds the category of the classic
  control at that point, and a module's slider is reached through its category.
- A box and a best viewing side per part. Now the page measures the points and has its own list of sides.
- Combinations to avoid. The page has five rules in `random.mjs`, and they are our judgement: chest against legs, wing span
  against a heavy body, wing position, spread of short horns, mane against ridge.
- An official way to make a second figure from one loaded file. The page clones the scene before `bindClassic`.
- Extra files for a module. The page only reads the four agreed models and `01-1024.jpg`, by content. Anything more needs an
  agreed name and hash.

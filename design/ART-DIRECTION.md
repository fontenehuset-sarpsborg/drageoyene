# Windfarers • 2.5D art direction

## Production Foundation · Three dragon families

Compare [Classic](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ember), [Wyvern](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=hook) and [Serpent](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/?species=ribbon) at 64 px and again in the rotating view. Keep Embertail’s sculpted brow, expressive eyes, warm ivory horns, curved jaw and broad colour shapes. Every family needs its own weight distribution and a silhouette that still reads in black.

- **Classic · Embertail.** Four paws support the chest and haunches. Leave clear sky between the folded wing and the tail flame. Keep the existing gait and camera framing.
- **Wyvern · Galehook.** Two hind feet carry the weight. The arms fold at the elbow and extend into scalloped wings. Keep the gold hook clear of the wing tip. Check the full reach from the front and back in Flight. Both claws stay on the perch during a grounded strike.
- **Serpent · Ribbonbolt.** Read the broad coil first, then follow the S of the neck to the face. Keep the lower cream sweep, gold lozenges, neck sails and single raised flame. The coil supports the body. Draw contact at the coil, with no paw shadows.
- **Growth.** A baby has a short muzzle, a rounder skull and generous eyes. A young dragon keeps those features but stretches toward the adult silhouette. A smaller wing arm and a shorter coil each have their own proportions. Use the same age rig in the book and the nursery. Founders enter the nursery as adults. Adventure, sparring and GLB export show the adult.
- **Presentation.** Keep the three age buttons between the page arrows on phones. Maintain 44 px touch targets. Reuse the navy, pale sky and gold selection of the book. Greet is a deliberate action. Respect reduced motion and show the matching age portrait without WebGL. Test the tiny landscape layout with long rarity and family names.
- **Implementation.** Assign each species in [anatomy.ts](../src/lab/bloodline/anatomy.ts). Apply shared colour and age proportions before articulation. Attach breath and glow to the live sockets. Hidden geometry must stay out of the packed actor, contact shadows and exported skin. Check the reference camera, animations, stage changes, fallback sheets and original saves using [the foundation checks](../AGENTS.md).

## Frostspire · The Seven Bells

- Keep the gold bell tower and aurora visible above the lake on portrait screens. Put the title in the open blue sky. On short screens give the ice its own column beside the controls. Keep the brass rim, dark enamel, large warm serif title and bright action highlights from Adventure World.
- Show Northsail in the original Dragon Book colours. Each ice tile represents one position. Keep the rock, bell and crystal distinct by shape. A trail of dots shows the available lanes. A clue illuminates one arrow and its stopping tile. Sound and snow are optional. Honour reduced motion and maintain 44 pixel touch targets.
- Give players time to think. A swipe lasts until the dragon meets an edge or rock. Collect crystals in passing and ring the bell only at rest. After the seventh bell, make the daily lake available without a streak requirement. Keep daily results separate from campaign and lake records.
- Test the seven bells, the local date change and the return to Emberfall before releasing new lake layouts. Source art, controls and rules live in `studio/frostspire/`. Regenerate both versions using `npm run frostspire`.

## Dragon Isles 11.1 · Emberfall

- Carry the enamel, brass and warm serif type from Emerald Wilds onto the world map. Crop each painted landscape around its landmark. Keep navigation, progress and locks on the shaded side of the illustration. Use a compass for the current port, a ship for passage and a lock with the required chapter for a closed route.
- Follow the turquoise aqueducts towards molten glass at Glass Harbour, the shipwrecks into the blue depths of Drowned Fleet and the airships up to the sunlit Sky Kilns. Anchor each trail to its own painting. Keep the brass chapter rings, violet detours and turquoise glints at the same scale across all four maps.
- Keep the glassworks, submerged cavern and floating kilns visible behind the combatants. Preserve a clear ground plane for the six dragons and strong contrast around their feet, shadows and selection rings. Respect the Dragon Book silhouettes in both 3D and still mode.
- Pair amber Sun glass with the lead dragon's focus and blue Tide glass with the team's shield. Spell out both effects and show which bead is pressed. The gold Glass Wing belongs beside the portrait of an eligible species. Keep this cosmetic mark distinct from the Master crown on a battle.
- Trace the beam from the named light source to its receiver. Keep the mirror angle readable by shape alone and allow two passes through the same cell. Clues, undo and reset must work with sound off and motion reduced.
- Keep travel cards, glass choices and wing marks in `src/adventure/regions.css`. Rebuild with `npm run adventure` and test the live map, the cached map and the standalone edition. Check the extreme pins, short landscape screens and the return trip to Emerald Wilds.

## Dragon Isles 11.0 · Adventure World

- Follow the Emerald Wilds river upstream from the yellow sail to the sunlit crown. Keep the harbour, flooded woods, falls and crown easy to recognise from the painted map. Use one camera transform for the terrain, dashed trail, glints and touch regions. Leave the boat, keeper’s arch and tree hollow readable. Let the mist clear after each guardian.
- Use a bright brass ring for the next chapter, a teal check for a completed visit and a padlock for a chapter ahead. Detours have violet square frames. Reveal a pale turquoise glint after the local detours. Aim the compass above the dock, including at the lowest glint, and leave room for the header at the highest one.
- Continue the island's deep blue enamel panels, brass edges, warm serif titles and Mira’s portrait. Keep one gold action per panel. Preserve 44 CSS pixel controls at 320 × 568 and 568 × 320. On the battle briefing show actual opponent portraits, elements, the captain, active team, experience and star conditions before entering.
- Show the Dragon Book silhouette and palette for every species. A nursery dragon always fights in its adult pose. Keep the six articulated rigs, impact colours, focus gems, move order and targets from Combat 7.0. Match the same composition with the offline portraits. Use the lagoon palette in the glade, with the centre grass free of scenery.
- Make every puzzle readable with sound off. Pair each bell with a named symbol, mark a connected channel and show the state of every lantern. Keep the clue, reset and return controls available. Still mode removes drifting lights, birds and camera motion and uses static battle poses. Avoid timed inputs for story puzzles.
- Show all three expedition members gaining experience together. Give each star its fixed position across the journal and results. Reserve the Master mark for a confirmed Master win. Training belongs to this journey alone.
- Keep map and panel CSS in `src/adventure/map.css`. The `npm run adventure` build combines it with `regions.css`, `puzzles.css` and `battle.css`. The Adventure worker caches the painted backgrounds. Check every map edge on phones after changing the layout.

## Dragon Isles 10.0 · Breeding & Discovery

- Carry Starfall Cay’s lagoon, sky, brass rim and cool contact shadows into the nursery. Use the flowered ledge as a single stage for the pair, egg and hatchling. Face the two adults towards each other. Make each portrait and its name a single large selection target. Keep both names clear of the feet and heart.
- Give every egg the shell palette of its species and an element crest. Shape its pattern around the crest. Show the primary element and a named tier with one to five stars from the moment the egg appears. Keep the name and adult artwork hidden until discovery. Each care step adds a crack and a light. Use the open shell, short glints and a soft two-part crack to introduce the newborn.
- Keep the same coat, horn and tail landmarks across all three rig stages. Use a larger head, round eyes, a short muzzle and short legs in the baby. Extend the wings and legs as it grows. The adult uses the full Dragon Book design. Match the 3D camera in the two offline portrait atlases. Reserve the south shore for one chosen companion and keep it clear of the boat and the three lodge sites.
- Give the paired flight lessons different light. Use a bright crossing for the first three gates and a sunset crossing for the next five. Mark the current gate in gold. Always offer a visible route, number the gates, give the weather signs live text labels and allow unlimited retries. Hidden clues are optional.
- Gold leads to one main action. The Nest, Discover and Family tabs use blue surfaces with a brass active rim. The parent selector, care tools, flight controls and genealogy links retain 44 CSS pixel targets. Test the narrow and short layouts at 320 × 568 and 568 × 320. Ensure the same choices work with reduced motion, silence and no WebGL.
- Render the shared shell from `src/world/world.css` with `nursery.css` and `flight.css` via `npm run world`. Regenerate the baby and juvenile sheets with `npm run nursery:bake`. Only the island worker caches these sheets.

## Dragon Isles 9.0 · Dragon Collection

- Give every page a permanent number. Use the same three-quarter portrait, outline, tail tip and crest in Starfall Cay and Dragon Book. Until discovery, show the actual silhouette against a luminous blue field. Leave the number and element legible. Use both stars and colour to distinguish the five rarities.
- Keep a single gold action beside the next clue. Put search and filters above the gallery in portrait and beside the suggested trail on short screens. Preserve the island's brass trim, safe areas and 44 CSS pixel touch targets. Check both 320 × 568 and 568 × 320.
- Show a discovered dragon at full detail against the lagoon. Give each species a recognisable gesture and a short field note that describes it. Let the rig settle gently back into its base motion. Keep the face, wings, feet and tail in frame when testing poses, rotations and exported GLB files. Reuse the full-colour portrait when 3D is unavailable.
- A guest fills a journal page. Leave room for the eleven residents to wander. Each clue must work with manual weather, silent audio, reduced motion and offline play. Reveal the page before offering the next trail.
- Draw one constellation at a time above the beacon or beside it on wide screens. Use fine cyan lines, white points and warm stars. Keep it clear of the camera controls. Pair every motion puzzle with text so it can be solved from a still portrait. All thirteen charts stay available once opened. Covers and sky patterns have no effect on combat.

## Dragon Isles 8.0 · Starfall Cay

- Keep one readable island silhouette against an open lagoon. The falls and beacon mark the north, the little boat and boardwalk mark the south. Anchor the four habitats with a volcanic bowl, a shell roof, a flowering canopy and a crescent dome. Give each home its own small restoration reward.
- Use the shared orthographic projection for the sculpted terrain, moving flock, contact shadows, tap targets and lodge. The fixed view lets us pre-render the terrain and draw the waterfall, wildlife and light above it. Keep the three lodge clearings out of the flock’s routes.
- Use the eleven named Dragon Book rigs and their existing colours, wings, tails and rarity cues. No procedural species. Keep faces and silhouettes readable at phone size, with less than 20% overlap in normal wandering. Lift the subject clear of its contact shadow on takeoff. Use the same poses in WebGL and the offline sprite sheets.
- Preserve a quiet overview. Names, clues and care tools appear when a resident is selected. The gold outline tracks that dragon alone. A heart marks a friend in the roster, a star marks a memory, and the small shield beside a dragon comes from its Sky League trial. These rewards are cosmetic.
- Use brass edges, deep lagoon panels and a single warm primary action. Keep touch targets at least 44 CSS pixels. In short landscape, frame the subject to the left of its controls. The compass returns to the whole island.
- Keep weather under player control. Reduced motion holds the flock and water still, shows static action poses, and snaps the camera. Every memory must remain reachable with reduced motion, muted audio and WebGL unavailable.

## Sky League · Arena entrance and voyage

- The island's Arena tab leads to a brass-edged chart with a single gold Battle button. Keep friendly room controls below it. Once a crest is equipped, use that species portrait and its earned rim here.
- Show the actual three opponents before entering a fight. Give the lead dragon the centre ring and leave air around each silhouette. Reuse the Dragon Book poses, combat sky and training rings. Keep the battle HUD, forecast, outlines, calls and podium consistent with the lab.
- Use three stars per fight in the same order on the route and receipt. A filled star on the route means earned across winning attempts. A locked node gets a padlock. Keep the chapter name, next battle and gold action visible on phone screens.
- Reserve bronze, silver, gold and pearl-violet rims for earned crest ranks. Use text alongside colour. Trials use the same art as the roster. A crest is a mark of experience visible at the entrance and in the HUD, with no effect on stats.
- Keep touch targets at least 44 CSS pixels. Short landscape screens put the route beside the encounter. The Squad panel and pause menu retain the hint and goals when vertical space is limited.

## Combat 7.0 · Battle Feel

[Play the arena](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/arena/) · [Rules and checks](COMBAT.md)

Use the approved Dragon Book model at combat detail for both teams, including mirrored matches. Each dragon keeps its coat, wings, eyes, tail tip and tier accents in the book, squad portraits, live arena and offline poses. Let Umbracrown’s crest and fitted shoulders carry the Legendary silhouette. Save the eclipse for the attack.

- Follow the visible contours of the current pose, including the horns, wing tips, feet and tail. Keep the rim about two screen pixels wide with a short, soft outward glow. Draw behind the model so the eyes, markings and overlapping limbs keep their colors. Use the same edge treatment on baked poses. Leave spectators clear.
- Use gold for the acting dragon, coral with a crosshair for the main target, cyan with a bent arrow for extra hits, and green for support. The caster keeps gold when also receiving support. Keep the return arrow for the counter. Leave HP and focus under the feet.
- Holding a spell replaces enemy names with a comparison. Pair green ▲ and salmon ▼ with numerical multipliers. On aim, keep markers only on affected units and explicit immunities. Stripe only the immediate HP change. Draw the drag line behind the labels and bars. Anchor status labels to their own dragons, clear of the next row.
- Keep five round spell buttons together in front of the lead. Preserve Strike, Mark and Skill on the left, insert the signature in fourth place and keep Ultimate on the right. Use an arc in portrait and a shallow vertical stagger on short landscape screens. Maintain 44 CSS pixels per touch target. Gold confirms a choice. Purple and gold signal a charged ultimate. Use the blue panels, warm brass edges, white serif titles and illustrated glyphs throughout.
- Use a teal rim for the signature and a greener face for ally support. Repeat the signature glyph on the squad card, in the guide and beside a rival who is about to use it. A clock and remaining turn count replace the focus gem while it recharges. Align labels clear of the aim path, even on 320px displays.
- Give every signature a distinct shape at impact. Reserve rain, falling lights and a thorn shield for teammates. Nightveil moves between two portals. Wraith leaves an ice burst on the next hit. Draw Umbracrown’s trails inward. Let numbers, icons and text preserve the same information at low motion and with sound off.
- Keep the sky, floating perches and contact shadows separate from the actors. Keep the face above the rim. Project breath from the moving jaw. Clear the spell row during a cast, move the name to the header and reserve the centre for the flight and impact. Limit the strongest camera move to ultimates.
- Give attacks a visible preparation, release and recovery. Move the jaw with the body and let the element leave it on release. Draw fire in pointed tongues, Water in curling ribbons, Nature in leaves and thorns, Electric in forks, Smoke in spirals and Dark in tapered shadows. Keep one dominant shape per ultimate. Embertail sends a phoenix, Reedwing a cresting wave and Umbracrown a crowned eclipse. Match the effect to the move’s element, including on dual-element dragons.
- At contact, let the target recoil and the HP change together. Scale the reaction to damage, soften it under a shield and show a dodge as a sidestep. Stop briefly on heavy hits. Keep the camera, actors, HP plates and effects in register. Keep the controls still. Use an outlined number with its own dark backing for a short qualifier such as Guard or KO. Separate the gold CRIT badge from the type multiplier. Only the affected dragon gets the badge.
- When sound is on, give the projectile a windup, then start the contact sound on the exact frame of the HP change. Give each dragon a short musical call. Preserve the silence of Pause. Respect low motion with a stationary camera, stationary subjects and one held victory pose. The player can read the outcome with sound off.
- Place the team MVP on the central floating perch, with two smaller teammates facing in. Repeat the portrait, name and point breakdown below. Reserve the gold rays, rising sparkles, three celebratory hops and the winning call for victory. Use softer light for a draw or loss. Check the podium at both phone orientations and keep every button at least 44 pixels.
- Review the six starting silhouettes at 320 × 568 and 568 × 320 before judging larger screens. Check the Water mark on Ashdrift, Haze on a lower reserve and a mirror match at Eclipse Peak. Test the no-WebGL poses and low motion separately.

## Dragon Book · One identity per species

[Open the collection](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/bloodline/) · [Fixed species, tiers and breeding](DRAGON-BOOK.md)

Keep the approved Embertail face, proportions, paws, joint hierarchy and four motions. Author one visual recipe for every named page. The species ID determines the recipe across the book, portraits, nursery, export and arena preview. The display tier is part of the species. Two individuals of that species always wear the same markings and hardware.

Start with a broad coat color. Draw a single motif on the coat and let it recur in the tail or wing edge. Voltclaw wears black bands over yellow with a hard lightning zigzag. Nightveil has a charcoal body, cool cyan details, small tears in the wing and a blue wisp. Ashdrift curls into a soft smoke spiral. Spot-check these three at reserve size before judging the large model.

Keep the face readable as rarity increases. Common uses the natural silhouette. Uncommon adds narrow horn bands and a tail accent. Rare lifts a short crest. Epic adds a fitted shoulder scale on each foreleg. Legendary layers the shoulder scales, broadens the crest around a single stone and adds sparse lights in the viewer. Leave the eyes, moving jaw, elbows and wing roots clear. Keep the chest and belly visible. Test against both bright clouds and the darker combat scene.

## Embertail · First 3D species study

[Approved concept sheet](../docs/lab/ember/concept.webp) · [Turntable](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/ember/) · [Optional battle](https://fontenehuset-sarpsborg.github.io/drageoyene/docs/lab/formation/?ember=1)

Use the red dragon at the top left of the sheet as the reference. The family shares an expressive gaze, a clear jaw, rounded weight-bearing limbs, broad areas of uninterrupted color and one strong silhouette per species. Put small accents around the eyes and the species feature. Check every new dragon in profile, from the front and rear, from above, and at the size of a reserve in combat. Keep each silhouette readable without its color.

Embertail stands low with a proud chest and four planted paws. Follow the cream sweep from chin to tail. Keep the short muzzle, one visible tooth in profile, swept ivory horns, amber eye, orange brows, warm translucent-looking wing panels and a single flame at the raised tail tip. Keep a strip of sky between the folded wing and the flame. The flame, jaw, eyelids and wings move with the body. Attach fire to the mouth joint. Use a warm edge light, a cool contact shadow and a clear sky behind the face.

Only Embertail has this sculpt in the optional battle. Keep the other three species available for size and silhouette comparisons. Keep the ordinary Formation Lab and campaign independent of the preview. The GLB contains the animated sculpt. The turntable supplies the lighting, shadows and breath effect separately. Wing highlights can look softer in glTF viewers because the file uses normalized vertex colors.

### Rebuild and review

Use Node 24, `npm ci` and Playwright with Chromium. The studio workflow installs Playwright separately. For local use, install it with `npm install --no-save --package-lock=false playwright@1.62.1` and `npx playwright install chromium`. Set `CHROMIUM_PATH` to reuse an existing Chromium installation.

- `npm run ember:watch` watches the TypeScript sources in `src/lab/emberlab` and reruns the complete build after edits. Leave the process open during an art session. It writes local assets and tests them. It never publishes changes.
- `npm run ember:build` runs the same sequence once. It checks both rigs, bakes four 24-angle turntables and four eight-frame battle rows, verifies the animated export, refreshes the two offline cache versions and tests the viewer and battle in a browser.
- `npm run ember` rebuilds only the live viewer for fast look development. Run the complete build before committing. `npm run ember:test` checks the current files. Set `QA_BROWSER=webkit` to repeat the browser tests in WebKit after installing that browser.
- Review the generated screens under `qa-results`. Compare the resting model to the reference, hold Flight and Strike, tilt up to 42°, pinch in, check the jaw, then drag a spell in the six-dragon battle. Check the offline turntable with WebGL disabled. The fallback uses a held pose for each move.

Every push to main and every pull request runs the rig, export, cache and browser tests in Dragon Isles Studio QA. Review the mobile images before extending the design to another species.

## Combat Lab 4.1 · Six dragons in view

Test each new species at 65 px wide with its colors hidden. The shape should tell you which dragon you are facing. Give it one dominant feature, a readable gaze, a broad area of its main color and just enough contrast to see where body, feet and wings meet. Keep the forehead and cheeks clear.

| Species | Primary shape | Motion |
| --- | --- | --- |
| Embertail | Short body, broad flame tail | Plants its feet and springs forward |
| Reedwing | Long wave of fins, split tail | Floats above the stone |
| Mossback | Low dome with a two-leaf sprout | Shifts its weight close to the ground |
| Galespark | Tall forked wings and pointed tail | Holds a high wing line |

The two front platforms sit closest to the spell arc. In portrait the rival team occupies the top half. In landscape the player stands on the left. Keep reserves visible behind the lead and orient the lead toward the chosen rival. Highlight the landing target and preview HP before release. Use **Pause → Dragon silhouettes** to compare the new and original models in full color or solid black.

Use the same rig, jaw anchor, light and camera for live and baked poses. Verify that all 128 frames have clear margins and that a defeated dragon leaves no visible mesh or active touch target.

## Combat Lab 4.0 · Sky arenas

- Place the player on the lower left and the rival on the upper right. Keep the eye line between the two clear. Frame both faces, tails and shadows before allowing camera movement. In portrait, keep charge warnings below Team and away from the rival's head.
- Use the four Suncrest Cove rigs with the same key light and silhouettes. Render the stone and brass compass court from its 3D model once. Keep the vegetation muted so Mossback's green profile reads against the edge. Use the painted clouds and waterfalls for depth.
- Anchor breath at the jaw and end it at the rival. Put the impact, health change and hit sound on the same beat. Keep the camera still during a precision cast. With reduced motion, keep the damage and counter legible and allow an untimed cast.
- Use navy panels with brass trim, white labels, a gold confirmation button and visible element icons. Stripe the predicted HP loss. Keep live HP solid until impact. Review the same moves in live 3D and pre-rendered poses at all six phone and tablet sizes below.

## Graphics Lab 2.0 · Suncrest Cove

- Build the characters, buildings, treasures, shoreline and foliage as 3D models. Pose each rig once for both live and pre-rendered views. The illustrated lagoon, interface and breath effects can stay flat. Look down 32° from +Z with a shared orthographic camera, Y up. Keep the main light high on the left, brass edges warm and shadows cool blue.
- Test the silhouette against grass and the roofs at actual phone size. Embertail needs its flame and heavy front feet, Reedwing its swept fins, Mossback a low armoured back and Galespark sharp lightning shapes. Keep eyes, tails and wing tips distinct. Inspect all eight samples of each move against transparent cell edges. Export the jaw position with each Strike pose.
- Keep the mill blades, den entrance and spire roof readable at level one. Change the outline at each upgrade. Use the lid and latch to identify the chest and a curved shell on a stand for the egg. Avoid mistaking either for a small dragon.
- Use a dedicated foreground perch on tall and wide displays. Move the selected dragon onto it and count it once. Preserve a clear face and wing arc between the controls. Keep the loss of opaque area below 20% for every resting dragon in the crowd check. Check flight and breathing by eye too.
- Keep the body of each HUD button at least 44 CSS pixels on each axis. Use the same gold selection, icon and English text across modes. Check 320 × 568, 390 × 844, 568 × 320, 667 × 375, 844 × 390 and 1024 × 768. Include a held pose, disabled WebGL and offline reload in each release review.

See [Suncrest Cove](GRAPHICS-LAB.md) for the bake and test commands.

## Graphics Lab • Sunrise Cay

Use [Graphics Lab](GRAPHICS-LAB.md) to review a new model beside the existing adult portrait and the building at the same level. Approve the silhouette at phone size before judging surface detail. Keep the original right-facing profile, separation between tail and wings, highlights in both eyes and a readable entrance. Preserve the base shape and add a distinct feature at each upgrade. Keep the path clear of feet.

Use a shared orthographic view for studio renders and the first live view. Keep key light above left, highlights warm and shaded planes cool. Place the contact shadow under the model so it stays on the ground through Flight. Anchor VFX to the actual mouth joint. Each sheet cell must come from a posed model. Inspect Idle, Walk, Flight and Strike, including one held pose per move with reduced motion.

On the preview screen keep the island edge, torso and den crown clear of the controls during orbit. Let the player rotate one selected model without moving the other into its path. Use the raised lagoon surfaces, brass rim and warm gold active state. Every action needs an English name and an accessible tap target. Always provide a usable view when WebGL is unavailable.

## Dragon Progression 3.0

- Keep the dragon and the next action visible together. The short four-part meal indicator belongs next to the food price. For the full growth track, show brass diamonds at 1, 5, 12 and 20, placed in proportion to the level span. Fill the teal line with fractional meal progress. Pair every color cue with numbers or text.
- Use the same track in feeding and the specimen view. Show the current form or available points, then the next evolution and skill milestone. At the cap, remove spending controls. Keep the three original silhouettes and all inherited marks. An adult specialist wears its existing rigged ornament.
- Reuse the painted chart for Master. Violet shadows, a named route switch, matching star count and the tactical objective distinguish it from Story. Use gold for the next voyage. Keep enemy roles, food and suggested level readable before entry. Use a single live objective and the pause panel in combat.
- Arrange result actions in two columns on short landscape screens. Check the first meal, both evolutions, level 20, a guardian victory and a route change at 320 × 568, 390 × 844, 568 × 320, 667 × 375 and 844 × 390. Respect safe areas and reduced motion. Save the new level before any reveal.

See [Dragon Progression](PROGRESSION.md) for the level curve and the Master chart.

## Dragon Identity 2.0

A player should predict a dragon’s job from its silhouette before reading its name. Sketch the hatchling, young and adult side by side. Reduce them to black silhouettes at 64 px. Test the role first, then the species. Repeat on a phone at 390 × 844 and 844 × 390. When readers confuse two species, change the mass, posture or distinctive anatomy before changing the palette.

| Role | At a glance | Motion and gameplay | Reference species |
| --- | --- | --- | --- |
| Tank | Low, wide stance, short legs and a continuous shell or plates | Planted feet and subtle breathing. Large health pool and conditional or constant protection | Mossback, Acornshield |
| Bruiser | Broad shoulders, strong jaw, visible striking limb or club | Step into the hit. Can trade blows and push through an injury or a tough target | Embertail, Flintjaw |
| Assassin | Slender waist, swept outline, oversized bolt, ribbon or flame trail | Long forward strike and tail follow-through. High attack and low health. Pick the right moment | Galespark, Cometmane |
| Healer | Open fins, petals or a bell with a soft, rounded outline | Flowing arcs. Restore teammates through ordinary hits or spells | Reedwing, Coralbell |
| Mage | Upright profile, radiant focus above the eyes or along the crest | Build a readable casting pose. Extra damage depends on a spell or matchup | Candlewick, Pearlfin |
| Controller | Encircling mist, sweeping fins or a wing that can close around the body | Hint at the incoming attack the dragon can weaken. Keep any protected silhouette legible | Mistpuff, Eclipsewing |

### Three independent signals

- **Species and role** come from the body shape, head and tail. Give every species one signature feature that survives all three ages. Hatchlings have larger faces and short limbs. Adults have mature crests, shells, fins or wings. Keep the core silhouette recognizable after a Wild mutation.
- **Element** comes from materials, the native palette and the elemental emblem. Use embers and hot stone for Fire, fins and ripples for Water, leaves and seeds for Nature, arcs and streamers for Storm. A recolor remains the same element. Dark wings on Eclipsewing still carry Storm markings.
- **Rarity** comes from the border, stars and small ornaments. A Common tank can outlast a Legendary assassin. Cosmetic looks do not change power. Genetic bonuses, mastery and training are separate from native growth.

### Illustration and animation

Use original, full-body art facing right in three-quarter profile. The game mirrors opponents. Light from above left, give edges dark local color, keep eye highlights crisp and shade the underside with cool tones. Keep air between the tail and wing, avoid text and omit baked ground shadows. Buildings use a high three-quarter view, rounded bases, a legible entrance and one unmistakable feature. Keep the nest, dragons and actions in view. Reveal placement controls only in build and move modes.

Measure the head, shoulder and tail on every pose. On a wingless dragon the shoulder moves the shell or mantle gently. Armor, crest and mutations must attach to the painted body. Inspect all three ages with original and Wild markings, in Idle, Flight and Strike, in both directions, and with reduced motion.

### UI and balance

Use a small shape for each role. Shield, fist, crossed blades, heart, star and eye must read without color. Pair the seal with live English text in the Book, profile and matchup. In combat use one seal inside each nameplate with an accessible role name. Keep the dragon and its tap target clear. Put passive conditions under Abilities, next to the selected opponent’s rule. Preserve guardian warnings and timing feedback.

Separate current HP and ATK from level-one values and growth per level. Compare every species against the same maximum for each stat. Show signed increments in numbers. Role filters include Wild dragons and keep undiscovered species anonymous. [The roster](IDENTITY.md) lists the mechanical contract.

### Adding a species

1. Choose a stable ID, element, role, weakness, unlock and attainable parents. Add the entry to `docs/game.mjs` and its native numbers and conditional passive to `docs/identity.mjs`. The same rule applies to both sides of a campaign encounter. Check that the effect can actually trigger.
2. Export all three transparent WebP poses with at least eight clear pixels on each edge. Register pixel rectangles in `docs/atlas.mjs` and stage landmarks in `docs/traits.mjs`. Group new species on bounded sheets. Check both light and dark backgrounds.
3. Verify the Dragon Book, Collection, nest, island and battle on mobile. Inspect overlap, mirroring, legibility and stage changes. Test an existing save, a newly hatched Wild dragon, a mirror matchup and a target change offline.
4. Run `npm run island`, `npm run studio`, `node qa/identity-balance.mjs` and `node qa/identity-mobile.cjs`. A phone playtest should also check frame rate and whether an unfamiliar player can identify the role without labels. Update the PWA cache and asset list before publishing.

## Windfarers interface

Use the raised teal and blue surfaces in docs/voyage.css with warm brass rims, upper-left highlights and cool shadows. Reserve the gold fill for the main action or an active tab. Preserve the dragon silhouette, unobstructed nest and unobstructed battle targets. Keep labels as live English text. Avoid platform-dependent emoji for item, combat and navigation art.

The two WebP sheets use four rows and four columns with transparent gutters, indexed left to right from zero. docs/emblems.webp covers navigation, island actions, resources and account controls. docs/sigils.webp covers elemental marks, action glyphs, weather and items. Keep the crop proportions and precache both files. Provide an accessible name for every icon-only control.

Use the split island dock in landscape and two rows in portrait. Outside the island, reserve the left edge for navigation in landscape and the lower edge in portrait. Keep the current book filter visible after a refresh. Verify the active egg countdown with large resource counts, the Daily refresh control, the smallest shop dialog and keyboard focus. Run qa/interface-mobile.cjs with Playwright and Chromium at 320 × 568, 390 × 844, 568 × 320, 667 × 375 and 844 × 390. Also run the combat, sanctuary, evolution, island and breeding journeys before release.

## Shared design system

Development Center uses the same enamel panels, brass edges, gold plate and serif titles as the arena. The values live in `studio/development-center/tokens.json`, each with the game file it comes from. The game does not read that file, so changing the portal never changes the game. See [Functions Lab](FUNCTIONS-LAB.md#designsystem).

Keep one gold action per panel. Show a selected option with a gold outline and gold text, not with a gold plate. Keep decoration away from long text, and test new screens at 320 × 568 first.

# Sunspire · Growth and combat

Each of the 24 species has three separate illustrations with a shared nine-bone rig. Levels 1–4, 5–11 and 12–20 display Hatchling, Young and Adult respectively. BALANCE.growth sets the thresholds. Feeding changes the stage immediately. Levels 2, 7, 12, 15 and 20 grant a point each in [Dragon Progression](PROGRESSION.md). Adult specialists display an ornament that moves with their rig.

The Dragon Book displays the current stage by default. Other stages are previews. Changing a marking preserves the preview and equipping a marking preserves real growth. The first two age sheets contain hatchlings and the last two contain adults, each split into the original and Tides groups. Young dragons use the original sheets. Keep species IDs in the same atlas order. Precache all sheets for offline play and decode by group on demand.

Campaign and daily action previews use the damage formula from the battle engine. The three team controls show health and attack multipliers against the current opponent. Incoming power strikes highlight Guard. The pause screen contains sound settings and element rules. The Forge shortcut after campaign defeat uses normal unlock requirements. PvP uses the shared arena and elemental effects with its own server rules.

Run npm run studio, then the mobile test in QA-REPORT.md. Inspect all three stages at portrait and island sizes. Check the warning on turn 2, interrupt a cast, resume, switch and verify a single turn resolves. Test with reduced motion and with animations enabled.

## Dragon Evolution

The Evolution panel under Genes compares three stages of the same individual side by side. Its appearance, species and genetic traits are preserved. Tap a stage to inspect it. Replay evolution is available for each transition already reached. Replaying does not feed the dragon, grant stats or change its age.

The fourth meal into level 5 or 12 commits progress before the skippable reveal starts. BALANCE.evolutionMs controls presentation time. Reduced motion shows a static result. Stage anchors in docs/traits.mjs position inherited horns, wing fans and tail ornaments. The same values control the skeletal rig in src/armature.ts. The 24 sets of three illustrations share the existing offline atlas.

Run npm run island after changing anatomy or bone animation. npm run studio checks all 72 stage rigs. The Playwright journey in qa/evolution-mobile.cjs verifies both milestones, normal feeding, skipped and repeated reveals, offline persistence, the album and reduced motion.

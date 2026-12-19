# Combat 2.0

Both sides field three dragons. The front pair are larger. The gold ring marks the acting ally and selected enemy. Each combatant shows its element, name, remaining HP and health bar. In campaign, the multiplier next to each enemy compares its element with your current lead. The diamonds in the header show that lead's focus.

## Campaign

Tap a foe to preview damage and retaliation. Selection is free. Attack or use a charged skill to commit. A surviving target moves to the front and strikes back. A knockout prevents retaliation. Tap a living ally to spend a turn switching with reduced incoming damage. Guard and switching always face the front enemy, even after previewing another target.

Every third turn is a power strike. Perfect Guard grants two focus on that turn, up to three. Regular Guard grants one. Both recover up to eight HP before damage. Read the Guard preview to see incoming damage after mitigation. A basic hit adds one focus and a special spends two.

The first five stages split their original health budgets across three foes. All twelve stages can award three stars using the original trio, ordinary meals and building upgrades. Daily and friendly duels share the formation and spell visuals while retaining their server rules, fixed opposing lead and standard focus rewards.

## Art and checks

The Sunspire arena uses the portrait skeletons in src/armature.ts. Species profiles in docs/spells.mjs control cast trajectory, sweep, projectile count, silhouette and body movement. The two endpoints come from live portrait bounds. Reduced motion suppresses camera movement, projectiles and impact animations.

Run npm run island after editing the rig or spell profiles. Run npm run studio for gameplay, full campaign, server replay and balance checks. Run node qa/combat-mobile.cjs with Playwright and Chromium to test touch layouts, damage previews, power turns, interruption, victory, restart, offline play and simulated PvP.

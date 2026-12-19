# Dragon Sanctuary

Open Dragons → Dragon Sanctuary, or Genes → Sanctuary to visit a specific dragon. Tap either dragon in the clearing to inspect its growth stages and markings. Star an individual to keep it in Favorites. Use Friend to choose a second dragon, then Play together. The pair take turns leading. Each has a stable personality based on its individual ID. Renaming, feeding or moving the dragon never changes that personality. Visits are free and grant no combat advantages.

Search matches names, individual numbers, species, elements, rarity, mutations and personality. The sanctuary shows six visitors per page, the Dragon Book shows 24 entries, Wild Breeding shows 12 possible parents and Genes shows 10 offspring. Choose parents on different pages to pair them.

## Saves

The existing save format gains an optional favorites array of owned dragon IDs. No new account or reset is required. Older saves start with an empty list. The database now accepts a JSON object up to 1 MiB as measured by PostgreSQL after jsonb text formatting. This is a byte limit, so actual capacity depends on names, mutations and the rest of the save.

New projects use schema.sql. For installations using the previous 100,000-byte check, apply supabase/migrations/20261219170000_expand_dragon_progress.sql once. Ownership policies and revision checks are unchanged.

## Verification

Run npm run studio for the 1,000-dragon round trip and game rules. Run node qa/sanctuary-mobile.cjs with Playwright and Chromium for touch, offline, search, favorites and paired play.

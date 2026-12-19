alter table public.player_progress
  drop constraint player_progress_save_check,
  add constraint player_progress_save_check
  check (jsonb_typeof(save) = 'object' and octet_length(save::text) <= 1048576);

-- s2026.12.02c
create table if not exists private.remax_danisman(agent_id int primary key, ad text, ofis text, tel text, raw jsonb, at timestamptz default now());
-- public.ingest_remax: p_rows[].Contact (eklenti v4.11) → remax_danisman (yedek fn_backup 'danisman_once')
-- public.reos_emsal_liste: danisman_tel önce remax_danisman, sonra contacts; 'ben' (Özkan Gün)

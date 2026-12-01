-- s2026.12.01m: ekip içi mesaj + REOS geri bildirimi
create table if not exists private.ic_mesaj(id bigserial primary key, at timestamptz not null default now(), gonderen text not null, kime text not null, tur text not null default 'mesaj', metin text not null, is_id text, okundu_at timestamptz);
create index if not exists ic_mesaj_kime on private.ic_mesaj(kime, okundu_at);
-- public.reos_mesaj_gonder(p jsonb {kime, tur 'mesaj'|'geri_bildirim', metin, is_id}), public.reos_mesajlarim(p jsonb), public.reos_mesaj_okundu(); gözüyle modunda yazma kapalı. (tanımlar veritabanında)
-- 01.12 ayrıca: public.sb_tel_kuyrugu adayları da verir (fn_backup 'telkuyruk_once').

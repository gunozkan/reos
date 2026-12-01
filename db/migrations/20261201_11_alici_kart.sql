-- s2026.12.01k: kartta uyan alıcılar
create table if not exists private.alici_esles(fizbot_id text primary key, at timestamptz not null default now(), sayi int, liste jsonb);
-- private.alici_l(l listings): match_buyers(...,70) bütçesi uyanlar; 20 saat önbellek. (tanım veritabanında)
-- private.is_kart: 'alici_sayi' herkes için (kapanmamış işler), 'alicilar' (ad, tel, bütçe, puan; en çok 4) yalnız Özkan, tüm aşamalarda. Yedek: fn_backup tag 'alici_kart_once'.

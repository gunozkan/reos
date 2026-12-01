-- s2026.12.02a (tanımlar veritabanında; yedekler private.fn_backup tag 'konum_once')
-- private.site_anahtar(text), private.konum_dayanak(listings, timestamptz): 400 m benzer ilan m² medyanı (n>=5)
-- private.deger_v4_hesapla(listings): iç hesap + konum (×0,94 satış / ×0,96 kira; ağırlık a:0,25 b/c/a+d:0,5 diğer:0,85 yok:1) + Özkan değeri/250 m düzeltme + uyarılar + çapraz kontrol + 'kontrol' bayrağı
create table if not exists private.ozkan_deger(fizbot_id text primary key, deger numeric not null, motor numeric, at timestamptz not null default now(), by_who text, notu text);
-- public.reos_deger_yaz(p jsonb {fid, deger}); private.fiyat_ozet + kontrol/fizbot/ozkan/motor/aktif; public.reos_emsal_liste ozet.beklenen = motor_oneri, ozet.konum

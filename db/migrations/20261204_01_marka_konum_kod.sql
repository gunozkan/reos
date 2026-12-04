-- 04.12.2026 (Özkan, Galavia Esenevler 1354019712): uygulandı; yedek private.fn_backup tag 'marka_konum_once_20261204'
-- 1) private.ilan_site + trg_ilan_site: ilanların site bayrağı önbelleği (site_flags) — konum dayanağı için.
-- 2) private.konum_dayanak: site içi ilan yalnız site içi çevre ilanlarıyla, site dışı ilan site dışı olanlarla kıyaslanır; sonuçta 'site'.
-- 3) private.deger_v4c: "aynı site" (halka a) yalnız aynı ilçe + aynı mahallede ad eşleşirse. Aynı marka başka mahallede (Galavia Armağanevler ↔ Galavia Esenevler)
--    halka 'm': oda ±1, net ±%30 ise eş segment gibi havuza girer, site ağırlığı almaz. Emsallerde 'kod' = RE/MAX portföy no (remax_listings.code).
--    Geriye dönük test (private.bt_v4c_20261203, 331 satış): medyan hata %15,52 → %15,52; değişen 24 satışta ort. hata %18,8 → %18,5.
-- 4) private.deger_v4_hesapla: konum metninde "site içi / site dışı".
-- 5) public.reos_emsal_liste: halka 'm' → "AYNI MARKA, başka mahalle: ".
-- Fonksiyon tanımlarının tamamı veritabanında; eski halleri fn_backup'ta.
create table if not exists private.ilan_site (fizbot_id text primary key, site boolean, at timestamptz default now());

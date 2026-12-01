-- 01.12 gece: TCMB İstanbul KFE / YKKE (aylık) → değerleme endeksi = yerel RE/MAX çeyreklik × TCMB, geometrik ortalama
-- Geçmiş test (aynı motor, v4c): kira ort 19,6→19,7, medyan 15,0→14,9, ±%10 içi 33,0→35,5; satış ort 32,1→30,8, medyan 18,9→18,6, ±%10 31,0→31,4.
-- Yalnız TCMB: kira ±%10 36,5 ama satış ±%10 27,6 → karma seçildi.
create table if not exists private.tcmb_endeks(tur text, ay date, deger numeric, kaynak text, primary key(tur, ay));
-- veriler: 2025-01..2026-10 (KFE_IST Ekim 2026 = 233,1; YKKE_IST = 335,0). Ara aylar log-doğrusal; 2025 ayları yıllık değişimden.
create table if not exists private.endeks_yedek_20261201 as select 's' t, * from private.satis_endeks union all select 'k', * from private.kira_endeks;
-- private.refresh_satis_endeks(): yerel çeyreklik median oranı ile TCMB faktörünün geometrik ortalaması (gece 04:17 satis-stats işi çağırır)
-- private.tcmb_uygula(): satış endeksini yeniden kurar, kira endeksini (yedek × TCMB) günceller, değer önbelleğini eskitir.
-- Yeni TCMB ayı: insert into private.tcmb_endeks ... ; select private.tcmb_uygula(); select private.deger_v4_yenile(400);

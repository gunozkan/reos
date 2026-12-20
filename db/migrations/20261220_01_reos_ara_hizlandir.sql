-- 20.12.2026 sağlık bekçisi: reos_ara (Ara ekranı) 19.12 12:31'de 8 sn zaman aşımına düştü.
-- Neden: app.ara ilk CTE'de 18 bin aktif ilanın TÜM satırını (raw jsonb dahil) sıralıyordu;
-- rank_info/valuation_adj içindeki aramalar da indekssizdi. Çıktı aynı (karşılaştırmalı test: aynı ilanlar).
-- Yedek: private.fn_backup tag='saglik_20261220' (app.ara).
-- 1) app.ara: önce yalnız fizbot_id ile filtrele+sırala (limit 300), sonra satırları birleştir.
--    with c as (select l from public.listings l ... limit 300)
--    =>
--    with c0 as (select l.fizbot_id from public.listings l ... limit 300),
--         c as (select l from c0 join public.listings l on l.fizbot_id = c0.fizbot_id)
-- 2) İndeksler:
create index if not exists listings_yas_ref_idx on public.listings (county, district, tenure) include (building_age) where building_age is not null;
create index if not exists district_stats_arama_idx on private.district_stats (county, district, tenure, res, rooms);
-- Ölçüm (sıcak): '{}' ~2,75-3,4 sn -> ~2,3 sn; Ataşehir 3+1 2,4 -> 1,65 sn.

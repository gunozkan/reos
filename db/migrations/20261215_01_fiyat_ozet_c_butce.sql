-- 15.12.2026 sağlık bekçisi
-- Sorun: 14.12 12:40 UTC'de Sevilay'ın ilanbul ekranında reos_fiyatlar 8 sn sınırını aştı (önbellek henüz yoktu;
-- 13:43'te fiyat_ozet_cache ile düzeltildi). Kalan risk: önbellek ıskasında fiyat_ozet tek ilan için ~4.6 sn sürebiliyor;
-- 3 sn bütçe + 4.6 sn ≈ 8 sn sınırına çok yakın. Bütçe 1.5 sn'ye indirildi (aşılırsa null döner, cron 10 dk'da doldurur).
-- Yedek: private.fn_backup tag='saglik_20261215'
do $$ declare d text := pg_get_functiondef('private.fiyat_ozet_c(public.listings)'::regprocedure); n text;
begin n := replace(d, 'statement_timestamp() < interval ''3 seconds''', 'statement_timestamp() < interval ''1.5 seconds''');
if n = d then raise exception 'desen bulunamadi'; end if; execute n; end $$;

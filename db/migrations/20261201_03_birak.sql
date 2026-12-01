-- 01.12.2026 "Bırak": bizim vazgeçtiğimiz iş bir daha karşımıza çıkmasın
alter table public.pipeline add column if not exists birak text, add column if not exists birak_fiyat numeric;
-- private.birakilmis_ev(l listings): aynı telefon ya da aynı ev (ilçe, mahalle, oda, brüt ±3, kat ya da site) "Bırak" ile kapandıysa true;
--   'fiyat' nedeninde fiyat %10+ düşmüşse engel kalkar.
-- private.is_gecis: olaylar birak_fiyat / birak_ters / birak_uygun → kapandi; 'tekrar' ve 'ata' birak'ı temizler.
-- private.yeni_isler: not private.birakilmis_ev(l). private.huni_bakim: 1b adımı, fiyat %10+ düşen 'fiyat' bırakılanı bir kez geri açar.
-- Gövdeler canlıda; önceki hâller private.fn_backup tag 'birak_once_20261201'.

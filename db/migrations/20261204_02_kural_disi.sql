-- 04.12.2026 (Özkan): 5 M altı, dubleks, bodrum/kot/giriş/yüksek giriş/bahçe/zemin katı ve sahibinden dışı ilanlarla ilgilenmiyoruz.
-- Yedek: private.fn_backup tag 'kural_disi_once_20261204' (yeni_isler, yeniden_yayin, reos_ilan_bul).
create or replace function private.kural_disi_neden(p_price numeric, p_url text, p_rooms text, p_title text, p_floor text)
 returns text language sql immutable set search_path to '' as $f$
  select case
    when coalesce(p_url, '') !~* 'sahibinden\.com' then 'sahibinden dışı ilan'
    when p_price is not null and p_price < 5000000 then '5 M altı'
    when private.is_dubleks(p_rooms, p_title, p_floor) then 'dubleks'
    when coalesce(p_floor, '') ~ '^\s*-' or coalesce(p_floor, '') ~* 'bodrum|kot|bahçe|bahce|zemin|giriş|giris' or trim(coalesce(p_floor, '')) in ('0', 'Z', 'BK') then 'bodrum / giriş katı'
  end
$f$;
create or replace function private.kural_disi(l public.listings) returns text language sql stable set search_path to '' as $f$
  select private.kural_disi_neden(l.price, l.url, l.rooms, coalesce(l.raw->'sahibinden_detay'->>'baslik', l.title), l.floor)
$f$;
-- Uygulananlar (veritabanında): yeni_isler + yeniden_yayin süzgece bağlandı (kural_disi is null); reos_ilan_bul yalnız sahibinden ilanlarını döner ve 'kural_disi' alanı verir.
-- Toplu temizlik 04.12 13:20: MS'nin cevap vermediği 96 açık iş kapandı (45 "5 M altı", 21 "İlan kalktı, cevap yok", 13 "bodrum / giriş katı", 10 dubleks, 7 sahibinden dışı).
-- Önceki hali: private.pipeline_yedek_20261204. Açık kalan kural dışı tek iş: H0096 (MS cevap verdi, giriş katı) — Özkan'a soruldu.
-- DÜZELTME 04.12 13:35 (Özkan): 5 M kuralı yalnız SATILIK. private.kural_disi kiralıkta fiyatı yok sayar.
-- Yanlışlıkla kapanan 34 kiralık işten 23'ü (ilan aktif, başka kural yok) yedekteki haline geri döndü; 9'u ilan kalktığı için, 2'si giriş katı olduğu için kapalı kaldı (gerekçe düzeltildi).

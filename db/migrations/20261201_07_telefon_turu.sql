-- s2026.12.01i · Telefon turu (yalnız Özkan)
CREATE OR REPLACE FUNCTION public.reos_telefon_turu(p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
-- 01.12 Özkan: telefonu olmayan işler + aday ilanlar; Özkan masaüstünde açtıkça eklenti (ingest_sahibinden 'detay') numarayı yazar
declare r text := private.app_need(array['ozkan']); v jsonb; a jsonb;
  izle text[] := coalesce((select array_agg(t) from jsonb_array_elements_text(coalesce(p->'izle', '[]'::jsonb)) t), '{}');
  adet int := greatest(0, least(coalesce((p->>'aday')::int, 20), 50));
begin
  select coalesce(jsonb_agg(z.x order by z.x->>'acildi', z.x->>'sahip'), '[]') into v from (
    select jsonb_build_object('grup', 'is', 'id', pp.id, 'sahip', pp.owner_by, 'fid', l.fizbot_id,
      'baslik', concat_ws(' · ', replace(coalesce(l.district, pp.district), ' Mahallesi', ''), nullif(l.site_name, 'Belirtilmemiş'), l.rooms, l.gross_m2 || ' m²'),
      'fiyat', coalesce(l.price, pp.price), 'url', coalesce(pp.url, l.url), 'no', coalesce(pp.listing_no, l.source_listing_no),
      'acildi', case when l.raw ? 'detay_okundu' then 'evet' else 'hayır' end,
      'tel', nullif(regexp_replace(coalesce(pp.phone, l.phone1, ''), '\D', '', 'g'), '')) x
      from public.pipeline pp left join public.listings l on l.fizbot_id = pp.fizbot_id
     where pp.durum in ('atandi','temas','beklemede','cevap','liderde') and coalesce(l.status, 'Aktif') = 'Aktif'
       and (nullif(regexp_replace(coalesce(pp.phone, l.phone1, ''), '\D', '', 'g'), '') is null or pp.id = any(izle))
  ) z;
  select coalesce(jsonb_agg(z.x), '[]') into a from (
    select jsonb_build_object('grup', 'aday', 'fid', l.fizbot_id,
      'baslik', concat_ws(' · ', replace(l.district, ' Mahallesi', ''), nullif(l.site_name, 'Belirtilmemiş'), l.rooms, l.gross_m2 || ' m²'),
      'fiyat', l.price, 'url', l.url, 'no', l.source_listing_no, 'puan', rr.puan, 'acildi', case when l.raw ? 'detay_okundu' then 'evet' else 'hayır' end,
      'tel', nullif(regexp_replace(coalesce(l.phone1, ''), '\D', '', 'g'), '')) x
      from public.listings l join private.portfolio_radar rr on rr.fizbot_id = l.fizbot_id
     where l.status = 'Aktif' and coalesce(l.ownership,'') like '%FSBO%' and private.is_residential(l.type) and private.yakin_bolge(l.county, l.district)
       and ((nullif(regexp_replace(coalesce(l.phone1, ''), '\D', '', 'g'), '') is null and not (l.raw ? 'detay_okundu')) or l.fizbot_id = any(izle))
       and not exists (select 1 from public.pipeline q where q.fizbot_id = l.fizbot_id)
       and not private.is_dubleks(l.rooms, l.title, l.floor)
     order by rr.puan desc nulls last limit adet) z;
  return jsonb_build_object('ok', true, 'isler', v, 'adaylar', a,
    'ozet', jsonb_build_object(
      'fsbo_aktif', (select count(*) from public.listings l where l.status = 'Aktif' and coalesce(l.ownership,'') like '%FSBO%'),
      'fsbo_tel', (select count(*) from public.listings l where l.status = 'Aktif' and coalesce(l.ownership,'') like '%FSBO%' and nullif(regexp_replace(coalesce(l.phone1,''),'\D','','g'),'') is not null),
      'bugun_okunan', (select count(*) from public.listings l where l.raw ? 'detay_okundu' and (l.raw->>'detay_okundu')::timestamptz > (date_trunc('day', now() at time zone 'Europe/Istanbul') at time zone 'Europe/Istanbul')),
      'son_okuma', (select to_char(max((l.raw->>'detay_okundu')::timestamptz) at time zone 'Europe/Istanbul', 'DD.MM HH24:MI') from public.listings l where l.raw ? 'detay_okundu')));
end $function$;

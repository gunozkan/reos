-- 03.12 (Özkan): ekipte kaydı olmayan herhangi bir ilanı İlan bul / İşler ekranından elle atama.
-- Özkan herkese (kendisi dahil) verir; ekip üyesi yalnız kendine alabilir (reos_ata ile aynı kural).
create or replace function public.reos_ilan_ata(p_fid text, p_kime text)
 returns jsonb language plpgsql security definer set search_path to 'public','private'
as $function$
declare r text := private.app_need(array['ozkan','uye']); ben text := private.app_ad(); kime text; l public.listings; mevcut public.pipeline; yeni_id text;
begin
  select e.ad into kime from private.ekip e where e.aktif and e.ad = p_kime;
  if kime is null then return jsonb_build_object('ok', false, 'neden', 'Ekipte böyle biri yok'); end if;
  if r = 'uye' and kime <> ben then return jsonb_build_object('ok', false, 'neden', 'İşi yalnız Özkan dağıtabilir'); end if;
  select * into l from public.listings where fizbot_id = p_fid;
  if l.fizbot_id is null then return jsonb_build_object('ok', false, 'neden', 'İlan bulunamadı'); end if;
  select * into mevcut from public.pipeline p
   where p.fizbot_id = l.fizbot_id or (l.source_listing_no is not null and p.listing_no = l.source_listing_no)
   order by p.updated_at desc limit 1;
  if mevcut.id is not null then
    if mevcut.durum = 'kapandi' then return jsonb_build_object('ok', false, 'neden', 'Bu ilanın işi kapanmış (' || mevcut.id || '). İşler → Biten → Geri aç.'); end if;
    return public.reos_ata(mevcut.id, kime) || jsonb_build_object('id', mevcut.id);
  end if;
  insert into public.pipeline(stage, durum, durum_at, fizbot_id, listing_no, url, title, county, district, price, ownership, phone, owner_name, source, owner_by, attempts, atayan, atandi_at, next_followup_at, notes)
  values ('Aday', 'atandi', now(), l.fizbot_id, coalesce(l.source_listing_no, substring(l.url from '(\d{9,11})')), l.url,
          concat_ws(' ', replace(l.district,' Mahallesi',''), nullif(l.site_name,'Belirtilmemiş'), l.rooms, l.gross_m2 || ' m²'), l.county, l.district, l.price, l.ownership, l.phone1,
          coalesce(l.contact_name, l.raw->'sahibinden_detay'->>'ilan_sahibi'),
          'elle atama', kime, 0, ben, now(), (now() at time zone 'Europe/Istanbul')::date,
          to_char(now() at time zone 'Europe/Istanbul','DD.MM') || ' ' || ben || ': ' || private.yonelme(kime) || ' verildi (İlan bul)')
  returning id into yeni_id;
  insert into public.pipeline_history(pipeline_id, from_stage, to_stage, by_who, note) values (yeni_id, null, 'Aday', ben, 'Atama: ' || kime || ' (İlan bul)');
  return jsonb_build_object('ok', true, 'kim', kime, 'id', yeni_id, 'yeni', true);
end $function$;
revoke all on function public.reos_ilan_ata(text, text) from public, anon;
grant execute on function public.reos_ilan_ata(text, text) to authenticated;

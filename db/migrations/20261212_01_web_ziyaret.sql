-- 12.12.2026 · ozkangun.com ziyaret paneli (yalnız Özkan görür; sitede sayı gösterilmez)
-- Kaynak: private.site_olay (çerezsiz, IP'siz kendi sayacımız). Olay türleri: sayfa, wa, tel, eposta.
create or replace function public.reos_web_ziyaret(p jsonb default '{}') returns jsonb
language plpgsql stable security definer set search_path to '' as $$
declare r text := private.app_need(array['ozkan']);
  v_gun int := least(greatest(coalesce((p->>'gun')::int, 14), 1), 90);
begin
  return jsonb_build_object('ok', true, 'gun', v_gun,
    'gunluk', coalesce((
      select jsonb_agg(x order by x->>'tarih' desc) from (
        select jsonb_build_object(
          'tarih', g::date, 'etiket', to_char(g, 'DD.MM'),
          'ziyaretci', count(distinct o.oturum) filter (where o.olay = 'sayfa'),
          'sayfa', count(*) filter (where o.olay = 'sayfa'),
          'wa', count(*) filter (where o.olay = 'wa'),
          'tel', count(*) filter (where o.olay = 'tel'),
          'eposta', count(*) filter (where o.olay = 'eposta')) x
        from generate_series((now() at time zone 'Europe/Istanbul')::date - (v_gun - 1), (now() at time zone 'Europe/Istanbul')::date, interval '1 day') g
        left join private.site_olay o on (o.at at time zone 'Europe/Istanbul')::date = g::date
        group by g) s), '[]'::jsonb),
    'sayfalar', coalesce((
      select jsonb_agg(jsonb_build_object('yol', yol, 'n', n) order by n desc) from (
        select o.yol, count(*) n from private.site_olay o
        where o.olay = 'sayfa' and o.at > now() - make_interval(days => v_gun)
        group by o.yol order by 2 desc limit 10) s), '[]'::jsonb),
    'kaynaklar', coalesce((
      select jsonb_agg(jsonb_build_object('kaynak', kaynak, 'n', n) order by n desc) from (
        select coalesce(nullif(o.kaynak, ''), 'dogrudan') kaynak, count(distinct o.oturum) n from private.site_olay o
        where o.olay = 'sayfa' and o.at > now() - make_interval(days => v_gun)
        group by 1 order by 2 desc limit 10) s), '[]'::jsonb),
    'cihaz', coalesce((
      select jsonb_object_agg(cihaz, n) from (
        select coalesce(nullif(o.cihaz, ''), 'bilinmiyor') cihaz, count(distinct o.oturum) n from private.site_olay o
        where o.olay = 'sayfa' and o.at > now() - make_interval(days => v_gun)
        group by 1) s), '{}'::jsonb),
    'talep', (select count(*) from public.web_leads l where l.created_at > now() - make_interval(days => v_gun)),
    'ilk_kayit', (select to_char(min(o.at) at time zone 'Europe/Istanbul', 'DD.MM.YYYY') from private.site_olay o));
end $$;
grant execute on function public.reos_web_ziyaret(jsonb) to authenticated;

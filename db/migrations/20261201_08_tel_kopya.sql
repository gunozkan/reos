-- s2026.12.01j
create or replace function private.tel_bicim(t text) returns text language sql immutable as $$
  select case when length(d) >= 10 then '0 ' || substr(right(d,10),1,3) || ' ' || substr(right(d,10),4,3) || ' ' || substr(right(d,10),7,2) || ' ' || substr(right(d,10),9,2) end
  from (select regexp_replace(coalesce(t,''), '\D', '', 'g') d) x $$;
create or replace function private.tel_pipeline_kopya() returns trigger language plpgsql security definer set search_path to '' as $$
begin
  if private.tel_bicim(new.phone1) is not null and private.tel_bicim(old.phone1) is distinct from private.tel_bicim(new.phone1) then
    update public.pipeline set phone = private.tel_bicim(new.phone1) where fizbot_id = new.fizbot_id and phone is null;
  end if;
  return new;
end $$;
create trigger tel_pipeline_kopya after update of phone1 on public.listings for each row execute function private.tel_pipeline_kopya();
-- tek seferlik: update public.pipeline pp set phone = private.tel_bicim(l.phone1) from public.listings l where l.fizbot_id = pp.fizbot_id and pp.phone is null and private.tel_bicim(l.phone1) is not null;
create or replace function public.reos_tel_durum(p_fid text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare r text := private.app_need(array['ozkan']); o jsonb;
begin
  select jsonb_build_object('okundu', l.raw->>'detay_okundu', 'tel', private.tel_bicim(l.phone1), 'ad', coalesce(l.contact_name, l.raw->'sahibinden_detay'->>'ilan_sahibi'),
    'durum', l.status) into o from public.listings l where l.fizbot_id = p_fid;
  return coalesce(o, '{}'::jsonb);
end $$;
grant execute on function public.reos_tel_durum(text) to authenticated;

-- 10.12.2026 · Web talebinde tek dokunuş (Özkan: "müşteriye ikinci iş çıkarmayalım")
-- Form gelince: kişi CRM'e (KW + talep no; Sheets K numaralarıyla çakışmaz), görev kişiye bağlanır,
-- Özkan'ın zil kutusuna mesaj düşer. Telefon bildirimi REOS'ta #webtalep ekranını açar:
-- "WhatsApp'tan yaz" (hazır, kişiye özel ilk mesaj) ve "Rehbere ekle" (WEB Ad Mahalle Oda MS).

create or replace function private.web_rehber_adi(l public.web_leads) returns text
language sql immutable set search_path to '' as $$
  select btrim(regexp_replace(concat_ws(' ', 'WEB', btrim(l.ad), nullif(btrim(coalesce(l.mahalle,'')),''),
    nullif(btrim(coalesce(l.raw->>'site','')),''), nullif(btrim(coalesce(l.oda,'')),''),
    case when coalesce(l.tip,'') not in ('', 'Daire') then l.tip end, 'MS'), '\s+', ' ', 'g'));
$$;

create or replace function private.web_ilk_mesaj(l public.web_leads) returns text
language sql immutable set search_path to '' as $$
  select 'Merhaba ' || split_part(btrim(l.ad), ' ', 1) || ', ben RE/MAX DEHA''dan Özkan Gün. '
    || 'Sitem üzerinden ' || concat_ws(' ', nullif(btrim(coalesce(l.mahalle, l.ilce, '')),''), nullif(btrim(coalesce(l.raw->>'site','')),''),
         nullif(btrim(coalesce(l.oda,'')),''), lower(coalesce(nullif(l.tip,''), 'daire')))
    || ' için değerleme talebinizi aldım, teşekkür ederim. '
    || 'Size gerçekçi bir değer çıkarabilmem için '
    || case when coalesce(l.m2,'') = '' then 'brüt m²''yi, binanın yaklaşık yaşını ve kaçıncı katta olduğunu'
            else 'binanın yaklaşık yaşını ve kaçıncı katta olduğunu' end
    || ' paylaşabilir misiniz? Uygunsanız kısa bir telefon görüşmesi de yapabiliriz.';
$$;

create or replace function private.trg_web_task_crm() returns trigger
language plpgsql security definer set search_path to '' as $$
declare l public.web_leads; v_norm text; v_cid text; v_tel text;
begin
  begin
    select * into l from public.web_leads where id = (new.raw->>'web_lead_id')::bigint;
    if l.id is null then return new; end if;
    v_norm := right(regexp_replace(coalesce(l.tel,''), '\D', '', 'g'), 10);
    select c.id into v_cid from public.contacts c where c.phone_norm = v_norm order by c.id limit 1;
    if v_cid is null and length(v_norm) = 10 then
      v_cid := 'KW' || lpad(l.id::text, 4, '0');
      v_tel := '0 ' || substr(v_norm,1,3) || ' ' || substr(v_norm,4,3) || ' ' || substr(v_norm,7,2) || ' ' || substr(v_norm,9,2);
      insert into public.contacts(id, full_name, phone, roles, city, county, first_contact_source, first_contact_at, followup_status, next_followup_at, notes, created_at, updated_at)
      values (v_cid, btrim(l.ad) || ' (' || concat_ws(' ', nullif(l.mahalle,''), nullif(l.oda,'')) || ' MS, web değerleme)', v_tel,
              'Satıcı Adayı / Mülk Sahibi (kaynak: Web sitesi)', 'İstanbul', concat_ws(' / ', nullif(l.ilce,''), nullif(l.mahalle,'')),
              'Web sitesi (ozkangun.com değerleme formu)' || coalesce(' · ' || nullif(coalesce(l.raw->>'utm_source', l.raw->>'referrer'),''), ''),
              l.created_at, 'Sıcak', l.created_at,
              to_char(l.created_at at time zone 'Europe/Istanbul', 'DD.MM.YYYY HH24:MI') || ' web değerleme formu: ' ||
              concat_ws(', ', nullif(l.ilce,''), nullif(l.mahalle,''), nullif(l.tip,''), nullif(l.oda,''),
                        case when coalesce(l.m2,'') <> '' then l.m2 || ' m²' end, nullif(l.durum,'')) || '. Görev ' || new.id || '.',
              now(), now())
      on conflict (id) do nothing;
    end if;
    if v_cid is not null then
      update public.tasks set contact_id = v_cid where id = new.id and contact_id is null;
    end if;
    insert into private.ic_mesaj(gonderen, kime, tur, metin, is_id)
    values ('Web sitesi', 'Özkan', 'mesaj',
            'Yeni web talebi ' || new.id || ': ' || btrim(l.ad) || ' · ' || concat_ws(' / ', nullif(l.ilce,''), nullif(l.mahalle,'')) || ' · ' ||
            concat_ws(' ', nullif(l.tip,''), nullif(l.oda,''), case when coalesce(l.m2,'') <> '' then l.m2 || ' m²' end) || ' · ' || coalesce(nullif(l.durum,''),'-') ||
            E'\nRehbere: ' || private.web_rehber_adi(l), new.id);
  exception when others then null; -- CRM/zil hatası talebi asla engellemez
  end;
  return new;
end $$;

drop trigger if exists web_task_crm on public.tasks;
create trigger web_task_crm after insert on public.tasks
  for each row when (new.raw ? 'web_lead_id') execute function private.trg_web_task_crm();

-- Bildirim REOS'ta o talebin ekranını açsın
create or replace function public.web_talep_push_hedef(p_id bigint) returns jsonb
language plpgsql security definer set search_path to '' as $function$
declare l record; v_metin text;
begin
  select * into l from public.web_leads where id = p_id and created_at > now() - interval '10 minutes';
  if l is null then return jsonb_build_object('ok', false, 'neden', 'talep yok ya da eski'); end if;
  if exists (select 1 from private.push_log where baslik = 'Yeni web talebi: ' || l.task_id) then
    return jsonb_build_object('ok', false, 'neden', 'zaten bildirildi');
  end if;
  v_metin := l.ad || ' · ' || concat_ws(' / ', nullif(l.ilce,''), nullif(l.mahalle,''), nullif(btrim(coalesce(l.raw->>'site','')),'')) || ' · ' ||
             concat_ws(' ', nullif(l.tip,''), nullif(l.oda,''), case when coalesce(l.m2,'') <> '' then l.m2 || ' m²' end) ||
             ' · ' || coalesce(nullif(l.durum,''),'-') || ' · ' || l.tel ||
             case when coalesce(l.raw->>'utm_source', l.raw->>'referrer','') <> '' then ' · Kaynak: ' || left(coalesce(l.raw->>'utm_source', l.raw->>'referrer'), 40) else '' end ||
             ' · Dokun: WhatsApp + rehber';
  return jsonb_build_object('ok', true, 'baslik', 'Yeni web talebi: ' || l.task_id, 'metin', v_metin,
    'url', 'https://gunozkan.github.io/reos/#webtalep?id=' || l.task_id,
    'vapid', (select jsonb_build_object('pub', pub, 'priv', priv) from private.push_vapid where id = 1),
    'subs', (select coalesce(jsonb_agg(a.sub), '[]') from private.push_abonelik a where a.ad = 'Özkan'));
end $function$;

-- REOS ekranı: son web talepleri (Özkan)
create or replace function public.reos_web_talepler(p jsonb default '{}') returns jsonb
language plpgsql stable security definer set search_path to '' as $$
declare r text := private.app_need(array['ozkan']);
begin
  return jsonb_build_object('ok', true, 'talepler', coalesce((
    select jsonb_agg(x order by x->>'at' desc) from (
      select jsonb_build_object(
        'gorev', l.task_id, 'at', l.created_at, 'zaman', to_char(l.created_at at time zone 'Europe/Istanbul', 'DD.MM.YYYY HH24:MI'),
        'ad', l.ad, 'tel', l.tel, 'ilce', l.ilce, 'mahalle', l.mahalle, 'site', l.raw->>'site', 'tip', l.tip, 'oda', l.oda, 'm2', l.m2, 'durum', l.durum,
        'kaynak', coalesce(nullif(l.raw->>'utm_source',''), nullif(l.raw->>'referrer',''), 'doğrudan / bilinmiyor'),
        'durum_gorev', t.status, 'sonuc', t.result_note, 'kisi', t.contact_id, 'not', t.task,
        'rehber_adi', private.web_rehber_adi(l), 'ilk_mesaj', private.web_ilk_mesaj(l)) x
      from public.web_leads l left join public.tasks t on t.id = l.task_id
      where (coalesce(p->>'id','') = '' and l.created_at > now() - interval '60 days') or l.task_id = p->>'id'
      order by l.created_at desc limit 30) s), '[]'::jsonb));
end $$;
grant execute on function public.reos_web_talepler(jsonb) to authenticated;

-- 10.12 ek: rehber adında kaynak kodu (WEB-IG, WEB-WA, WEB-G, WEB-LI, WEB-YT, WEB-FB, WEB-KART, WEB-AI); site kısa linkleri ozkangun.com/ig, /wa, /g …
-- private.web_kaynak_kod(l) ve private.web_rehber_adi(l) canlıda (migration web_rehber_adi_kaynak).

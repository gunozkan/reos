-- Bütün fonksiyonların taban kopyası + her CREATE FUNCTION'da otomatik geçmiş
insert into private.fn_backup(tag, schema, name, def)
select 'taban_20261130', n.nspname, p.proname, pg_get_functiondef(p.oid)
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname in ('public','private','app') and p.prokind='f'
  and not exists (select 1 from pg_depend d where d.objid=p.oid and d.deptype='e');

create or replace function private.fn_gecmis_yaz() returns event_trigger
language plpgsql security definer set search_path = pg_catalog as $$
declare r record;
begin
  for r in select * from pg_event_trigger_ddl_commands()
           where object_type in ('function') and schema_name in ('public','private','app') loop
    insert into private.fn_backup(tag, schema, name, def)
    select 'oto', r.schema_name, p.proname, pg_get_functiondef(r.objid)
    from pg_proc p where p.oid = r.objid and p.prokind = 'f';
  end loop;
exception when others then null;
end $$;
create event trigger fn_gecmis on ddl_command_end when tag in ('CREATE FUNCTION') execute function private.fn_gecmis_yaz();

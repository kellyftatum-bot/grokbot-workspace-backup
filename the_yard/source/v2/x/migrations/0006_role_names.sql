do $$
declare r record;
begin
  for r in
    select conname
    from pg_constraint
    where conrelid = 'yard_members'::regclass
      and contype = 'c'
  loop
    execute format('alter table yard_members drop constraint %I', r.conname);
  end loop;
end $$;

update yard_members set role = 'dev' where role in ('owner', 'dev');
update yard_members set role = 'company' where role in ('master', 'company');
update yard_members set role = 'user' where role in ('member', 'user');

alter table yard_members drop constraint if exists yard_members_role_check;
alter table yard_members
  add constraint yard_members_role_check check (role in ('dev', 'company', 'user'));

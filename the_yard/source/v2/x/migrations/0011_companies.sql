create table if not exists companies (
  id text primary key,
  name text not null,
  fastfield boolean not null default false,
  created_at timestamptz not null default now()
);

insert into companies (id, name, fastfield)
values ('bonneville', 'Bonneville Equipment', true)
on conflict (id) do nothing;

insert into companies (id, name, fastfield)
select 'alder', 'Alder', false
where not exists (
  select 1 from companies where id = 'alder' or lower(name) in ('alder', 'alder chart')
);

alter table movements add column if not exists company_id text not null default 'bonneville';
alter table rental_units add column if not exists company_id text not null default 'bonneville';
alter table yard_members add column if not exists company_id text;

update yard_members
set company_id = 'bonneville'
where role <> 'dev' and (company_id is null or company_id = '');

drop index if exists rental_units_serial_key;
create unique index if not exists rental_units_company_serial
  on rental_units (company_id, lower(serial))
  where serial <> '';

create index if not exists movements_company_idx on movements (company_id, filed_at desc);

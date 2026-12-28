create table if not exists yard_members (
  user_id text primary key,
  email text not null,
  name text not null default '',
  role text not null check (role in ('dev', 'company', 'user')),
  created_at timestamptz not null default now()
);

create unique index if not exists yard_members_one_dev
  on yard_members (role) where role = 'dev';

create unique index if not exists yard_members_one_company
  on yard_members (role) where role = 'company';

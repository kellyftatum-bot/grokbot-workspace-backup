create table if not exists yard_sync (
  id text primary key,
  cursor_end text not null default '',
  cursor_page integer not null default 0,
  caught_up boolean not null default false
);

insert into yard_sync (id) values ('fastfield') on conflict (id) do nothing;

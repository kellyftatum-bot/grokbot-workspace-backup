create table if not exists rental_units (
  id text primary key,
  model text not null default '',
  serial text not null default '',
  stock_no text not null default '',
  status text not null default 'available',
  location text not null default '',
  customer text not null default '',
  hours text not null default '',
  attachment text not null default '',
  specs text not null default '',
  updated_at timestamptz not null default now()
);

create unique index if not exists rental_units_serial_key
  on rental_units (lower(serial))
  where serial <> '';

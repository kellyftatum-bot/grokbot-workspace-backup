create table if not exists movements (
  id text primary key,
  filed_at timestamptz not null,
  loaded_at timestamptz not null default now(),
  yard text not null default '',
  model text not null default '',
  stock_no text not null default '',
  serial text not null default '',
  attachment text not null default '',
  direction text not null default '',
  from_place text not null default '',
  to_place text not null default '',
  hours text not null default '',
  customer text not null default '',
  hauled_by text not null default '',
  submitted_by text not null default '',
  notes text not null default '',
  filename text not null default '',
  raw_text text not null default '',
  fields_json text not null default '[]',
  completeness text not null default 'filename',
  fingerprint text not null unique
);

create index if not exists movements_filed_idx on movements (filed_at desc);
create index if not exists movements_stock_idx on movements (stock_no);

-- Real Machine Movement emails from the yard inbox. The PDF name is
-- yard, model, stock, then attachment or serial. The rest of each slip
-- fills in when that PDF is dropped on the desk.
insert into movements (
  id, filed_at, yard, model, stock_no, serial, attachment, filename, notes, completeness, fingerprint
) values
  ('m-52422', '2026-10-29T13:43:53Z', 'Springville', 'SVL65-2S', '52422', '', '',
   'Springville,SVL65-2S,52422,.$subform_1$.pdf',
   'From this morning''s Machine Movement email. Drop that PDF to fill hours, where it went, and who moved it.',
   'filename', 'mail:1a187e7241f8c4aa'),
  ('m-29545', '2026-10-28T23:11:35Z', 'Sandy', 'SVL75-2', '29545', '', 'Bucket',
   'Sandy,SVL75-2,29545,Bucket$subform_1$.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a184c8869048842'),
  ('m-21705', '2026-10-28T22:55:34Z', 'Sandy', 'SVL75-3', '21705', '', 'Bucket',
   'Sandy,SVL75-3,21705,Bucket$subform_1$.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a184b9de08022f9'),
  ('m-43894', '2026-10-28T22:13:09Z', 'St. George', 'SSV75', '43894', '', '',
   'St. George,SSV75 ,43894,na.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a1849309fe9c592'),
  ('m-45383', '2026-10-28T22:10:05Z', 'St. George', 'SSV75', '45383', '', '',
   'St. George,SSV75 ,45383,na .pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a18490392dbe86e'),
  ('m-45396', '2026-10-28T22:07:16Z', 'St. George', 'SSV75', '45396', '', '',
   'St. George,SSV75 ,45396,na.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a1848da44f6b640'),
  ('m-43807', '2026-10-28T22:04:25Z', 'St. George', 'SSV75', '43807', '', '',
   'St. George,SSV75 ,43807,na .pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a1848b0dcfa429e'),
  ('m-12078', '2026-10-28T21:14:10Z', 'Sandy', 'KX040-5', '12078', '3007', '',
   'Sandy,KX040-5,12078,3007$subform_1$.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a1845d0689db1a3'),
  ('m-47819', '2026-10-28T20:29:49Z', 'Springville', 'SVL75-3', '47819', '2442222', '',
   'Springville,svl75-3 ,47819,2442222.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a184346e3d149ab'),
  ('m-50231', '2026-10-28T19:30:41Z', 'Sandy', 'SVL75-3HCC', '50231', '2441583', '',
   'Sandy,svl75-3hcc,50231,2441583.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a183fe48c6983bf'),
  ('m-39930', '2026-10-28T19:16:06Z', 'St. George', 'MX5400', '39930', 'g6633', '',
   'St. George,mx5400,39930,g6633.pdf',
   'From the Machine Movement email. Drop that PDF to fill the rest of the slip.',
   'filename', 'mail:1a183f0eeb1a79ec')
on conflict (fingerprint) do nothing;

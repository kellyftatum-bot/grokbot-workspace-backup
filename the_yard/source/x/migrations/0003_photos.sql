alter table movements add column if not exists photos_json text not null default '[]';
alter table movements add column if not exists media_state text not null default '';

drop index if exists yard_members_one_company;

alter table yard_members add column if not exists locked boolean not null default false;
alter table yard_members add column if not exists failed_attempts integer not null default 0;

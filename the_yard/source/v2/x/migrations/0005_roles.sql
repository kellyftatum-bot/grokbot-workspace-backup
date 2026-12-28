alter table yard_members drop constraint if exists yard_members_role_check;

update yard_members set role = 'dev' where role = 'owner';
update yard_members set role = 'company' where role = 'master';
update yard_members set role = 'user' where role = 'member';

alter table yard_members drop constraint if exists yard_members_role_check;
alter table yard_members add constraint yard_members_role_check check (role in ('dev', 'company', 'user'));

drop index if exists yard_members_one_owner;
drop index if exists yard_members_one_master;

create unique index if not exists yard_members_one_dev
  on yard_members (role) where role = 'dev';

create unique index if not exists yard_members_one_company
  on yard_members (role) where role = 'company';

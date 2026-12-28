update "user"
set email = 'theyardnowhq@gmail.com', name = 'Kelly', "updatedAt" = now()
where lower(email) = 'kelly.f.tatum@gmail.com'
  and not exists (select 1 from "user" where lower(email) = 'theyardnowhq@gmail.com');

update yard_members
set email = 'theyardnowhq@gmail.com', name = 'Kelly'
where lower(email) = 'kelly.f.tatum@gmail.com';

insert into "user" (id, name, email, "emailVerified", "createdAt", "updatedAt")
select 'bd1dc153-f2bf-4c15-a484-2384f2d35a4c', 'Kelly', 'theyardnowhq@gmail.com', true, now(), now()
where not exists (select 1 from "user" where lower(email) = 'theyardnowhq@gmail.com');

insert into "account" (id, "accountId", "providerId", "userId", password, "createdAt", "updatedAt")
select
  '7c2a1e44-6b90-4d1a-9f33-0a51e8c4b217',
  'bd1dc153-f2bf-4c15-a484-2384f2d35a4c',
  'credential',
  'bd1dc153-f2bf-4c15-a484-2384f2d35a4c',
  '91650f0fe4ff0dfe857926b6ef6993a8:61a7baac5d2c933ea9ed641744999038684d362372ba7b8e03e6734d9fb1e996406c084c1753831838a1ba33c3aafde3508c6e8e92f570e82b4c49a666ddcabe',
  now(),
  now()
where exists (select 1 from "user" where id = 'bd1dc153-f2bf-4c15-a484-2384f2d35a4c')
  and not exists (
    select 1 from "account"
    where "userId" = 'bd1dc153-f2bf-4c15-a484-2384f2d35a4c' and "providerId" = 'credential'
  );

insert into yard_members (user_id, email, name, role)
select 'bd1dc153-f2bf-4c15-a484-2384f2d35a4c', 'theyardnowhq@gmail.com', 'Kelly', 'dev'
where exists (select 1 from "user" where id = 'bd1dc153-f2bf-4c15-a484-2384f2d35a4c')
  and not exists (select 1 from yard_members where role in ('dev', 'owner'))
  and not exists (select 1 from yard_members where user_id = 'bd1dc153-f2bf-4c15-a484-2384f2d35a4c');

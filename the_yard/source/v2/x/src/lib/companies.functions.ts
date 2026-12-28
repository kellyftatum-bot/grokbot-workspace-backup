import { randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import { requireMember, type YardSeat } from "@/lib/people.functions";

export type YardCompany = {
  id: string;
  name: string;
  fastfield: boolean;
  domain: string;
};

const BONNEVILLE = "bonneville";

export async function ensureCompanies(sql: Awaited<ReturnType<typeof getSql>>) {
  await sql.query(`create table if not exists companies (
    id text primary key,
    name text not null,
    fastfield boolean not null default false,
    created_at timestamptz not null default now()
  )`);
  await sql.query(
    `insert into companies (id, name, fastfield) values ($1, 'Bonneville Equipment', true) on conflict (id) do nothing`,
    [BONNEVILLE],
  );
  await sql.query(`alter table companies add column if not exists domain text not null default ''`);
  await sql.query(`alter table companies add column if not exists fastfield_email text not null default ''`);
  await sql.query(`alter table companies add column if not exists fastfield_password text not null default ''`);
  await sql.query(
    `update companies set
       domain = case when domain = '' then 'theyardbec.com' else domain end,
       fastfield = true,
       fastfield_email = case when fastfield_email = '' then '' else fastfield_email end,
       fastfield_password = case when fastfield_password = '' then '' else fastfield_password end
     where id = $1`,
    [BONNEVILLE],
  );
  await sql.query(
    `insert into companies (id, name, fastfield)
     select 'alder', 'Alder', false
     where not exists (
       select 1 from companies where id = 'alder' or lower(name) in ('alder', 'alder chart')
     )`,
  );
  await sql.query(
    `insert into companies (id, name, fastfield)
     select 'defense-stack', 'Defense Stack', false
     where not exists (
       select 1 from companies where id = 'defense-stack' or lower(name) = 'defense stack'
     )`,
  );
  await sql.query(
    `insert into companies (id, name, fastfield)
     select 'patchwork', 'PatchWork', false
     where not exists (
       select 1 from companies where id = 'patchwork' or lower(name) in ('patchwork', 'patch work')
     )`,
  );
  await sql.query(`alter table movements add column if not exists company_id text not null default 'bonneville'`);
  await sql.query(`alter table yard_members add column if not exists company_id text`);
  await sql.query(`create table if not exists rental_units (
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
    updated_at timestamptz not null default now(),
    company_id text not null default 'bonneville'
  )`);
  await sql.query(`alter table rental_units add column if not exists company_id text not null default 'bonneville'`);
  await sql.query(
    `update yard_members set company_id = $1 where role <> 'dev' and (company_id is null or company_id = '')`,
    [BONNEVILLE],
  );
  try {
    await sql.query(`alter table rental_units add column if not exists company_id text not null default 'bonneville'`);
    await sql.query(`drop index if exists rental_units_serial_key`);
    await sql.query(
      `create unique index if not exists rental_units_company_serial on rental_units (company_id, lower(serial)) where serial <> ''`,
    );
  } catch {
    // The rental table is created the first time that screen opens.
  }
}

export async function activeCompany(userId: string, requested: string): Promise<YardCompany & { seat: YardSeat }> {
  const seat = await requireMember(userId);
  const sql = await getSql();
  await ensureCompanies(sql);
  const wanted = seat.role === "dev" ? requested.trim() : seat.companyId;
  if (!wanted) throw new Error("Pick a company first.");
  if (seat.role !== "dev" && requested && requested !== seat.companyId) {
    throw new Error("That company isn't yours.");
  }
  const rows = await sql.query<{ id: string; name: string; fastfield: boolean; domain: string }>(
    `select id, name, fastfield, domain from companies where id = $1 limit 1`,
    [wanted],
  );
  const company = rows[0];
  if (!company) throw new Error("That company isn't on The Yard.");
  return { ...company, fastfield: Boolean(company.fastfield), domain: company.domain ?? "", seat };
}

export const listCompanies = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const seat = await requireMember(context.userId);
    if (seat.role !== "dev") throw new Error("Only the dev login sees every company.");
    const sql = await getSql();
    await ensureCompanies(sql);
    const rows = await sql.query<{ id: string; name: string; fastfield: boolean; domain: string; slips: number; rentals: number; people: number }>(
      `select c.id, c.name, c.fastfield, c.domain,
         (select count(*)::int from movements m where m.company_id = c.id) as slips,
         (select count(*)::int from rental_units r where r.company_id = c.id) as rentals,
         (select count(*)::int from yard_members p where p.company_id = c.id) as people
       from companies c
       order by c.created_at`,
    );
    return {
      companies: rows.map((row) => ({
        id: row.id,
        name: row.name,
        fastfield: Boolean(row.fastfield),
        domain: row.domain ?? "",
        slips: Number(row.slips),
        rentals: Number(row.rentals),
        people: Number(row.people),
      })),
    };
  });

export const addCompany = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { name: string }) => ({ name: input.name.replace(/\s+/g, " ").trim().slice(0, 80) }))
  .handler(async ({ data, context }) => {
    const seat = await requireMember(context.userId);
    if (seat.role !== "dev") throw new Error("Only the dev login can add a company.");
    if (data.name.length < 2) throw new Error("The company needs a name.");
    const sql = await getSql();
    await ensureCompanies(sql);
    const id = `${data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24) || "company"}-${randomUUID().slice(0, 8)}`;
    await sql.query(`insert into companies (id, name) values ($1, $2)`, [id, data.name]);
    return { id, name: data.name, fastfield: false, domain: "" };
  });

function cleanHost(value: string): string {
  return value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "").slice(0, 80);
}

export async function fastFieldAuthForCompany(companyId: string): Promise<{ email: string; password: string } | null> {
  const sql = await getSql();
  await ensureCompanies(sql);
  const rows = await sql.query<{ email: string; password: string; fastfield: boolean }>(
    `select fastfield_email as email, fastfield_password as password, fastfield from companies where id = $1 limit 1`,
    [companyId],
  );
  const row = rows[0];
  if (!row?.fastfield || !row.email || !row.password) return null;
  return { email: row.email, password: row.password };
}

export async function fastFieldAuthForPhoto(file: string): Promise<{ email: string; password: string } | null> {
  const sql = await getSql();
  await ensureCompanies(sql);
  const rows = await sql.query<{ email: string; password: string }>(
    `select c.fastfield_email as email, c.fastfield_password as password
     from movements m
     join companies c on c.id = m.company_id
     where c.fastfield = true and c.fastfield_password <> '' and strpos(m.photos_json, $1) > 0
     limit 1`,
    [file],
  );
  const row = rows[0];
  if (!row?.email || !row.password) return null;
  return row;
}

export const deskAtHost = createServerFn({ method: "GET" })
  .validator((input: { host?: string } | undefined) => ({ host: cleanHost(input?.host ?? "") }))
  .handler(async ({ data }) => {
    if (!data.host || data.host === "theyardnow.com" || data.host === "localhost") return { company: null };
    const sql = await getSql();
    await ensureCompanies(sql);
    const rows = await sql.query<{ id: string; name: string; fastfield: boolean; domain: string }>(
      `select id, name, fastfield, domain from companies where lower(domain) = $1 and domain <> '' limit 1`,
      [data.host],
    );
    const company = rows[0];
    if (!company) return { company: null };
    return {
      company: { id: company.id, name: company.name, fastfield: Boolean(company.fastfield), domain: company.domain },
    };
  });

export const deskSettings = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { companyId?: string } | undefined) => ({ companyId: (input?.companyId ?? "").trim().slice(0, 40) }))
  .handler(async ({ data, context }) => {
    const company = await activeCompany(context.userId, data.companyId);
    if (company.seat.role !== "dev") throw new Error("Only the dev login changes a desk.");
    const sql = await getSql();
    const rows = await sql.query<{ fastfield: boolean; email: string; domain: string; has_password: boolean }>(
      `select fastfield, fastfield_email as email, domain, fastfield_password <> '' as has_password
       from companies where id = $1`,
      [company.id],
    );
    const row = rows[0];
    return {
      fastfield: Boolean(row?.fastfield),
      email: row?.email ?? "",
      domain: row?.domain ?? "",
      hasPassword: Boolean(row?.has_password),
    };
  });

export const saveDeskSettings = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { companyId?: string; fastfield?: boolean; email?: string; password?: string; domain?: string }) => input)
  .handler(async ({ data, context }) => {
    const company = await activeCompany(context.userId, data.companyId ?? "");
    if (company.seat.role !== "dev") throw new Error("Only the dev login changes a desk.");
    const email = (data.email ?? "").trim().toLowerCase().slice(0, 120);
    const domain = cleanHost(data.domain ?? "");
    const password = (data.password ?? "").slice(0, 80);
    const fastfield = Boolean(data.fastfield);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That FastField email doesn't look right.");
    if (domain && !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) throw new Error("Enter a domain like theyardbec.com.");
    const sql = await getSql();
    if (domain) {
      const taken = await sql.query<{ id: string }>(
        `select id from companies where lower(domain) = $1 and id <> $2 limit 1`,
        [domain, company.id],
      );
      if (taken[0]) throw new Error("Another desk already uses that domain.");
    }
    await sql.query(
      `update companies set
         fastfield = $2,
         domain = $3,
         fastfield_email = $4,
         fastfield_password = case when $5 = '' then fastfield_password else $5 end
       where id = $1`,
      [company.id, fastfield, domain, email, password],
    );
    return { ok: true as const, fastfield, domain };
  });

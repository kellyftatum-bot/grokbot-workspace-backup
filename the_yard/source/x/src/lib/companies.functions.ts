import { randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import { requireMember, type YardSeat } from "@/lib/people.functions";

export type YardCompany = {
  id: string;
  name: string;
  fastfield: boolean;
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
  const rows = await sql.query<{ id: string; name: string; fastfield: boolean }>(
    `select id, name, fastfield from companies where id = $1 limit 1`,
    [wanted],
  );
  const company = rows[0];
  if (!company) throw new Error("That company isn't on The Yard.");
  return { ...company, fastfield: Boolean(company.fastfield), seat };
}

export const listCompanies = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const seat = await requireMember(context.userId);
    if (seat.role !== "dev") throw new Error("Only the dev login sees every company.");
    const sql = await getSql();
    await ensureCompanies(sql);
    const rows = await sql.query<{ id: string; name: string; fastfield: boolean; slips: number; rentals: number; people: number }>(
      `select c.id, c.name, c.fastfield,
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
    return { id, name: data.name, fastfield: false };
  });

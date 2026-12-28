import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";

export type YardRole = "dev" | "company" | "user";

export type YardSeat = {
  userId: string;
  email: string;
  name: string;
  role: YardRole;
  locked: boolean;
  companyId: string;
  companyName: string;
  fastfield: boolean;
};

function asRole(value: string): YardRole {
  if (value === "dev" || value === "owner") return "dev";
  if (value === "company" || value === "master") return "company";
  return "user";
}

export async function memberByUserId(userId: string): Promise<YardSeat | null> {
  const sql = await getSql();
  await ensurePeopleColumns(sql);
  const { ensureCompanies } = await import("@/lib/companies.functions");
  await ensureCompanies(sql);
  const rows = await sql.query<{ user_id: string; email: string; name: string; role: string; locked: boolean; company_id: string | null; company_name: string | null; fastfield: boolean | null }>(
    `select m.user_id, m.email, m.name, m.role, m.locked, m.company_id, c.name as company_name, c.fastfield
     from yard_members m
     left join companies c on c.id = m.company_id
     where m.user_id = $1 limit 1`,
    [userId],
  );
  const row = rows[0];
  if (!row) return null;
  return {
    userId: row.user_id,
    email: row.email,
    name: row.name,
    role: asRole(row.role),
    locked: Boolean(row.locked),
    companyId: row.company_id ?? "",
    companyName: row.company_name ?? "",
    fastfield: Boolean(row.fastfield),
  };
}

async function ensurePeopleColumns(sql: Awaited<ReturnType<typeof getSql>>) {
  await sql.query(`alter table yard_members add column if not exists locked boolean not null default false`);
  await sql.query(`alter table yard_members add column if not exists failed_attempts integer not null default 0`);
  await sql.query(`drop index if exists yard_members_one_company`);
}

export async function requireMember(userId: string): Promise<YardSeat> {
  const seat = await memberByUserId(userId);
  if (!seat) throw new Error("This login is not on the yard.");
  if (seat.locked) throw new Error("This login is locked. The dev login has to unlock it.");
  return seat;
}

export const yardHasOwner = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql.query<{ ok: number }>(
    `select 1 as ok from yard_members where role in ('dev', 'owner') limit 1`,
  );
  return { hasOwner: Boolean(rows[0]) };
});

export const whoAmI = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const dev = await sql.query<{ user_id: string }>(
      `select user_id from yard_members where role in ('dev', 'owner') limit 1`,
    );
    if (!dev[0]) {
      const first = await sql.query<{ user_id: string }>(
        `select user_id from yard_members order by created_at asc limit 1`,
      );
      if (first[0]) {
        await sql.query(`update yard_members set role = 'dev' where user_id = $1`, [first[0].user_id]);
      }
    }
    return memberByUserId(context.userId);
  });

export const claimOwner = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const owners = await sql.query<{ user_id: string }>(
      `select user_id from yard_members where role = 'dev' limit 1`,
    );
    if (owners[0]) throw new Error("The yard already has a dev login.");
    const users = await sql.query<{ email: string; name: string }>(
      `select email, name from "user" where id = $1`,
      [context.userId],
    );
    const user = users[0];
    if (!user?.email) throw new Error("Sign in first.");
    await sql.query(
      `insert into yard_members (user_id, email, name, role) values ($1, $2, $3, 'dev')`,
      [context.userId, user.email.toLowerCase(), user.name || user.email],
    );
    return { ok: true as const };
  });

export const listPeople = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { companyId?: string } | undefined) => ({ companyId: (input?.companyId ?? "").trim().slice(0, 40) }))
  .handler(async ({ context, data }) => {
    const { activeCompany } = await import("@/lib/companies.functions");
    const company = await activeCompany(context.userId, data.companyId);
    if (company.seat.role === "user") throw new Error("Only the dev login or the company login can see logins.");
    const sql = await getSql();
    const rows = await sql.query<{ user_id: string; email: string; name: string; role: string; locked: boolean }>(
      `select user_id, email, name, role, locked from yard_members
       where company_id = $1 and role <> 'dev'
       order by case role when 'company' then 0 else 1 end, name`,
      [company.id],
    );
    return {
      me: company.seat,
      people: rows.map((row) => ({
        userId: row.user_id,
        email: row.email,
        name: row.name,
        role: asRole(row.role),
        locked: Boolean(row.locked),
        companyId: company.id,
        companyName: company.name,
        fastfield: company.fastfield,
      })),
    };
  });

export const addPerson = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { name: string; email: string; password: string; role: "company" | "user"; companyId?: string }) => input)
  .handler(async ({ context, data }) => {
    const { activeCompany } = await import("@/lib/companies.functions");
    const company = await activeCompany(context.userId, data.companyId ?? "");
    const me = company.seat;
    const role = data.role === "company" ? "company" : "user";
    if (me.role === "user") throw new Error("You can't add logins.");
    if (role === "company" && me.role !== "dev") throw new Error("Only the dev login sets a manager login.");
    const name = data.name.replace(/\s+/g, " ").trim().slice(0, 80);
    const email = data.email.trim().toLowerCase();
    const password = data.password;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That email doesn't look right.");
    if (password.length < 8 || password.length > 72) throw new Error("Password needs 8 to 72 characters.");
    const sql = await getSql();
    const { auth } = await import("@/lib/auth/server");
    const { hashPassword } = await import("better-auth/crypto");
    const hash = await hashPassword(password);
    let userId = "";
    try {
      const ctx = await auth.$context;
      const created = await ctx.internalAdapter.createUser({
        email,
        name: name || email,
        emailVerified: false,
      });
      userId = created?.id ?? "";
      if (!userId) throw new Error("Could not create that login.");
      await ctx.internalAdapter.linkAccount({
        userId,
        providerId: "credential",
        accountId: userId,
        password: hash,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (!/exist|duplicate|unique/i.test(message)) throw new Error(message || "Could not create that login.");
      const existing = await sql.query<{ id: string }>(
        `select id from "user" where lower(email) = $1 limit 1`,
        [email],
      );
      const found = existing[0]?.id ?? "";
      if (!found) throw new Error("That email already has a login.");
      const member = await sql.query<{ user_id: string }>(
        `select user_id from yard_members where user_id = $1 or lower(email) = $2 limit 1`,
        [found, email],
      );
      if (member[0]) throw new Error("That email already has a login.");
      await sql.query(`update "user" set name = $2, "updatedAt" = now() where id = $1`, [found, name || email]);
      const updated = await sql.query<{ id: string }>(
        `update "account" set password = $1, "updatedAt" = now() where "userId" = $2 and "providerId" = 'credential' returning id`,
        [hash, found],
      );
      if (!updated[0]) throw new Error("That email is still stuck. Try it once more.");
      userId = found;
    }
    if (!userId) throw new Error("Could not create that login.");
    await sql.query(
      `insert into yard_members (user_id, email, name, role, company_id) values ($1, $2, $3, $4, $5)`,
      [userId, email, name || email, role, company.id],
    );
    return { ok: true as const };
  });

export const removePerson = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string }) => input)
  .handler(async ({ context, data }) => {
    const me = await requireMember(context.userId);
    if (data.userId === me.userId) throw new Error("You can't remove your own login here.");
    const sql = await getSql();
    const rows = await sql.query<{ role: string; company_id: string | null }>(
      `select role, company_id from yard_members where user_id = $1`,
      [data.userId],
    );
    const role = rows[0]?.role;
    if (!role) throw new Error("That login is already gone.");
    if (role === "dev") throw new Error("The dev login stays.");
    if (me.role !== "dev" && rows[0]?.company_id !== me.companyId) throw new Error("That login is on another company.");
    if (role === "company" && me.role !== "dev") throw new Error("Only the dev login can remove a manager login.");
    if (me.role === "user") throw new Error("You can't remove logins.");
    const gone = await sql.query<{ email: string }>(
      `delete from yard_members where user_id = $1 returning email`,
      [data.userId],
    );
    await sql.query(`delete from "user" where id = $1`, [data.userId]);
    const email = gone[0]?.email?.toLowerCase() ?? "";
    if (email) await sql.query(`delete from "verification" where lower(identifier) = $1`, [email]);
    return { ok: true as const };
  });

export const setPersonPassword = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string; password: string }) => input)
  .handler(async ({ context, data }) => {
    const me = await requireMember(context.userId);
    if (me.role !== "dev") throw new Error("Only the dev login can reset a password.");
    if (data.userId === me.userId) throw new Error("Change your own password by signing in. This is for other logins.");
    const password = data.password;
    if (password.length < 8 || password.length > 72) throw new Error("Password needs 8 to 72 characters.");
    const sql = await getSql();
    const rows = await sql.query<{ role: string }>(`select role from yard_members where user_id = $1`, [data.userId]);
    if (!rows[0]) throw new Error("That login is already gone.");
    if (rows[0].role === "dev") throw new Error("The dev login password stays as it is.");
    const { hashPassword } = await import("better-auth/crypto");
    const hash = await hashPassword(password);
    const updated = await sql.query<{ id: string }>(
      `update "account" set password = $1, "updatedAt" = now() where "userId" = $2 and "providerId" = 'credential' returning id`,
      [hash, data.userId],
    );
    if (!updated[0]) throw new Error("That login has no password to reset.");
    await sql.query(
      `update yard_members set locked = false, failed_attempts = 0 where user_id = $1`,
      [data.userId],
    );
    await sql.query(`delete from "session" where "userId" = $1`, [data.userId]);
    return { ok: true as const };
  });

export const setPersonLock = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string; locked: boolean }) => input)
  .handler(async ({ context, data }) => {
    const me = await requireMember(context.userId);
    if (me.role !== "dev") throw new Error("Only the dev login can lock or unlock a login.");
    if (data.userId === me.userId) throw new Error("You can't lock your own login.");
    const sql = await getSql();
    const rows = await sql.query<{ role: string }>(`select role from yard_members where user_id = $1`, [data.userId]);
    if (!rows[0]) throw new Error("That login is already gone.");
    if (rows[0].role === "dev") throw new Error("The dev login stays unlocked.");
    await sql.query(
      `update yard_members set locked = $2, failed_attempts = case when $2 then failed_attempts else 0 end where user_id = $1`,
      [data.userId, data.locked],
    );
    if (data.locked) await sql.query(`delete from "session" where "userId" = $1`, [data.userId]);
    return { ok: true as const };
  });

export const signInGate = createServerFn({ method: "POST" })
  .validator((input: { email: string; result: "check" | "fail" | "ok" }) => input)
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    const sql = await getSql();
    await ensurePeopleColumns(sql);
    const rows = await sql.query<{ locked: boolean; failed_attempts: number }>(
      `select locked, failed_attempts from yard_members where lower(email) = $1 limit 1`,
      [email],
    );
    const row = rows[0];
    if (!row) return { locked: false };
    if (data.result === "check") return { locked: Boolean(row.locked) };
    if (data.result === "ok") {
      if (!row.locked) {
        await sql.query(`update yard_members set failed_attempts = 0 where lower(email) = $1`, [email]);
      }
      return { locked: Boolean(row.locked) };
    }
    if (row.locked) return { locked: true };
    const attempts = Number(row.failed_attempts) + 1;
    const locked = attempts >= 8;
    await sql.query(
      `update yard_members set failed_attempts = $2, locked = $3 where lower(email) = $1`,
      [email, attempts, locked],
    );
    return { locked };
  });

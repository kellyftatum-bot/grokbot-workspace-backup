import { randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";

export type RentalStatus = "rented" | "available";

export type RentalUnit = {
  id: string;
  model: string;
  serial: string;
  stockNo: string;
  status: RentalStatus;
  location: string;
  customer: string;
  hours: string;
  attachment: string;
  specs: string;
  updatedAt: string;
};

type RentalRow = {
  id: string;
  model: string;
  serial: string;
  stock_no: string;
  status: string;
  location: string;
  customer: string;
  hours: string;
  attachment: string;
  specs: string;
  updated_at: string;
};

type RentalInput = {
  id?: string;
  model?: string;
  serial?: string;
  stockNo?: string;
  status?: string;
  location?: string;
  customer?: string;
  hours?: string;
  attachment?: string;
  specs?: string;
  companyId?: string;
};

function clip(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function asStatus(value: string): RentalStatus {
  const text = value.trim().toLowerCase();
  if (/rent|out|gone|yes/.test(text) && !/available|in yard|in the yard/.test(text)) return "rented";
  return "available";
}

function toUnit(row: RentalRow): RentalUnit {
  return {
    id: row.id,
    model: row.model,
    serial: row.serial,
    stockNo: row.stock_no,
    status: row.status === "rented" ? "rented" : "available",
    location: row.location,
    customer: row.customer,
    hours: row.hours,
    attachment: row.attachment,
    specs: row.specs,
    updatedAt: row.updated_at,
  };
}

async function openCompany(userId: string, requested: string) {
  const { activeCompany } = await import("@/lib/companies.functions");
  return activeCompany(userId, requested);
}

async function ensureRentals(sql: Awaited<ReturnType<typeof getSql>>) {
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
    updated_at timestamptz not null default now()
  )`);
  await sql.query(`create unique index if not exists rental_units_serial_key on rental_units (lower(serial)) where serial <> ''`);
}

const LIST_SQL = `select id, model, serial, stock_no, status, location, customer, hours, attachment, specs,
  to_char(updated_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as updated_at
  from rental_units`;

export const listRentals = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { status?: string; query?: string; location?: string; companyId?: string } | undefined) => ({
    status: input?.status === "rented" || input?.status === "available" ? input.status : "",
    query: clip(input?.query ?? "", 80),
    location: clip(input?.location ?? "", 80),
    companyId: clip(input?.companyId ?? "", 40),
  }))
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId);
    const sql = await getSql();
    await ensureRentals(sql);
    const rows = await sql.query<RentalRow>(
      `${LIST_SQL}
       where company_id = $6
         and ($1 = '' or status = $1)
         and ($2 = '' or location ilike $3)
         and ($4 = '' or model ilike $5 or serial ilike $5 or stock_no ilike $5 or customer ilike $5 or location ilike $5 or specs ilike $5)
       order by case status when 'rented' then 0 else 1 end, model, serial`,
      [data.status, data.location, `%${data.location.replace(/[\\%_]/g, (char) => `\\${char}`)}%`, data.query, `%${data.query.replace(/[\\%_]/g, (char) => `\\${char}`)}%`, company.id],
    );
    const counted = await sql.query<{ rented: number; available: number }>(
      `select
         count(*) filter (where status = 'rented')::int as rented,
         count(*) filter (where status = 'available')::int as available
       from rental_units
       where company_id = $1`,
      [company.id],
    );
    const locations = await sql.query<{ location: string }>(
      `select distinct location from rental_units where company_id = $1 and location <> '' order by location`,
      [company.id],
    );
    return {
      units: rows.map(toUnit),
      rented: Number(counted[0]?.rented ?? 0),
      available: Number(counted[0]?.available ?? 0),
      locations: locations.map((row) => row.location),
    };
  });

function cleanInput(data: RentalInput) {
  const model = clip(data.model ?? "", 80);
  const serial = clip(data.serial ?? "", 40);
  const stockNo = clip(data.stockNo ?? "", 40);
  if (!model && !serial && !stockNo) throw new Error("A machine needs a model or a serial.");
  return {
    model,
    serial,
    stockNo,
    status: asStatus(data.status ?? "available"),
    location: clip(data.location ?? "", 120),
    customer: clip(data.customer ?? "", 120),
    hours: clip(data.hours ?? "", 40),
    attachment: clip(data.attachment ?? "", 80),
    specs: (data.specs ?? "").replace(/\s+\n/g, "\n").trim().slice(0, 4000),
  };
}

export const saveRental = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: RentalInput) => input)
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId ?? "");
    const unit = cleanInput(data);
    const sql = await getSql();
    await ensureRentals(sql);
    const id = data.id?.trim() || randomUUID();
    if (unit.serial) {
      const clash = await sql.query<{ id: string }>(
        `select id from rental_units where company_id = $1 and lower(serial) = lower($2) and id <> $3 limit 1`,
        [company.id, unit.serial, id],
      );
      if (clash[0]) throw new Error("That serial is already on the rental list.");
    }
    await sql.query(
      `insert into rental_units (id, model, serial, stock_no, status, location, customer, hours, attachment, specs, company_id, updated_at)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, now())
       on conflict (id) do update set
         model = excluded.model,
         serial = excluded.serial,
         stock_no = excluded.stock_no,
         status = excluded.status,
         location = excluded.location,
         customer = excluded.customer,
         hours = excluded.hours,
         attachment = excluded.attachment,
         specs = excluded.specs,
         updated_at = now()
       where rental_units.company_id = excluded.company_id`,
      [id, unit.model, unit.serial, unit.stockNo, unit.status, unit.location, unit.customer, unit.hours, unit.attachment, unit.specs, company.id],
    );
    return { id };
  });

export const removeRental = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; companyId?: string }) => input)
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId ?? "");
    if (company.seat.role === "user") throw new Error("Only a manager or the dev login can remove a rental.");
    const sql = await getSql();
    await ensureRentals(sql);
    await sql.query(`delete from rental_units where id = $1 and company_id = $2`, [data.id, company.id]);
    return { ok: true as const };
  });

function pick(row: Record<string, string>, pattern: RegExp): string {
  const hit = Object.entries(row).find(([key]) => pattern.test(key.trim()));
  return hit?.[1]?.trim() ?? "";
}

function parseCsv(text: string): Record<string, string>[] {
  const lines: string[][] = [];
  let cell = "";
  let row: string[] = [];
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') quoted = false;
      else cell += char;
      continue;
    }
    if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      lines.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") cell += char;
  }
  if (cell || row.length) {
    row.push(cell);
    lines.push(row);
  }
  const header = lines[0]?.map((value) => value.trim()) ?? [];
  return lines.slice(1).filter((cells) => cells.some((value) => value.trim())).map((cells) => {
    const record: Record<string, string> = {};
    header.forEach((key, index) => {
      if (key) record[key] = (cells[index] ?? "").trim();
    });
    return record;
  });
}

async function sheetRows(filename: string, bytes: Uint8Array): Promise<Record<string, string>[]> {
  if (/\.csv$/i.test(filename)) return parseCsv(new TextDecoder().decode(bytes));
  const XLSX = await import("xlsx");
  const book = XLSX.read(bytes, { type: "array" });
  const sheet = book.Sheets[book.SheetNames[0]];
  if (!sheet) return [];
  const grid = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  return grid.map((row) => {
    const record: Record<string, string> = {};
    for (const [key, value] of Object.entries(row)) record[key] = String(value ?? "").trim();
    return record;
  });
}

export const importRentalSheet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { filename: string; fileBase64: string; companyId?: string }) => input)
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId ?? "");
    const filename = data.filename.trim();
    if (!/\.(xlsx|xls|csv)$/i.test(filename)) throw new Error("Use an Excel file or a CSV.");
    const bytes = Uint8Array.from(Buffer.from(data.fileBase64, "base64"));
    if (bytes.length > 8_000_000) throw new Error("That file is too big.");
    const records = await sheetRows(filename, bytes);
    if (records.length === 0) throw new Error("That sheet has no rows.");
    const sql = await getSql();
    await ensureRentals(sql);
    let added = 0;
    let updated = 0;
    for (const record of records.slice(0, 2000)) {
      const unit = {
        model: clip(pick(record, /model|machine|unit|equipment/i), 80),
        serial: clip(pick(record, /serial|s\/n|sn#|machine sn/i), 40),
        stockNo: clip(pick(record, /stock/i), 40),
        status: asStatus(pick(record, /^(status|rental status|rented)$/i)),
        location: clip(pick(record, /location|yard|where/i), 120),
        customer: clip(pick(record, /customer|rented to/i), 120),
        hours: clip(pick(record, /hour/i), 40),
        attachment: clip(pick(record, /attachment/i), 80),
        specs: pick(record, /spec|note|description/i).slice(0, 4000),
      };
      if (!unit.model && !unit.serial && !unit.stockNo) continue;
      if (unit.serial) {
        const existing = await sql.query<{ id: string }>(
          `select id from rental_units where company_id = $1 and lower(serial) = lower($2) limit 1`,
          [company.id, unit.serial],
        );
        if (existing[0]) {
          await sql.query(
            `update rental_units set model = $2, stock_no = $3, status = $4, location = $5, customer = $6, hours = $7, attachment = $8, specs = $9, updated_at = now() where id = $1`,
            [existing[0].id, unit.model, unit.stockNo, unit.status, unit.location, unit.customer, unit.hours, unit.attachment, unit.specs],
          );
          updated += 1;
          continue;
        }
      }
      await sql.query(
        `insert into rental_units (id, model, serial, stock_no, status, location, customer, hours, attachment, specs, company_id)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [randomUUID(), unit.model, unit.serial, unit.stockNo, unit.status, unit.location, unit.customer, unit.hours, unit.attachment, unit.specs, company.id],
      );
      added += 1;
    }
    if (added + updated === 0) throw new Error("No machines found. The sheet needs a Model or Serial column.");
    return { added, updated };
  });

import { createHash, randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import historySeed from "@/data/fastfield-history.jsonl?raw";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import {
  draftFromMarks,
  draftsFromCsv,
  type Direction,
  type FieldPair,
  type Movement,
  type SlipDraft,
  type SlipPhoto,
  type TextMark,
} from "@/lib/slip";

type ListInput = { query?: string; yard?: string; mode?: string; limit?: number; companyId?: string };

async function openCompany(userId: string, requested: string) {
  const { activeCompany } = await import("@/lib/companies.functions");
  return activeCompany(userId, requested);
}

type PdfDoc = {
  numPages: number;
  getPage: (n: number) => Promise<{
    getTextContent: () => Promise<{ items: unknown[] }>;
  }>;
};

const LIST_SQL = `select id,
  to_char(filed_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as filed_at,
  to_char(loaded_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') as loaded_at,
  yard, model, stock_no, serial, attachment, direction, from_place, to_place,
  hours, customer, hauled_by, submitted_by, notes, filename, fields_json, photos_json, completeness
  from movements`;

function clip(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

type SeedSlip = {
  fingerprint?: string;
  filedAt?: string;
  yard?: string;
  model?: string;
  stockNo?: string;
  serial?: string;
  attachment?: string;
  direction?: string;
  customer?: string;
  submittedBy?: string;
  hours?: string;
  notes?: string;
  filename?: string;
  photos?: { label?: string; file?: string }[];
};

let seededLines = 0;
let seeding: Promise<void> | null = null;

async function ensureHistorySeed() {
  if (seeding) return seeding;
  seeding = (async () => {
    const lines = historySeed.split("\n").filter((line) => line.startsWith("{"));
    if (lines.length <= seededLines) return;
    const sql = await getSql();
    for (const line of lines.slice(seededLines)) {
      let slip: SeedSlip;
      try {
        slip = JSON.parse(line) as SeedSlip;
      } catch {
        continue;
      }
      if (!slip.fingerprint?.startsWith("ff:")) continue;
      const direction = slip.direction === "in" || slip.direction === "out" || slip.direction === "transfer" ? slip.direction : "";
      const yard = clip(slip.yard ?? "", 80);
      const customer = clip(slip.customer ?? "", 120);
      const photos = (slip.photos ?? [])
        .filter((photo) => photo.file)
        .slice(0, 12)
        .map((photo) => ({ label: clip(photo.label ?? "Photo", 40), file: photo.file }));
      await sql.query(
        `insert into movements (
           id, filed_at, yard, model, stock_no, serial, attachment, direction,
           from_place, to_place, hours, customer, hauled_by, submitted_by, notes,
           filename, raw_text, fields_json, completeness, fingerprint, photos_json, media_state
         ) values (
           $1, $2::timestamptz, $3, $4, $5, $6, $7, $8,
           $9, $10, $11, $12, '', $13, $14,
           $15, '', '[]', 'full', $16, $17, 'ready'
         )
         on conflict (fingerprint) do nothing`,
        [
          randomUUID(),
          slip.filedAt || new Date().toISOString(),
          yard,
          clip(slip.model ?? "", 80),
          clip(slip.stockNo ?? "", 40),
          clip(slip.serial || slip.stockNo || "", 40),
          clip(slip.attachment ?? "", 80),
          direction,
          clip(direction === "in" ? customer : yard, 120),
          clip(direction === "in" ? yard : customer, 120),
          clip(slip.hours ?? "", 40),
          customer,
          clip(slip.submittedBy ?? "", 120),
          (slip.notes ?? "").slice(0, 4000),
          clip(slip.filename ?? "", 180),
          slip.fingerprint,
          JSON.stringify(photos),
        ],
      );
    }
    seededLines = lines.length;
  })().finally(() => {
    seeding = null;
  });
  return seeding;
}

function asDirection(value: string): Direction {
  if (value === "in" || value === "out" || value === "transfer") return value;
  return "";
}

function asCompleteness(value: string): "filename" | "full" {
  return value === "full" ? "full" : "filename";
}

function parsePhotos(raw: string): SlipPhoto[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is SlipPhoto => {
        if (!item || typeof item !== "object") return false;
        const photo = item as { label?: unknown; file?: unknown };
        return typeof photo.label === "string" && typeof photo.file === "string" && photo.file.length > 0;
      })
      .slice(0, 24);
  } catch {
    return [];
  }
}

function parseFields(raw: string): FieldPair[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is FieldPair => {
        if (!item || typeof item !== "object") return false;
        const pair = item as { label?: unknown; value?: unknown };
        return typeof pair.label === "string" && typeof pair.value === "string";
      })
      .slice(0, 80);
  } catch {
    return [];
  }
}

type DbRow = {
  id: string;
  filed_at: string;
  loaded_at: string;
  yard: string;
  model: string;
  stock_no: string;
  serial: string;
  attachment: string;
  direction: string;
  from_place: string;
  to_place: string;
  hours: string;
  customer: string;
  hauled_by: string;
  submitted_by: string;
  notes: string;
  filename: string;
  fields_json: string;
  photos_json: string;
  completeness: string;
};

function toMovement(row: DbRow): Movement {
  return {
    id: row.id,
    filedAt: row.filed_at,
    loadedAt: row.loaded_at,
    yard: row.yard,
    model: row.model,
    stockNo: row.stock_no,
    serial: row.serial,
    attachment: row.attachment,
    direction: asDirection(row.direction),
    fromPlace: row.from_place,
    toPlace: row.to_place,
    hours: row.hours,
    customer: row.customer,
    hauledBy: row.hauled_by,
    submittedBy: row.submitted_by,
    notes: row.notes,
    filename: row.filename,
    fields: parseFields(row.fields_json),
    photos: parsePhotos(row.photos_json),
    completeness: asCompleteness(row.completeness),
  };
}

function likePattern(query: string): string {
  return `%${query.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
}

export const listMovements = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: ListInput | undefined) => ({
    query: clip(input?.query ?? "", 80),
    yard: clip(input?.yard ?? "", 80),
    mode: clip(input?.mode ?? "", 20),
    limit: Math.min(5000, Math.max(1, Math.floor(Number(input?.limit) || 200))),
    companyId: clip(input?.companyId ?? "", 40),
  }))
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId);
    if (company.id === "bonneville") await ensureHistorySeed();
    const sql = await getSql();
    const direction = data.mode === "in" || data.mode === "out" || data.mode === "transfer" ? data.mode : "";
    const completeness = data.mode === "filename" ? "filename" : "";
    const where = `where company_id = $6
         and ($1 = '' or yard ilike $2 or model ilike $2 or stock_no ilike $2
              or serial ilike $2 or attachment ilike $2 or customer ilike $2
              or from_place ilike $2 or to_place ilike $2 or hauled_by ilike $2
              or submitted_by ilike $2 or notes ilike $2 or filename ilike $2)
         and ($3 = '' or lower(yard) = lower($3))
         and ($4 = '' or direction = $4)
         and ($5 = '' or completeness = $5)`;
    const params = [data.query, likePattern(data.query), data.yard, direction, completeness, company.id];
    const rows = await sql.query<DbRow>(
      `${LIST_SQL}
       ${where}
       order by filed_at desc
       limit $7`,
      [...params, data.limit],
    );
    const counted = await sql.query<{ total: number }>(
      `select count(*)::int as total from movements ${where}`,
      params,
    );
    const yards = await sql.query<{ yard: string }>(
      `select distinct yard from movements where company_id = $1 and yard <> '' order by yard`,
      [company.id],
    );
    return {
      rows: rows.map(toMovement),
      yards: yards.map((row) => row.yard),
      total: Number(counted[0]?.total ?? rows.length),
    };
  });

function reportDay(value: string): string {
  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : "";
}

export const reportMovements = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: {
    from?: string;
    to?: string;
    model?: string;
    yard?: string;
    direction?: string;
    query?: string;
    companyId?: string;
  } | undefined) => ({
    from: reportDay(input?.from ?? ""),
    to: reportDay(input?.to ?? ""),
    model: clip(input?.model ?? "", 80),
    yard: clip(input?.yard ?? "", 80),
    direction: input?.direction === "in" || input?.direction === "out" || input?.direction === "transfer" ? input.direction : "",
    query: clip(input?.query ?? "", 80),
    companyId: clip(input?.companyId ?? "", 40),
  }))
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId);
    if (company.id === "bonneville") await ensureHistorySeed();
    const sql = await getSql();
    const where = `where company_id = $9
         and ($1 = '' or yard ilike $2 or model ilike $2 or stock_no ilike $2
              or serial ilike $2 or attachment ilike $2 or customer ilike $2
              or from_place ilike $2 or to_place ilike $2 or hauled_by ilike $2
              or submitted_by ilike $2 or notes ilike $2 or filename ilike $2)
         and ($3 = '' or lower(yard) = lower($3))
         and ($4 = '' or direction = $4)
         and ($5 = '' or model ilike $6)
         and (case when $7 = '' then true else (filed_at at time zone 'America/Denver')::date >= $7::date end)
         and (case when $8 = '' then true else (filed_at at time zone 'America/Denver')::date <= $8::date end)`;
    const params = [
      data.query,
      likePattern(data.query),
      data.yard,
      data.direction,
      data.model,
      likePattern(data.model),
      data.from,
      data.to,
      company.id,
    ];
    const cap = 1000;
    const rows = await sql.query<DbRow>(
      `${LIST_SQL}
       ${where}
       order by filed_at desc
       limit ${cap}`,
      params,
    );
    const counted = await sql.query<{ total: number }>(
      `select count(*)::int as total from movements ${where}`,
      params,
    );
    const yards = await sql.query<{ yard: string }>(
      `select distinct yard from movements where company_id = $1 and yard <> '' order by yard`,
      [company.id],
    );
    const models = await sql.query<{ model: string }>(
      `select distinct model from movements where company_id = $1 and model <> '' order by model`,
      [company.id],
    );
    return {
      rows: rows.map(toMovement),
      yards: yards.map((row) => row.yard),
      models: models.map((row) => row.model),
      total: Number(counted[0]?.total ?? rows.length),
    };
  });

async function readPdfMarks(bytes: Uint8Array): Promise<TextMark[]> {
  const pdfjs = (await import("pdfjs-dist/legacy/build/pdf.mjs")) as {
    getDocument: (src: {
      data: Uint8Array;
      isEvalSupported?: boolean;
      useSystemFonts?: boolean;
    }) => { promise: Promise<PdfDoc> };
  };
  const doc = await pdfjs
    .getDocument({ data: bytes, isEvalSupported: false, useSystemFonts: true })
    .promise;
  const marks: TextMark[] = [];
  const pages = Math.min(doc.numPages, 6);
  for (let pageNumber = 1; pageNumber <= pages; pageNumber += 1) {
    const page = await doc.getPage(pageNumber);
    const content = await page.getTextContent();
    for (const item of content.items) {
      if (!item || typeof item !== "object" || !("str" in item)) continue;
      const textItem = item as { str?: unknown; transform?: unknown };
      if (typeof textItem.str !== "string" || !Array.isArray(textItem.transform)) continue;
      const x = Number(textItem.transform[4]);
      const y = Number(textItem.transform[5]);
      if (!textItem.str.trim() || Number.isNaN(x) || Number.isNaN(y)) continue;
      marks.push({ str: textItem.str, x, y: y - (pageNumber - 1) * 2000 });
    }
  }
  return marks;
}

function fingerprintFor(draft: SlipDraft): string {
  const text = draft.rawText.replace(/\s+/g, " ").trim();
  if (text.length > 40) {
    return `pdf:${createHash("sha256").update(text).digest("hex").slice(0, 32)}`;
  }
  if (!draft.filename) return `manual:${randomUUID()}`;
  const day = (draft.filedAt ?? new Date().toISOString()).slice(0, 10);
  return `file:${draft.filename.toLowerCase()}|${draft.stockNo.toLowerCase()}|${day}`;
}

async function storeDraft(
  draft: SlipDraft,
  fingerprintOverride?: string,
  companyId = "bonneville",
): Promise<{ row: Movement; status: "new" | "merged" | "duplicate" }> {
  const sql = await getSql();
  const rawFingerprint = fingerprintOverride?.startsWith("ff:") ? fingerprintOverride : fingerprintFor(draft);
  const fingerprint = rawFingerprint.startsWith("ff:") || rawFingerprint.startsWith(`${companyId}:`)
    ? rawFingerprint
    : `${companyId}:${rawFingerprint}`;
  const existing = await sql.query<{ id: string }>(
    `select id from movements where company_id = $1 and fingerprint = $2 limit 1`,
    [companyId, fingerprint],
  );
  if (existing[0]) {
    const rows = await sql.query<DbRow>(`${LIST_SQL} where id = $1`, [existing[0].id]);
    const row = rows[0];
    if (!row) throw new Error("That slip disappeared while saving.");
    return { row: toMovement(row), status: "duplicate" };
  }

  const filedAt = draft.filedAt ?? new Date().toISOString();
  const fieldsJson = JSON.stringify(draft.fields.slice(0, 80));
  const photosJson = JSON.stringify(draft.photos.slice(0, 24));
  const mediaState = fingerprint.startsWith("ff:") ? "ready" : "";
  let mergeId: string | null = null;
  if (draft.stockNo && draft.completeness === "full") {
    const candidates = await sql.query<{ id: string }>(
      `select id from movements
       where company_id = $3
         and completeness = 'filename'
         and lower(stock_no) = lower($1)
         and stock_no <> ''
         and abs(extract(epoch from (filed_at - $2::timestamptz))) < 60 * 60 * 24 * 14
       order by abs(extract(epoch from (filed_at - $2::timestamptz)))
       limit 1`,
      [draft.stockNo, filedAt, companyId],
    );
    mergeId = candidates[0]?.id ?? null;
  }

  if (mergeId) {
    await sql.query(
      `update movements set
         yard = $2, model = $3, stock_no = $4, serial = $5, attachment = $6,
         direction = $7, from_place = $8, to_place = $9, hours = $10,
         customer = $11, hauled_by = $12, submitted_by = $13, notes = $14,
         filename = $15, raw_text = $16, fields_json = $17, completeness = $18,
         fingerprint = $19, filed_at = $20::timestamptz, photos_json = $21, media_state = $22
       where id = $1`,
      [
        mergeId,
        clip(draft.yard, 80),
        clip(draft.model, 80),
        clip(draft.stockNo, 40),
        clip(draft.serial, 40),
        clip(draft.attachment, 80),
        draft.direction,
        clip(draft.fromPlace, 120),
        clip(draft.toPlace, 120),
        clip(draft.hours, 40),
        clip(draft.customer, 120),
        clip(draft.hauledBy, 120),
        clip(draft.submittedBy, 120),
        draft.notes.trim().slice(0, 4000),
        clip(draft.filename, 180),
        draft.rawText.trim().slice(0, 20000),
        fieldsJson,
        draft.completeness,
        fingerprint,
        filedAt,
        photosJson,
        mediaState,
      ],
    );
    const rows = await sql.query<DbRow>(`${LIST_SQL} where id = $1`, [mergeId]);
    const row = rows[0];
    if (!row) throw new Error("Could not update that slip.");
    return { row: toMovement(row), status: "merged" };
  }

  const id = randomUUID();
  await sql.query(
    `insert into movements (
       id, filed_at, yard, model, stock_no, serial, attachment, direction,
       from_place, to_place, hours, customer, hauled_by, submitted_by, notes,
       filename, raw_text, fields_json, completeness, fingerprint, photos_json, media_state, company_id
     ) values (
       $1, $2::timestamptz, $3, $4, $5, $6, $7, $8,
       $9, $10, $11, $12, $13, $14, $15,
       $16, $17, $18, $19, $20, $21, $22, $23
     )`,
    [
      id,
      filedAt,
      clip(draft.yard, 80),
      clip(draft.model, 80),
      clip(draft.stockNo, 40),
      clip(draft.serial, 40),
      clip(draft.attachment, 80),
      draft.direction,
      clip(draft.fromPlace, 120),
      clip(draft.toPlace, 120),
      clip(draft.hours, 40),
      clip(draft.customer, 120),
      clip(draft.hauledBy, 120),
      clip(draft.submittedBy, 120),
      draft.notes.trim().slice(0, 4000),
      clip(draft.filename, 180),
      draft.rawText.trim().slice(0, 20000),
      fieldsJson,
      draft.completeness,
      fingerprint,
      photosJson,
      mediaState,
      companyId,
    ],
  );
  const rows = await sql.query<DbRow>(`${LIST_SQL} where id = $1`, [id]);
  const row = rows[0];
  if (!row) throw new Error("Could not save that slip.");
  return { row: toMovement(row), status: "new" };
}

export const savePdf = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { filename: string; base64: string; companyId?: string }) => input)
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId ?? "");
    const filename = clip(data.filename || "movement.pdf", 180);
    const cleaned = data.base64.replace(/^data:application\/pdf;base64,/i, "").replace(/\s/g, "");
    const buffer = Buffer.from(cleaned, "base64");
    if (buffer.length < 50 || buffer.length > 8_000_000) {
      throw new Error("That PDF is empty or too large to drop on the desk.");
    }
    let marks: TextMark[] = [];
    try {
      marks = await readPdfMarks(new Uint8Array(buffer));
    } catch {
      throw new Error("Could not read that PDF. Drop the original FastField file.");
    }
    const draft = draftFromMarks(filename, marks);
    if (!draft.stockNo && !draft.model && draft.fields.length === 0) {
      throw new Error("Nothing on that PDF looked like a machine movement.");
    }
    return storeDraft(draft, undefined, company.id);
  });

export const saveCsv = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { filename: string; text: string; companyId?: string }) => input)
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId ?? "");
    const drafts = draftsFromCsv(clip(data.filename || "export.csv", 180), data.text.slice(0, 500_000));
    if (drafts.length === 0) throw new Error("That CSV didn't have machine rows.");
    const saved = [];
    for (const draft of drafts.slice(0, 200)) {
      saved.push(await storeDraft(draft, undefined, company.id));
    }
    return { saved };
  });

type ManualInput = {
  id?: string;
  filedAt?: string;
  yard: string;
  model: string;
  stockNo: string;
  serial: string;
  attachment: string;
  direction: string;
  fromPlace: string;
  toPlace: string;
  hours: string;
  customer: string;
  hauledBy: string;
  submittedBy: string;
  notes: string;
  companyId?: string;
};

function manualDraft(input: ManualInput): SlipDraft {
  const direction = asDirection(input.direction);
  const notes = input.notes.trim().slice(0, 4000);
  const rich = Boolean(
    direction ||
      clip(input.fromPlace, 120) ||
      clip(input.toPlace, 120) ||
      clip(input.hours, 40) ||
      clip(input.customer, 120) ||
      clip(input.hauledBy, 120),
  );
  return {
    filedAt: input.filedAt || new Date().toISOString(),
    yard: clip(input.yard, 80),
    model: clip(input.model, 80).toUpperCase(),
    stockNo: clip(input.stockNo, 40),
    serial: clip(input.serial, 40),
    attachment: clip(input.attachment, 80),
    direction,
    fromPlace: clip(input.fromPlace, 120),
    toPlace: clip(input.toPlace, 120),
    hours: clip(input.hours, 40),
    customer: clip(input.customer, 120),
    hauledBy: clip(input.hauledBy, 120),
    submittedBy: clip(input.submittedBy, 120),
    notes,
    filename: "",
    rawText: "",
    fields: [],
    photos: [],
    completeness: rich ? "full" : "filename",
  };
}

export const saveManual = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: ManualInput) => input)
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId ?? "");
    const draft = manualDraft(data);
    if (!draft.stockNo && !draft.model && !draft.serial) {
      throw new Error("Need a stock number, model, or serial.");
    }
    if (data.id) {
      const sql = await getSql();
      const current = await sql.query<{ completeness: string; fingerprint: string }>(
        `select completeness, fingerprint from movements where id = $1 and company_id = $2`,
        [data.id, company.id],
      );
      const row = current[0];
      if (!row) throw new Error("That slip is no longer on the desk.");
      const completeness =
        row.completeness === "full" || draft.completeness === "full" ? "full" : "filename";
      await sql.query(
        `update movements set
           yard = $2, model = $3, stock_no = $4, serial = $5, attachment = $6,
           direction = $7, from_place = $8, to_place = $9, hours = $10,
           customer = $11, hauled_by = $12, submitted_by = $13, notes = $14,
           completeness = $15
         where id = $1 and company_id = $16`,
        [
          data.id,
          draft.yard,
          draft.model,
          draft.stockNo,
          draft.serial,
          draft.attachment,
          draft.direction,
          draft.fromPlace,
          draft.toPlace,
          draft.hours,
          draft.customer,
          draft.hauledBy,
          draft.submittedBy,
          draft.notes,
          completeness,
          company.id,
        ],
      );
      const rows = await sql.query<DbRow>(`${LIST_SQL} where id = $1`, [data.id]);
      const saved = rows[0];
      if (!saved) throw new Error("Could not update that slip.");
      return { row: toMovement(saved), status: "merged" as const };
    }
    return storeDraft(draft, undefined, company.id);
  });

export const removeMovement = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; companyId?: string }) => ({ id: clip(input.id ?? "", 80), companyId: clip(input.companyId ?? "", 40) }))
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId);
    if (!data.id) throw new Error("Missing slip.");
    const sql = await getSql();
    await sql.query(`delete from movements where id = $1 and company_id = $2`, [data.id, company.id]);
    return { ok: true as const };
  });

type FastFieldSync = {
  ok: boolean;
  added: number;
  merged: number;
  updated: number;
  message: string;
};

let fastFieldFlight: Promise<FastFieldSync> | null = null;
let fastFieldCache: { at: number; result: FastFieldSync } | null = null;

async function runFastFieldSync(companyId: string): Promise<FastFieldSync> {
  const { pullMachineMovementHistory, loadMachineMovements } = await import("@/lib/fastfield.server");
  const { fastFieldAuthForCompany } = await import("@/lib/companies.functions");
  const auth = await fastFieldAuthForCompany(companyId);
  if (!auth) {
    return { ok: false, added: 0, merged: 0, updated: 0, message: "Add the FastField sign-in in Settings." };
  }
  const sql = await getSql();
  await sql.query(
    `create table if not exists yard_sync (
      id text primary key,
      cursor_end text not null default '',
      cursor_page integer not null default 0,
      caught_up boolean not null default false
    )`,
  );
  const existing = await sql.query<{ fingerprint: string }>(
    `select fingerprint from movements where company_id = $1 and fingerprint like 'ff:%'`,
    [companyId],
  );
  const known = new Set(existing.map((row) => row.fingerprint));
  const syncId = companyId === "bonneville" ? "fastfield" : `fastfield:${companyId}`;
  const saved = await sql.query<{ cursor_end: string; cursor_page: number; caught_up: boolean }>(
    `select cursor_end, cursor_page, caught_up from yard_sync where id = $1`,
    [syncId],
  );
  const cursor = {
    page: saved[0]?.cursor_page ?? 0,
    end: saved[0]?.cursor_end ?? "",
    caughtUp: Boolean(saved[0]?.caught_up),
  };
  let pulled;
  let next = cursor;
  try {
    const batch = await pullMachineMovementHistory(known, cursor, auth);
    pulled = batch.slips;
    next = batch.cursor;
    await sql.query(
      `insert into yard_sync (id, cursor_end, cursor_page, caught_up) values ($4, $1, $2, $3)
       on conflict (id) do update set cursor_end = $1, cursor_page = $2, caught_up = $3`,
      [next.end, next.page, next.caughtUp, syncId],
    );
  } catch (error) {
    const message = error instanceof Error && error.message === "FastField was busy."
      ? "FastField was busy. Tap Sync again in a moment."
      : error instanceof Error
        ? error.message
        : "FastField didn't answer.";
    return { ok: false, added: 0, merged: 0, updated: 0, message };
  }
  let added = 0;
  let merged = 0;
  let newest = "";
  for (const item of pulled) {
    const saved = await storeDraft(item.draft, item.fingerprint, companyId);
    const label = [saved.row.yard, saved.row.model, saved.row.stockNo].filter(Boolean).join(" ");
    if (!newest && label) newest = label;
    if (saved.status === "new") added += 1;
    else if (saved.status === "merged") merged += 1;
  }
  let updated = 0;
  const stale = await sql.query<{ id: string; fingerprint: string }>(
    `select id, fingerprint from movements
     where company_id = $1 and fingerprint like 'ff:%' and media_state = ''
     order by filed_at desc
     limit 6`,
    [companyId],
  );
  if (stale.length > 0) {
    try {
      const refreshed = await loadMachineMovements(stale.map((row) => row.fingerprint.slice(3)), auth);
      const byFingerprint = new Map(refreshed.map((item) => [item.fingerprint, item]));
      for (const row of stale) {
        const item = byFingerprint.get(row.fingerprint);
        if (!item) {
          await sql.query(`update movements set media_state = 'ready' where id = $1`, [row.id]);
          continue;
        }
        await sql.query(
          `update movements set
             serial = case when $2 <> '' then $2 else serial end,
             photos_json = $3,
             media_state = 'ready'
           where id = $1`,
          [row.id, clip(item.draft.serial, 40), JSON.stringify(item.draft.photos.slice(0, 24))],
        );
        updated += 1;
      }
    } catch {
      // Leave media_state blank so the next open of the desk tries again.
    }
  }
  const landed = added + merged;
  const catchingUp = next.caughtUp ? "" : " Older slips are still copying. Leave the desk open.";
  const message =
    landed === 0
      ? updated > 0
        ? `FastField added photos to ${updated === 1 ? "a slip" : `${updated} slips`}.${catchingUp}`
        : next.caughtUp
          ? "FastField is connected. Nothing new on the yard."
          : "FastField is copying older slips. Leave the desk open."
      : landed === 1
        ? `FastField put ${newest || "a slip"} on the desk.${catchingUp}`
        : `FastField put ${landed} slips on the desk${newest ? `, including ${newest}` : ""}.${catchingUp}`;
  return { ok: true, added, merged, updated, message };
}

export async function yardPhotoIsStored(file: string): Promise<boolean> {
  if (!/^[0-9]+_[0-9a-f-]{36}_[0-9a-f-]{36}\.jpe?g$/i.test(file)) return false;
  const sql = await getSql();
  const rows = await sql.query<{ ok: number }>(
    `select 1 as ok from movements where strpos(photos_json, $1) > 0 limit 1`,
    [file],
  );
  return Boolean(rows[0]);
}

export const syncFastField = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { companyId?: string } | undefined) => ({ companyId: clip(input?.companyId ?? "", 40) }))
  .handler(async ({ data, context }) => {
    const company = await openCompany(context.userId, data.companyId);
    if (!company.fastfield) {
      return {
        ok: false,
        added: 0,
        merged: 0,
        updated: 0,
        message: "This company doesn't have a FastField portal connected.",
      };
    }
    if (fastFieldFlight) return fastFieldFlight;
    if (fastFieldCache && Date.now() - fastFieldCache.at < (fastFieldCache.result.message.includes("busy") ? 120_000 : 20_000)) return fastFieldCache.result;
    fastFieldFlight = runFastFieldSync(company.id)
      .then((result) => {
        fastFieldCache = { at: Date.now(), result };
        return result;
      })
      .finally(() => {
        fastFieldFlight = null;
      });
    return fastFieldFlight;
  });

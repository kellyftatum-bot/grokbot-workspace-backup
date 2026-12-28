import {
  inferDirection,
  parseFastFieldFilename,
  type Direction,
  type FieldPair,
  type SlipDraft,
  type SlipPhoto,
} from "@/lib/slip";

const PORTAL = "https://portal.fastfieldforms.com";
const MOVEMENT = /machine movement/i;
const PAGE_SIZE = 40;
const HISTORY_START = "2016-01-01T00:00:00+00:00";
// The portal 502s once a lookup walks past about 10,000 forms. The next
// window starts at the oldest form this one actually returned.
const MAX_PAGE = 249;
const MAX_DETAILS = 4;
const MAX_PAGES = 3;
const PULL_BUDGET_MS = 12_000;
const DETAIL_GAP_MS = 700;

type Jar = Map<string, string>;

type Session = {
  jar: Jar;
  token: string;
  at: number;
  email: string;
};

let creds = { email: "", password: "" };

type ListedSlip = {
  submissionId: string;
  formName: string;
  updatedAt: string;
  displayReferenceValue: string;
  userName: string;
};

export type PulledSlip = {
  fingerprint: string;
  draft: SlipDraft;
};

export type HistoryCursor = {
  page: number;
  end: string;
  caughtUp: boolean;
};

function parsePortalStamp(value: string): Date | null {
  const match = value.match(/^(\d{2})-(\d{2})-(\d{4})\s+(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let hour = Number(match[4]);
  const minute = Number(match[5]);
  const ampm = match[6].toUpperCase();
  if (ampm === "PM" && hour < 12) hour += 12;
  if (ampm === "AM" && hour === 12) hour = 0;
  const date = new Date(Date.UTC(Number(match[3]), Number(match[1]) - 1, Number(match[2]), hour, minute));
  return Number.isNaN(date.getTime()) ? null : date;
}

let session: Session | null = null;
let dashboardCache: {
  at: number;
  dashboardId: string;
  card: Record<string, unknown>;
  selectedUser: unknown;
  selectedUserGroup: unknown;
  filters: unknown;
} | null = null;

function readCookies(response: Response, jar: Jar) {
  const listed = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
  for (const line of listed) {
    const pair = line.split(";")[0] ?? "";
    const cut = pair.indexOf("=");
    if (cut > 0) jar.set(pair.slice(0, cut).trim(), pair.slice(cut + 1).trim());
  }
}

function cookieHeader(jar: Jar): string {
  return [...jar.entries()].map(([key, value]) => `${key}=${value}`).join("; ");
}

function tokenFrom(html: string): string {
  const match = html.match(/name="__RequestVerificationToken" type="hidden" value="([^"]+)"/);
  return match?.[1] ?? "";
}

async function request(
  jar: Jar,
  path: string,
  init: { method?: string; token?: string; body?: unknown } = {},
): Promise<{ status: number; text: string }> {
  const headers: Record<string, string> = {
    accept: "application/json, text/html, */*",
    "user-agent": "YardDesk/1.0",
    origin: PORTAL,
    referer: `${PORTAL}/portal`,
  };
  const cookie = cookieHeader(jar);
  if (cookie) headers.cookie = cookie;
  if (init.token) headers.__RequestVerificationToken = init.token;
  let body: string | undefined;
  if (init.body !== undefined) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(init.body);
  }
  const response = await fetch(`${PORTAL}${path}`, { method: init.method ?? "GET", headers, body });
  readCookies(response, jar);
  return { status: response.status, text: await response.text() };
}

async function login(email = creds.email, password = creds.password): Promise<Session> {
  if (!email || !password) throw new Error("FastField sign-in isn't set for this desk. Add it in Settings.");
  creds = { email, password };
  if (session && session.email === email && Date.now() - session.at < 15 * 60 * 1000) return session;
  const jar: Jar = new Map();
  const page = await request(jar, "/portal/login");
  const firstToken = tokenFrom(page.text);
  const signed = await request(jar, "/portal/logincommand", {
    method: "POST",
    token: firstToken,
    body: {
      email,
      pwd: password,
      mode: "login",
      tfaMode: null,
      tfaValidationCode: null,
      returnUrl: null,
      returnHash: null,
      orgId: null,
      realmName: null,
    },
  });
  if (!/"route"\s*:\s*"\/portal"/.test(signed.text)) {
    throw new Error("FastField didn't accept the service login.");
  }
  const home = await request(jar, "/portal");
  const token = tokenFrom(home.text);
  if (!token) throw new Error("FastField signed in but didn't hand back a session.");
  session = { jar, token, at: Date.now(), email };
  return session;
}

class FastFieldError extends Error {
  status: number;
  constructor(status: number) {
    super(status >= 500 ? "FastField was busy." : "FastField refused that lookup.");
    this.status = status;
  }
}

async function command(current: Session, body: unknown): Promise<unknown> {
  let result = await request(current.jar, "/portal/command", {
    method: "POST",
    token: current.token,
    body,
  });
  if (result.status === 401 || result.status === 400) {
    session = null;
    dashboardCache = null;
    const fresh = await login();
    current.jar = fresh.jar;
    current.token = fresh.token;
    current.at = fresh.at;
    result = await request(current.jar, "/portal/command", {
      method: "POST",
      token: current.token,
      body,
    });
  }
  if (result.status >= 400) throw new FastFieldError(result.status);
  try {
    return JSON.parse(result.text) as unknown;
  } catch {
    throw new Error("FastField sent back something that wasn't a slip.");
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function meaningful(value: string): string {
  const cleaned = value.replace(/\s+/g, " ").trim();
  if (!cleaned || /^(n\s*\/?\s*a|n\s*a|none|ns|—|-|\.)$/i.test(cleaned)) return "";
  return cleaned;
}

function textValue(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") return meaningful(String(value));
  const record = asRecord(value);
  if (!record) return "";
  if (typeof record.formatted_address === "string") {
    return meaningful(record.formatted_address.replace(/\n/g, ", "));
  }
  const names = record.selectedNames;
  if (Array.isArray(names)) return meaningful(names.map((item) => String(item)).join(", "));
  return "";
}

type FormField = { key: string; label: string; type: string };

function collectFields(form: unknown): FormField[] {
  const found: FormField[] = [];
  const pages = asRecord(form)?.page;
  if (!Array.isArray(pages)) return found;
  for (const page of pages) {
    const sections = asRecord(page)?.section;
    if (!Array.isArray(sections)) continue;
    for (const section of sections) {
      const fields = asRecord(section)?.field;
      if (!Array.isArray(fields)) continue;
      for (const field of fields) {
        const record = asRecord(field);
        if (!record || typeof record.fieldKey !== "string") continue;
        found.push({
          key: record.fieldKey,
          label: typeof record.fieldName === "string" ? record.fieldName.trim() : record.fieldKey,
          type: typeof record.fieldType === "string" ? record.fieldType : "",
        });
      }
    }
  }
  return found;
}

const PHOTO_FILE = /^[0-9]+_[0-9a-f-]{36}_[0-9a-f-]{36}\.jpe?g$/i;

export function isYardPhotoFile(file: string): boolean {
  return PHOTO_FILE.test(file);
}

function photoLabel(label: string): string {
  const clean = label.replace(/\s+/g, " ").trim();
  if (/signature/i.test(clean)) return "Signature";
  if (/hour/i.test(clean)) return "Hours";
  if (/attachment/i.test(clean)) return "Attachment";
  if (/corner|damage/i.test(clean)) return "Machine";
  if (/machine\s*sn/i.test(clean)) return "Machine SN#";
  return clean.replace(/\s*picture\s*/gi, " ").trim() || "Photo";
}

function photoNames(value: unknown): string[] {
  if (typeof value === "string") return [value.trim()];
  if (!Array.isArray(value)) return [];
  const names: string[] = [];
  for (const item of value) {
    if (typeof item === "string") names.push(item.trim());
    else {
      const record = asRecord(item);
      if (record && typeof record.photo === "string") names.push(record.photo.trim());
    }
  }
  return names;
}

function normalizePhotoFile(raw: string): string {
  const name = raw.split("/").pop()?.trim() ?? "";
  const match = name.match(/^([0-9]+_[0-9a-f-]{36}_[0-9a-f-]{36})(?:\.jpe?g)?$/i);
  return match?.[1] ? `${match[1]}.jpg` : "";
}

function directionOf(movement: string, department: string): Direction {
  if (/transfer/i.test(department)) return "transfer";
  const text = movement.toLowerCase();
  if (/leaving|going|check-?out|outbound/.test(text)) return "out";
  if (/coming|into|arriv|check-?in|inbound/.test(text)) return "in";
  return inferDirection(`${movement} ${department}`);
}

function firstMatch(pairs: FieldPair[], test: RegExp, skipAttachment = false): string {
  for (const pair of pairs) {
    if (skipAttachment && /attachment/i.test(pair.label)) continue;
    if (test.test(pair.label)) return pair.value;
  }
  return "";
}

export function slipFromFastField(detail: unknown): SlipDraft | null {
  const root = asRecord(detail);
  const submission = asRecord(root?.submission);
  if (!submission || typeof submission.submissionId !== "string") return null;
  const formName = typeof submission.formName === "string" ? submission.formName : "";
  if (!MOVEMENT.test(formName)) return null;

  const meta = asRecord(submission.formMetaData) ?? {};
  const pairs: FieldPair[] = [];
  const photos: SlipPhoto[] = [];
  for (const field of collectFields(root?.form)) {
    if (/photo|signature/i.test(field.type)) {
      for (const raw of photoNames(submission[field.key] ?? meta[field.key])) {
        const file = normalizePhotoFile(raw);
        if (!file || photos.some((photo) => photo.file === file)) continue;
        photos.push({ label: photoLabel(field.label), file });
      }
      continue;
    }
    const fromMeta = textValue(meta[field.key]);
    const fromValue = textValue(submission[field.key]);
    const value = fromMeta || fromValue;
    if (!value) continue;
    pairs.push({ label: field.label, value });
  }

  const display =
    typeof submission.displayReferenceValue === "string" ? submission.displayReferenceValue : "";
  const filename = display ? (display.toLowerCase().endsWith(".pdf") ? display : `${display}.pdf`) : "";
  const fromName = parseFastFieldFilename(filename);
  const yard = firstMatch(pairs, /yard/i) || fromName.yard;
  const model = (firstMatch(pairs, /machine model|^model$/i) || fromName.model).toUpperCase();
  const stockNo = firstMatch(pairs, /stock/i, true) || firstMatch(pairs, /machine\s*sn/i) || fromName.stockNo;
  const attachment = firstMatch(pairs, /attachment model|^attachment$/i) || fromName.attachment;
  const serial = firstMatch(pairs, /machine\s*sn/i) || stockNo;
  const hours = firstMatch(pairs, /hours/i);
  const movement = firstMatch(pairs, /coming or going|direction|in\/out/i);
  const department = firstMatch(pairs, /department/i);
  const customerName = firstMatch(pairs, /customer name/i);
  const company = firstMatch(pairs, /company name/i);
  const customer =
    customerName || (/^bonneville(\s+equipment)?$/i.test(company) ? "" : company);
  const rep = firstMatch(pairs, /printed name|bec rep/i);
  const userName = typeof submission.userName === "string" ? submission.userName.trim() : "";
  const submittedBy = [rep, userName].filter(Boolean).join(" · ");
  const direction = directionOf(movement, department);
  const place = customer || (company && company !== customer ? company : "");
  const fromPlace = direction === "in" ? place : yard;
  const toPlace = direction === "in" ? yard : place;
  const noteParts: string[] = [];
  const seen = new Set<string>();
  const pushNote = (text: string) => {
    const key = text.toLowerCase();
    if (!text || seen.has(key)) return;
    seen.add(key);
    noteParts.push(text);
  };
  pushNote(department);
  for (const pair of pairs) {
    if (/^notes$|complaint|customer issue|contact number|keyless/i.test(pair.label)) {
      pushNote(/contact|keyless|notes/i.test(pair.label) ? `${pair.label}: ${pair.value}` : pair.value);
    }
  }
  if (company && customer && company.toLowerCase() !== customer.toLowerCase()) pushNote(`Company: ${company}`);
  const updated = typeof submission.updatedAt === "string" ? new Date(submission.updatedAt) : null;
  const filedAt = updated && !Number.isNaN(updated.getTime()) ? updated.toISOString() : null;

  return {
    filedAt,
    yard,
    model,
    stockNo,
    serial,
    attachment,
    direction,
    fromPlace,
    toPlace,
    hours,
    customer,
    hauledBy: "",
    submittedBy,
    notes: noteParts.filter(Boolean).join(" · "),
    filename,
    rawText: pairs.map((pair) => `${pair.label}: ${pair.value}`).join("\n"),
    fields: pairs.slice(0, 40),
    photos: photos.slice(0, 24),
    completeness: "full",
  };
}

async function recentList(current: Session, page: number, endIso: string): Promise<ListedSlip[]> {
  if (!dashboardCache || Date.now() - dashboardCache.at > 10 * 60 * 1000) {
    const dashboards = asRecord(
      await command(current, { commandName: "Dashboard.GetDashboards" }),
    );
    const list = Array.isArray(dashboards?.dashboards) ? dashboards.dashboards : [];
    const dashboard = list.map(asRecord).find(Boolean);
    if (!dashboard || typeof dashboard.dashboardId !== "string") {
      throw new Error("FastField has no dashboard to read.");
    }
    const cards = Array.isArray(dashboard.cards) ? dashboard.cards : [];
    const card = cards.map(asRecord).find((item) => item?.type === "RecentSubmissions");
    if (!card) throw new Error("FastField isn't showing recent submissions on that login.");
    dashboardCache = {
      at: Date.now(),
      dashboardId: dashboard.dashboardId,
      card,
      selectedUser: dashboard.selectedUser ?? null,
      selectedUserGroup: dashboard.selectedUserGroup ?? null,
      filters: dashboard.filters ?? [],
    };
  }
  const end = endIso ? new Date(endIso) : new Date();
  const data = asRecord(
    await command(current, {
      commandName: "Dashboard.GetCardData",
      dashboardId: dashboardCache.dashboardId,
      startDate: HISTORY_START,
      endDate: (Number.isNaN(end.getTime()) ? new Date() : end).toISOString().replace("Z", "+00:00"),
      selectedUser: dashboardCache.selectedUser,
      selectedUserGroup: dashboardCache.selectedUserGroup,
      dashboardFilters: dashboardCache.filters,
      card: dashboardCache.card,
      page,
      maxResults: PAGE_SIZE,
    }),
  );
  const records = Array.isArray(data?.records) ? data.records : [];
  const slips: ListedSlip[] = [];
  for (const item of records) {
    const record = asRecord(item);
    if (!record || typeof record.submissionId !== "string") continue;
    slips.push({
      submissionId: record.submissionId,
      formName: typeof record.formName === "string" ? record.formName : "",
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : "",
      displayReferenceValue:
        typeof record.displayReferenceValue === "string" ? record.displayReferenceValue : "",
      userName: typeof record.userName === "string" ? record.userName : "",
    });
  }
  return slips;
}

async function pullDetail(current: Session, record: ListedSlip, known: Set<string>, pulled: PulledSlip[]) {
  const fingerprint = `ff:${record.submissionId}`;
  if (known.has(fingerprint)) return false;
  try {
    const detail = await command(current, {
      commandName: "Submission.GetSubmissionData",
      submissionId: record.submissionId,
    });
    const draft = slipFromFastField(detail);
    if (!draft) return false;
    pulled.push({ fingerprint, draft });
    known.add(fingerprint);
    return true;
  } catch (error) {
    if (error instanceof FastFieldError && error.status >= 500) throw error;
    known.add(fingerprint);
    return false;
  }
}

export async function pullMachineMovementHistory(
  known: Set<string>,
  cursor: HistoryCursor,
  auth: { email: string; password: string },
): Promise<{ slips: PulledSlip[]; cursor: HistoryCursor }> {
  const current = await login(auth.email, auth.password);
  const pulled: PulledSlip[] = [];
  const deadline = Date.now() + PULL_BUDGET_MS;
  if (!cursor.caughtUp && (cursor.page > 0 || cursor.end)) {
    try {
      const newest = await recentList(current, 0, "");
      for (const record of newest) {
        if (pulled.length >= 2 || Date.now() >= deadline) break;
        if (!MOVEMENT.test(record.formName)) continue;
        const saved = await pullDetail(current, record, known, pulled);
        if (saved) await new Promise((resolve) => setTimeout(resolve, DETAIL_GAP_MS));
      }
    } catch {
      // History can still move even if the newest page blips.
    }
  }
  let page = cursor.caughtUp ? 0 : Math.max(0, cursor.page);
  let endIso = cursor.caughtUp ? "" : cursor.end;
  let lastStamp = "";
  let scanned = 0;
  const pageCap = cursor.caughtUp ? 3 : MAX_PAGES;

  const roll = (stamp: string) => {
    const oldest = parsePortalStamp(stamp);
    if (!oldest) return false;
    const next = oldest.toISOString();
    if (endIso && next >= endIso) return false;
    endIso = next;
    page = 0;
    lastStamp = "";
    return true;
  };

  while (pulled.length < MAX_DETAILS && scanned < pageCap && Date.now() < deadline) {
    let records: ListedSlip[] = [];
    try {
      records = await recentList(current, page, endIso);
    } catch (error) {
      if (page >= 80 && lastStamp && roll(lastStamp)) {
        scanned += 1;
        continue;
      }
      if (pulled.length > 0) break;
      if (error instanceof FastFieldError && error.status >= 500) {
        return { slips: pulled, cursor: { page, end: endIso, caughtUp: false } };
      }
      throw error;
    }
    scanned += 1;
    if (records.length === 0) {
      if (page === 0 || !lastStamp || !roll(lastStamp)) {
        return { slips: pulled, cursor: { page: 0, end: "", caughtUp: true } };
      }
      continue;
    }
    lastStamp = records[records.length - 1]?.updatedAt ?? lastStamp;
    let finished = true;
    for (const record of records) {
      if (pulled.length >= MAX_DETAILS || Date.now() >= deadline) {
        finished = false;
        break;
      }
      if (!MOVEMENT.test(record.formName)) continue;
      const saved = await pullDetail(current, record, known, pulled);
      if (saved) await new Promise((resolve) => setTimeout(resolve, DETAIL_GAP_MS));
    }
    if (!finished) break;
    if (records.length < PAGE_SIZE || page >= MAX_PAGE) {
      if (!lastStamp || !roll(lastStamp)) {
        return { slips: pulled, cursor: { page: 0, end: "", caughtUp: true } };
      }
      continue;
    }
    page += 1;
  }

  if (cursor.caughtUp) {
    return { slips: pulled, cursor: { page: 0, end: "", caughtUp: true } };
  }
  return { slips: pulled, cursor: { page, end: endIso, caughtUp: false } };
}

export async function pullNewMachineMovements(
  known: Set<string>,
  auth: { email: string; password: string },
): Promise<PulledSlip[]> {
  const result = await pullMachineMovementHistory(known, { page: 0, end: "", caughtUp: false }, auth);
  return result.slips;
}

export async function loadMachineMovements(
  submissionIds: string[],
  auth: { email: string; password: string },
): Promise<PulledSlip[]> {
  if (submissionIds.length === 0) return [];
  const current = await login(auth.email, auth.password);
  const pulled: PulledSlip[] = [];
  for (const submissionId of submissionIds) {
    if (!/^[0-9a-f-]{36}$/i.test(submissionId)) continue;
    const detail = await command(current, {
      commandName: "Submission.GetSubmissionData",
      submissionId,
    });
    const draft = slipFromFastField(detail);
    if (!draft) continue;
    pulled.push({ fingerprint: `ff:${submissionId}`, draft });
  }
  return pulled;
}

const photoCache = new Map<string, Uint8Array>();
let photoCacheBytes = 0;
const PHOTO_CACHE_CAP = 20_000_000;

function rememberPhoto(file: string, bytes: Uint8Array) {
  if (bytes.byteLength > 8_000_000) return;
  while (photoCacheBytes + bytes.byteLength > PHOTO_CACHE_CAP && photoCache.size > 0) {
    const oldest = photoCache.keys().next().value;
    if (!oldest) break;
    photoCacheBytes -= photoCache.get(oldest)?.byteLength ?? 0;
    photoCache.delete(oldest);
  }
  photoCache.set(file, bytes);
  photoCacheBytes += bytes.byteLength;
}

export async function fetchYardPhoto(
  file: string,
  auth: { email: string; password: string },
): Promise<{ bytes: Uint8Array; type: string }> {
  if (!PHOTO_FILE.test(file)) throw new Error("Unknown photo.");
  const hit = photoCache.get(file);
  if (hit) {
    photoCache.delete(file);
    photoCache.set(file, hit);
    return { bytes: hit, type: "image/jpeg" };
  }
  const current = await login(auth.email, auth.password);
  const load = async (jar: Jar) =>
    fetch(`${PORTAL}/api/media/amazon/${file}/redirect`, {
      headers: {
        cookie: cookieHeader(jar),
        accept: "image/*",
        "user-agent": "YardDesk/1.0",
      },
      redirect: "follow",
    });
  let response = await load(current.jar);
  if (!response.ok) {
    session = null;
    const fresh = await login();
    response = await load(fresh.jar);
  }
  if (!response.ok) throw new Error("FastField didn't hand over that photo.");
  const bytes = new Uint8Array(await response.arrayBuffer());
  const header = response.headers.get("content-type") ?? "";
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
  const png = bytes[0] === 0x89 && bytes[1] === 0x50;
  if (bytes.byteLength < 80 || (!jpeg && !png && !header.startsWith("image/"))) {
    throw new Error("That wasn't a photo.");
  }
  const type = jpeg ? "image/jpeg" : png ? "image/png" : header;
  rememberPhoto(file, bytes);
  return { bytes, type };
}

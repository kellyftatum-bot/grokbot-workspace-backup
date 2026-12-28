export type Direction = "" | "in" | "out" | "transfer";

export type SlipPhoto = { label: string; file: string };

export type FieldPair = { label: string; value: string };

export type SlipDraft = {
  filedAt: string | null;
  yard: string;
  model: string;
  stockNo: string;
  serial: string;
  attachment: string;
  direction: Direction;
  fromPlace: string;
  toPlace: string;
  hours: string;
  customer: string;
  hauledBy: string;
  submittedBy: string;
  notes: string;
  filename: string;
  rawText: string;
  fields: FieldPair[];
  photos: SlipPhoto[];
  completeness: "filename" | "full";
};

export type TextMark = { str: string; x: number; y: number };

export type Movement = {
  id: string;
  filedAt: string;
  loadedAt: string;
  yard: string;
  model: string;
  stockNo: string;
  serial: string;
  attachment: string;
  direction: Direction;
  fromPlace: string;
  toPlace: string;
  hours: string;
  customer: string;
  hauledBy: string;
  submittedBy: string;
  notes: string;
  filename: string;
  fields: FieldPair[];
  photos: SlipPhoto[];
  completeness: "filename" | "full";
};

const COLUMN_GAP = 72;

function tidy(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function emptyToBlank(value: string): string {
  const s = tidy(value);
  if (/^(n\/?a|none|—|-|\.)$/i.test(s)) return "";
  return s;
}

function classifyFourth(raw: string): { attachment: string; serial: string } {
  const stripped = tidy(raw.replace(/\$subform[^$]*\$/gi, "").replace(/^\.+/, ""));
  if (!stripped || /^n\/?a$/i.test(stripped)) return { attachment: "", serial: "" };
  if (!/\d/.test(stripped)) return { attachment: stripped, serial: "" };
  return { attachment: "", serial: stripped };
}

/** FastField names the PDF `Yard,Model,Stock,AttachmentOrSerial.pdf`. */
export function parseFastFieldFilename(filename: string): {
  yard: string;
  model: string;
  stockNo: string;
  serial: string;
  attachment: string;
} {
  const base = filename.replace(/\.pdf$/i, "").trim();
  const parts = base.split(",").map((part) => part.trim());
  const fourth = classifyFourth(parts[3] ?? "");
  return {
    yard: tidy(parts[0] ?? ""),
    model: tidy(parts[1] ?? "").toUpperCase(),
    stockNo: tidy(parts[2] ?? ""),
    serial: fourth.serial,
    attachment: fourth.attachment,
  };
}

export function inferDirection(text: string): Direction {
  const t = text.toLowerCase();
  if (!t) return "";
  if (t.includes("transfer")) return "transfer";
  const out = [
    "checked out",
    "check out",
    "check-out",
    "left the yard",
    "left yard",
    "outbound",
    "picked up",
    "going out",
    "delivered",
  ];
  const inn = [
    "checked in",
    "check in",
    "check-in",
    "coming in",
    "arrived",
    "inbound",
    "brought in",
    "into the yard",
    "on the yard",
  ];
  const hasOut = out.some((phrase) => t.includes(phrase));
  const hasIn = inn.some((phrase) => t.includes(phrase));
  if (hasIn && !hasOut) return "in";
  if (hasOut && !hasIn) return "out";
  return "";
}

/** Interpret a shop date as Mountain time (MDT in October, MST otherwise). */
export function parseShopDate(value: string): string | null {
  const match = value.match(
    /(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})(?:[ T]+(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)?)?/i,
  );
  if (!match) return null;
  const month = Number(match[1]);
  const day = Number(match[2]);
  let year = Number(match[3]);
  if (year < 100) year += 2000;
  let hour = match[4] ? Number(match[4]) : 12;
  const minute = match[5] ? Number(match[5]) : 0;
  const ap = (match[6] ?? "").toLowerCase();
  if (ap === "pm" && hour < 12) hour += 12;
  if (ap === "am" && hour === 12) hour = 0;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const offset = month > 3 && month < 11 ? 6 : 7;
  const utc = Date.UTC(year, month - 1, day, hour + offset, minute);
  const date = new Date(utc);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

type Slot =
  | "yard"
  | "model"
  | "stockNo"
  | "serial"
  | "attachment"
  | "direction"
  | "fromPlace"
  | "toPlace"
  | "hours"
  | "customer"
  | "hauledBy"
  | "submittedBy"
  | "notes"
  | "filedAt";

const SLOTS: { test: RegExp; slot: Slot }[] = [
  { test: /^(location|yard|branch|store|dealership)$/i, slot: "yard" },
  { test: /^(model|model number|model #|machine)$/i, slot: "model" },
  { test: /^(stock|stock #|stock no\.?|stock number|unit|unit #|unit number|unit no\.?)$/i, slot: "stockNo" },
  { test: /^(serial|serial #|serial number|serial no\.?|vin|pin)$/i, slot: "serial" },
  { test: /^(attachment|attachments|implement)$/i, slot: "attachment" },
  { test: /^(movement|direction|move type|in\/out|in or out)$/i, slot: "direction" },
  { test: /^(from|from location|origin|coming from|picked up from)$/i, slot: "fromPlace" },
  { test: /^(to|to location|destination|going to|delivered to|dropped at)$/i, slot: "toPlace" },
  { test: /^(hours|hour meter|machine hours|engine hours)$/i, slot: "hours" },
  { test: /^(customer|customer name|account)$/i, slot: "customer" },
  { test: /^(hauled by|driver|truck|transported by|carrier|who moved)$/i, slot: "hauledBy" },
  { test: /^(submitted by|completed by|user|tech|technician|employee)$/i, slot: "submittedBy" },
  { test: /^(notes|note|comments|comment|remarks)$/i, slot: "notes" },
  { test: /^(date|time|date time|submitted|form date)$/i, slot: "filedAt" },
];

function slotFor(label: string): Slot | null {
  const clean = label.replace(/[:*#]+$/g, "").trim();
  for (const entry of SLOTS) {
    if (entry.test.test(clean)) return entry.slot;
  }
  return null;
}

export function pairsFromMarks(marks: TextMark[]): FieldPair[] {
  const buckets = new Map<number, TextMark[]>();
  for (const mark of marks) {
    if (!mark.str.trim()) continue;
    const y = Math.round(mark.y);
    let key = y;
    for (const existing of buckets.keys()) {
      if (Math.abs(existing - y) <= 2) {
        key = existing;
        break;
      }
    }
    const list = buckets.get(key) ?? [];
    list.push(mark);
    buckets.set(key, list);
  }

  const pairs: FieldPair[] = [];
  const lines = [...buckets.keys()].sort((a, b) => b - a);
  for (const y of lines) {
    const items = (buckets.get(y) ?? []).slice().sort((a, b) => a.x - b.x);
    const chunks: string[] = [];
    let buffer = "";
    let lastX = Number.NEGATIVE_INFINITY;
    for (const item of items) {
      if (!item.str.trim()) continue;
      if (buffer && item.x - lastX > COLUMN_GAP) {
        chunks.push(tidy(buffer));
        buffer = item.str;
      } else {
        buffer += item.str;
      }
      lastX = item.x;
    }
    if (tidy(buffer)) chunks.push(tidy(buffer));
    if (chunks.length >= 2) {
      pairs.push({ label: chunks[0] ?? "", value: chunks.slice(1).join(" ") });
    } else if (chunks.length === 1 && chunks[0]?.includes(":")) {
      const [label, ...rest] = chunks[0].split(":");
      const value = rest.join(":").trim();
      if (label?.trim() && value) pairs.push({ label: label.trim(), value });
    }
  }
  return pairs;
}

export function draftFromParts(
  filename: string,
  pairs: FieldPair[],
  rawText: string,
): SlipDraft {
  const fromName = parseFastFieldFilename(filename);
  const draft: SlipDraft = {
    filedAt: null,
    yard: fromName.yard,
    model: fromName.model,
    stockNo: fromName.stockNo,
    serial: fromName.serial,
    attachment: fromName.attachment,
    direction: "",
    fromPlace: "",
    toPlace: "",
    hours: "",
    customer: "",
    hauledBy: "",
    submittedBy: "",
    notes: "",
    filename,
    rawText,
    fields: pairs,
    photos: [],
    completeness: pairs.length >= 2 || rawText.trim().length > 40 ? "full" : "filename",
  };

  let directionText = "";
  for (const pair of pairs) {
    const slot = slotFor(pair.label);
    const value = emptyToBlank(pair.value);
    if (!slot || !value) continue;
    if (slot === "filedAt") {
      draft.filedAt = draft.filedAt ?? parseShopDate(value);
      continue;
    }
    if (slot === "direction") {
      directionText = value;
      continue;
    }
    if (slot === "model") {
      draft.model = value.toUpperCase();
      continue;
    }
    if (slot === "notes") {
      draft.notes = draft.notes ? `${draft.notes} ${value}` : value;
      continue;
    }
    if (!draft[slot]) draft[slot] = value;
  }
  draft.direction = inferDirection(directionText);
  return draft;
}

export function draftFromMarks(filename: string, marks: TextMark[]): SlipDraft {
  const pairs = pairsFromMarks(marks);
  const raw =
    pairs.length > 0
      ? pairs.map((pair) => `${pair.label}: ${pair.value}`).join("\n")
      : tidy(marks.map((mark) => mark.str).join(" "));
  return draftFromParts(filename, pairs, raw);
}

function splitCsv(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
      continue;
    }
    if (char === "," && !quoted) {
      cells.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current);
  return cells;
}

export function draftsFromCsv(filename: string, text: string): SlipDraft[] {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim());
  if (lines.length < 2) return [];
  const headers = splitCsv(lines[0] ?? "").map((cell) => cell.trim());
  const drafts: SlipDraft[] = [];
  for (const line of lines.slice(1)) {
    const cells = splitCsv(line);
    const pairs = headers
      .map((label, index) => ({ label, value: tidy(cells[index] ?? "") }))
      .filter((pair) => pair.label && pair.value);
    if (pairs.length === 0) continue;
    const draft = draftFromParts(filename, pairs, pairs.map((pair) => `${pair.label}: ${pair.value}`).join("\n"));
    if (draft.stockNo || draft.model || draft.serial) drafts.push(draft);
  }
  return drafts;
}

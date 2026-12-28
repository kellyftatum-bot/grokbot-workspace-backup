import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  FileText,
  Pencil,
  Printer,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import {
  listMovements,
  removeMovement,
  reportMovements,
  saveCsv,
  saveManual,
  savePdf,
  syncFastField,
} from "@/lib/movements.functions";
import { importRentalSheet, listRentals, removeRental, saveRental, type RentalStatus, type RentalUnit } from "@/lib/rental.functions";
import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { signOut } from "@/lib/auth/client";
import { addPerson, listPeople, removePerson, setPersonLock, setPersonPassword, type YardSeat } from "@/lib/people.functions";
import { deskSettings, saveDeskSettings } from "@/lib/companies.functions";
import { previewPathPrefix } from "@/lib/preview-path-prefix";
import type { Direction, Movement, SlipPhoto } from "@/lib/slip";

type Draft = {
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
};

const EMPTY_DRAFT: Draft = {
  yard: "",
  model: "",
  stockNo: "",
  serial: "",
  attachment: "",
  direction: "",
  fromPlace: "",
  toPlace: "",
  hours: "",
  customer: "",
  hauledBy: "",
  submittedBy: "",
  notes: "",
};

const FIELDS: { key: keyof Draft; label: string; wide?: boolean }[] = [
  { key: "yard", label: "Yard" },
  { key: "model", label: "Model" },
  { key: "stockNo", label: "Stock #" },
  { key: "serial", label: "Machine SN#" },
  { key: "attachment", label: "Attachment" },
  { key: "hours", label: "Hours" },
  { key: "fromPlace", label: "From" },
  { key: "toPlace", label: "To" },
  { key: "customer", label: "Customer" },
  { key: "hauledBy", label: "Hauled by" },
  { key: "submittedBy", label: "Submitted by" },
  { key: "notes", label: "Notes", wide: true },
];

function whenLabel(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function directionLabel(direction: Direction): string {
  if (direction === "in") return "Came in";
  if (direction === "out") return "Left";
  if (direction === "transfer") return "Transfer";
  return "Movement";
}

function badgeClass(direction: Direction): string {
  if (direction === "in") return "bg-steel text-cream";
  if (direction === "out") return "bg-orange text-cream";
  if (direction === "transfer") return "border border-steel text-steel";
  return "bg-chip text-muted";
}

function machineSn(row: Movement): string {
  const labeled = row.fields.find((field) => /machine\s*sn/i.test(field.label))?.value.trim() ?? "";
  return labeled || row.stockNo || row.serial;
}

function withIt(row: Movement): string {
  const machine = machineSn(row).toLowerCase();
  const fromFields = row.fields.find((field) => /attachment\s*sn/i.test(field.label))?.value ?? "";
  const candidate =
    fromFields &&
    fromFields.toLowerCase() !== row.attachment.toLowerCase() &&
    fromFields.toLowerCase() !== machine
      ? fromFields
      : row.serial &&
          row.serial.toLowerCase() !== row.attachment.toLowerCase() &&
          row.serial.toLowerCase() !== machine &&
          row.serial.toLowerCase() !== row.stockNo.toLowerCase()
        ? row.serial
        : "";
  return [row.attachment, candidate ? `SN ${candidate}` : ""].filter(Boolean).join(" · ");
}

function authHeaders(): HeadersInit {
  const headers: Record<string, string> = {};
  if (typeof window === "undefined") return headers;
  try {
    const token = window.sessionStorage.getItem("grok-auth.bearer-token");
    if (token) headers.Authorization = `Bearer ${token}`;
  } catch {
    /* ignore */
  }
  return headers;
}

function YardImage({ file, alt, className }: { file: string; alt: string; className: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let dead = false;
    let url = "";
    void fetch(photoSrc(file), { headers: authHeaders(), credentials: "include" })
      .then((response) => (response.ok ? response.blob() : null))
      .then((blob) => {
        if (!blob || dead) return;
        url = URL.createObjectURL(blob);
        setSrc(url);
      })
      .catch(() => undefined);
    return () => {
      dead = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);
  if (!src) return <div className={`${className} animate-pulse`} />;
  return <img src={src} alt={alt} className={className} />;
}

function photoSrc(file: string): string {
  const prefix =
    typeof window === "undefined"
      ? ""
      : (previewPathPrefix(window.location.hostname, window.location.pathname) ?? "");
  return `${prefix}/api/yard-photo/${encodeURIComponent(file)}`;
}

function slipFileName(row: Movement): string {
  const base = [row.yard, row.model, row.stockNo || machineSn(row)].filter(Boolean).join("-");
  return `${base.replace(/[^\w.-]+/g, "-") || "slip"}.pdf`;
}

function pdfText(value: string): string {
  return value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7E]/g, "");
}

function wrapPdf(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = pdfText(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function tidyFact(value: string): string {
  return value.replace(/\$subform[^$]*\$/gi, " ").replace(/\s+/g, " ").trim();
}

function blankFact(value: string): boolean {
  const s = tidyFact(value);
  return !s || /^(n\/?a|none|not sure yet|movement|\.{1,3}|\?+|—|-)$/i.test(s);
}

function sameFact(left: string, right: string): boolean {
  const words = (value: string) =>
    new Set(
      value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .split(" ")
        .filter((word) => word && !["the", "a", "of", "is", "for", "or"].includes(word)),
    );
  const a = words(left);
  const b = words(right);
  let shared = 0;
  for (const word of a) if (b.has(word)) shared += 1;
  return shared > 0 && (shared === a.size || shared === b.size);
}

function prettyPerson(value: string): string {
  return tidyFact(value).replace(/\s+([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i, " | $1");
}

function slipTitle(row: Movement): string {
  const attachment = row.fields.find((field) => /attachment model/i.test(field.label))?.value ?? "";
  const model = tidyFact(row.model) || tidyFact(attachment) || "Attachment";
  const sn = tidyFact(machineSn(row));
  const stock = tidyFact(row.stockNo);
  const id = stock && stock.toLowerCase() !== model.toLowerCase() ? stock : sn.toLowerCase() !== model.toLowerCase() ? sn : "";
  return `${model} ${id}`.trim();
}

function slipFacts(row: Movement): [string, string][] {
  const lines: [string, string][] = [];
  const add = (label: string, value: string) => {
    const clean = /submitted|printed name|rep/i.test(label) ? prettyPerson(value) : tidyFact(value);
    if (blankFact(clean)) return;
    if (lines.some(([haveLabel, haveValue]) => haveLabel.toLowerCase() === label.toLowerCase() && haveValue.toLowerCase() === clean.toLowerCase())) return;
    if (lines.some(([haveLabel, haveValue]) => haveValue.toLowerCase() === clean.toLowerCase() && sameFact(haveLabel, label))) return;
    lines.push([label, clean]);
  };
  for (const field of row.fields) add(field.label, field.value);
  add("Yard", row.yard);
  add("Machine SN#", machineSn(row));
  add("Stock", row.stockNo);
  add("Machine model", row.model);
  add("Attachment", row.attachment);
  add("Hours", row.hours);
  add("From", row.fromPlace);
  add("To", row.toPlace);
  add("Customer", row.customer);
  add("Hauled by", row.hauledBy);
  add("Submitted by", row.submittedBy);
  add("Direction", directionLabel(row.direction));
  return lines;
}

const PAPER_W = 612;
const PAPER_H = 792;
const PAPER_MARGIN = 40;
const PAPER_WIDTH = PAPER_W - PAPER_MARGIN * 2;
const RULE = rgb(0.78, 0.76, 0.72);
const BAND = rgb(0.93, 0.91, 0.88);
const PAPER_INK = rgb(0.1, 0.09, 0.08);
const PAPER_ORANGE = rgb(0.89, 0.36, 0.07);
const PAPER_MUTED = rgb(0.43, 0.4, 0.36);

function stampPages(doc: PDFDocument, font: PDFFont) {
  const pages = doc.getPages();
  pages.forEach((page, index) => {
    const width = page.getWidth();
    page.drawLine({ start: { x: PAPER_MARGIN, y: 30 }, end: { x: width - PAPER_MARGIN, y: 30 }, thickness: 0.8, color: PAPER_INK });
    page.drawText("The Yard", { x: PAPER_MARGIN, y: 16, size: 8, font, color: PAPER_MUTED });
    const label = `Page ${index + 1} of ${pages.length}`;
    page.drawText(label, { x: width - PAPER_MARGIN - font.widthOfTextAtSize(label, 8), y: 16, size: 8, font, color: PAPER_MUTED });
  });
}

async function buildSlipPdf(row: Movement, brand: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page = doc.addPage([PAPER_W, PAPER_H]);
  let y = PAPER_H - PAPER_MARGIN;

  const room = (need: number) => {
    if (y - need < 46) {
      page = doc.addPage([PAPER_W, PAPER_H]);
      y = PAPER_H - PAPER_MARGIN;
    }
  };
  const rule = (label: string, value: string) => {
    const labelLines = wrapPdf(label, bold, 9, 188);
    const valueLines = wrapPdf(value, font, 11, PAPER_WIDTH - 210);
    const count = Math.max(labelLines.length, valueLines.length, 1);
    const height = count * 14 + 12;
    room(height);
    const bottom = y - height;
    page.drawLine({ start: { x: PAPER_MARGIN, y: bottom }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y: bottom }, thickness: 0.4, color: RULE });
    labelLines.forEach((line, index) => {
      page.drawText(line, { x: PAPER_MARGIN, y: y - 16 - index * 14, size: 9, font: bold, color: PAPER_MUTED });
    });
    valueLines.forEach((line, index) => {
      page.drawText(line, { x: PAPER_MARGIN + 206, y: y - 16 - index * 14, size: 11, font, color: PAPER_INK });
    });
    y = bottom;
  };

  page.drawText(pdfText(brand.toUpperCase()), { x: PAPER_MARGIN, y, size: 9, font: bold, color: PAPER_ORANGE });
  const created = whenLabel(row.filedAt);
  page.drawText(created, { x: PAPER_W - PAPER_MARGIN - font.widthOfTextAtSize(created, 9), y, size: 9, font, color: PAPER_MUTED });
  y -= 22;
  page.drawText(pdfText(slipTitle(row)), { x: PAPER_MARGIN, y, size: 22, font: bold, color: PAPER_INK });
  y -= 8;
  page.drawLine({ start: { x: PAPER_MARGIN, y }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y }, thickness: 1.2, color: PAPER_INK });
  y -= 4;
  rule("Yard", row.yard || "Yard missing");
  rule("When", whenLabel(row.filedAt));
  rule("Movement", directionLabel(row.direction));
  for (const [label, value] of slipFacts(row)) rule(label, value);

  const shots: { label: string; width: number; height: number; image: Awaited<ReturnType<PDFDocument["embedJpg"]>> }[] = [];
  for (const photo of row.photos) {
    try {
      const response = await fetch(photoSrc(photo.file), { headers: authHeaders(), credentials: "include" });
      if (!response.ok) continue;
      const bytes = new Uint8Array(await response.arrayBuffer());
      const image = bytes[0] === 0x89 ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
      const cell = (PAPER_WIDTH - 16) / 2;
      const scale = Math.min(cell / image.width, 230 / image.height, 1);
      shots.push({ label: photo.label, width: image.width * scale, height: image.height * scale, image });
    } catch {
      shots.push({ label: `${photo.label} did not embed`, width: 0, height: 0, image: null as never });
    }
  }
  if (shots.length > 0) {
    room(36);
    y -= 18;
    page.drawText("Photos", { x: PAPER_MARGIN, y, size: 16, font: bold, color: PAPER_INK });
    y -= 8;
    page.drawLine({ start: { x: PAPER_MARGIN, y }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y }, thickness: 0.8, color: PAPER_INK });
    y -= 12;
  }
  for (let index = 0; index < shots.length; index += 2) {
    const pair = shots.slice(index, index + 2).filter((shot) => shot.height > 0);
    if (pair.length === 0) continue;
    const height = Math.max(...pair.map((shot) => shot.height)) + 16;
    room(height + 8);
    pair.forEach((shot, column) => {
      const x = PAPER_MARGIN + column * ((PAPER_WIDTH - 16) / 2 + 16);
      page.drawText(pdfText(shot.label).toUpperCase(), { x, y, size: 8, font: bold, color: PAPER_MUTED });
      page.drawImage(shot.image, { x, y: y - 12 - shot.height, width: shot.width, height: shot.height });
    });
    y -= height + 14;
  }

  stampPages(doc, font);
  return doc.save();
}

function whenShort(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function fitCell(text: string, face: PDFFont, size: number, max: number): string {
  const clean = pdfText(text);
  if (face.widthOfTextAtSize(clean, size) <= max) return clean;
  let out = clean;
  while (out.length > 1 && face.widthOfTextAtSize(`${out}...`, size) > max) out = out.slice(0, -1);
  return `${out.trim()}...`;
}

async function buildReportPdf(rows: Movement[], title: string, brand: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page = doc.addPage([PAPER_W, PAPER_H]);
  let y = PAPER_H - PAPER_MARGIN;
  const parts = title.split("|").map((part) => part.trim());
  const [period = "All dates", location = "All yards", model = "All models", movement = "Every move"] = parts;

  const room = (need: number) => {
    if (y - need < 46) {
      page = doc.addPage([PAPER_W, PAPER_H]);
      y = PAPER_H - PAPER_MARGIN;
    }
  };
  const meta = (label: string, value: string) => {
    const height = 22;
    room(height);
    const bottom = y - height;
    page.drawLine({ start: { x: PAPER_MARGIN, y: bottom }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y: bottom }, thickness: 0.4, color: RULE });
    page.drawText(label, { x: PAPER_MARGIN, y: bottom + 7, size: 9, font: bold, color: PAPER_MUTED });
    page.drawText(pdfText(value), { x: PAPER_MARGIN + 150, y: bottom + 7, size: 10, font, color: PAPER_INK });
    y = bottom;
  };
  const columns: { label: string; width: number; value: (row: Movement, index: number) => string }[] = [
    { label: "No.", width: 28, value: (_row, index) => String(index + 1) },
    { label: "When", width: 78, value: (row) => whenShort(row.filedAt) },
    { label: "Model", width: 78, value: (row) => row.model || row.attachment || "Attachment" },
    { label: "SN", width: 52, value: (row) => row.stockNo || machineSn(row) },
    { label: "Yard", width: 62, value: (row) => row.yard },
    { label: "Move", width: 52, value: (row) => directionLabel(row.direction) },
    { label: "Hours", width: 36, value: (row) => row.hours },
    { label: "To", width: 78, value: (row) => row.toPlace },
    { label: "Customer", width: 68, value: (row) => row.customer },
  ];

  page.drawText(pdfText(brand.toUpperCase()), { x: PAPER_MARGIN, y, size: 9, font: bold, color: PAPER_ORANGE });
  y -= 20;
  page.drawText("Equipment Movement Report", { x: PAPER_MARGIN, y, size: 18, font: bold, color: PAPER_INK });
  y -= 8;
  page.drawLine({ start: { x: PAPER_MARGIN, y }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y }, thickness: 1.4, color: PAPER_INK });
  y -= 2;
  meta("Reporting period", period);
  meta("Location", location);
  meta("Model", model);
  meta("Movement", movement);
  meta("Movements", String(rows.length));

  const drawTableHead = () => {
    const height = 22;
    room(height + 8);
    y -= 16;
    page.drawText("Movements", { x: PAPER_MARGIN, y, size: 14, font: bold, color: PAPER_INK });
    y -= 8;
    page.drawRectangle({ x: PAPER_MARGIN, y: y - height, width: PAPER_WIDTH, height, color: BAND });
    let x = PAPER_MARGIN + 4;
    for (const column of columns) {
      page.drawText(column.label, { x, y: y - 15, size: 8, font: bold, color: PAPER_INK });
      x += column.width;
    }
    y -= height;
  };
  drawTableHead();
  rows.forEach((row, index) => {
    const height = 20;
    if (y - height < 46) {
      page = doc.addPage([PAPER_W, PAPER_H]);
      y = PAPER_H - PAPER_MARGIN;
      drawTableHead();
    }
    if (index % 2 === 1) page.drawRectangle({ x: PAPER_MARGIN, y: y - height, width: PAPER_WIDTH, height, color: rgb(0.97, 0.96, 0.94) });
    page.drawLine({ start: { x: PAPER_MARGIN, y: y - height }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y: y - height }, thickness: 0.3, color: RULE });
    let x = PAPER_MARGIN + 4;
    for (const column of columns) {
      page.drawText(fitCell(column.value(row, index), font, 8, column.width - 6), { x, y: y - 13, size: 8, font, color: PAPER_INK });
      x += column.width;
    }
    y -= height;
  });

  room(40);
  y -= 22;
  page.drawText("Slip detail", { x: PAPER_MARGIN, y, size: 14, font: bold, color: PAPER_INK });
  y -= 6;
  page.drawLine({ start: { x: PAPER_MARGIN, y }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y }, thickness: 0.8, color: PAPER_INK });
  y -= 8;

  rows.forEach((row, index) => {
    const facts = slipFacts(row);
    const block = 28 + facts.length * 22;
    if ((block < 640 && y - block < 46) || y < 120) {
      page = doc.addPage([PAPER_W, PAPER_H]);
      y = PAPER_H - PAPER_MARGIN;
    }
    y -= 12;
    const bar = 24;
    page.drawRectangle({ x: PAPER_MARGIN, y: y - bar, width: PAPER_WIDTH, height: bar, color: BAND });
    page.drawText(pdfText(`${index + 1}   ${slipTitle(row)}`), { x: PAPER_MARGIN + 8, y: y - 16, size: 11, font: bold, color: PAPER_INK });
    const aside = pdfText(`${row.yard || "Yard"}  |  ${directionLabel(row.direction)}`);
    page.drawText(aside, { x: PAPER_W - PAPER_MARGIN - bold.widthOfTextAtSize(aside, 9) - 8, y: y - 15, size: 9, font: bold, color: PAPER_ORANGE });
    y -= bar;
    const rule = (label: string, value: string) => {
      const labelLines = wrapPdf(label, bold, 9, 188);
      const valueLines = wrapPdf(value, font, 10, PAPER_WIDTH - 210);
      const count = Math.max(labelLines.length, valueLines.length, 1);
      const height = count * 13 + 10;
      if (y - height < 46) {
        page = doc.addPage([PAPER_W, PAPER_H]);
        y = PAPER_H - PAPER_MARGIN;
      }
      const bottom = y - height;
      page.drawLine({ start: { x: PAPER_MARGIN, y: bottom }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y: bottom }, thickness: 0.4, color: RULE });
      labelLines.forEach((line, lineIndex) => {
        page.drawText(line, { x: PAPER_MARGIN + 8, y: y - 14 - lineIndex * 13, size: 9, font: bold, color: PAPER_MUTED });
      });
      valueLines.forEach((line, lineIndex) => {
        page.drawText(line, { x: PAPER_MARGIN + 206, y: y - 14 - lineIndex * 13, size: 10, font, color: PAPER_INK });
      });
      y = bottom;
    };
    rule("When", whenLabel(row.filedAt));
    for (const [label, value] of facts) rule(label, value);
    if (row.photos.length > 0) rule("Photos", `${row.photos.length} on the slip`);
  });

  stampPages(doc, font);
  return doc.save();
}

function problem(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "That didn't land. Try the file again.";
}

async function fileToBase64(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  const size = 0x8000;
  for (let index = 0; index < bytes.length; index += size) {
    binary += String.fromCharCode(...bytes.subarray(index, index + size));
  }
  return btoa(binary);
}

function draftFromRow(row: Movement): Draft {
  return {
    yard: row.yard,
    model: row.model,
    stockNo: row.stockNo,
    serial: machineSn(row),
    attachment: row.attachment,
    direction: row.direction,
    fromPlace: row.fromPlace,
    toPlace: row.toPlace,
    hours: row.hours,
    customer: row.customer,
    hauledBy: row.hauledBy,
    submittedBy: row.submittedBy,
    notes: row.notes,
  };
}

export function YardDesk({
  seat,
  company,
  onCompanies,
}: {
  seat: YardSeat;
  company: { id: string; name: string; fastfield: boolean };
  onCompanies?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [yard, setYard] = useState("");
  const [mode, setMode] = useState("");
  const [rows, setRows] = useState<Movement[]>([]);
  const [total, setTotal] = useState(0);
  const [shown, setShown] = useState(200);
  const [yards, setYards] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<SlipPhoto | null>(null);
  useEffect(() => {
    setZoom(null);
  }, [selectedId]);
  const [editing, setEditing] = useState(false);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("");
  const [feed, setFeed] = useState("Checking the FastField portal…");
  const [busy, setBusy] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fastfieldOn, setFastfieldOn] = useState(company.fastfield);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [rentalOpen, setRentalOpen] = useState(false);
  const [notices, setNotices] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selected = rows.find((row) => row.id === selectedId) ?? null;

  useEffect(() => {
    const handle = window.setTimeout(() => {
      listMovements({ data: { query, yard, mode, limit: shown, companyId: company.id } })
        .then((result) => {
          setRows(result.rows);
          setYards(result.yards);
          setTotal(result.total);
        })
        .catch((error: unknown) => setStatus(problem(error)));
    }, query ? 180 : 0);
    return () => window.clearTimeout(handle);
  }, [query, yard, mode, shown]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (zoom) {
          setZoom(null);
          return;
        }
        if (reportsOpen) {
          setReportsOpen(false);
          return;
        }
        if (rentalOpen) {
          setRentalOpen(false);
          return;
        }
        if (settingsOpen) {
          setSettingsOpen(false);
          return;
        }
        if (selectedId || creating) {
          setSelectedId(null);
          setCreating(false);
          setEditing(false);
          setConfirmRemove(false);
        }
        return;
      }
      if (event.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom, selectedId, creating, settingsOpen, reportsOpen, rentalOpen]);

  useEffect(() => {
    try {
      setNotices(localStorage.getItem("yard-notify") === "on" && Notification.permission === "granted");
    } catch {
      setNotices(false);
    }
  }, []);

  function notify(message: string) {
    try {
      if (localStorage.getItem("yard-notify") !== "on" || Notification.permission !== "granted") return;
      new Notification("The Yard", { body: message });
    } catch {
      /* the browser refused the notice */
    }
  }

  async function syncNow() {
    setBusy(true);
    try {
      const result = await syncFastField({ data: { companyId: company.id } });
      setFeed(result.message);
      setStatus(result.message);
      if (result.ok && (result.added > 0 || result.merged > 0 || result.updated > 0)) {
        const next = await listMovements({ data: filtersRef.current });
        setRows(next.rows);
        setYards(next.yards);
        setTotal(next.total);
        notify(result.message);
      }
      return result.message;
    } catch (error) {
      const message = problem(error);
      setFeed(message);
      setStatus(message);
      return message;
    } finally {
      setBusy(false);
    }
  }

  const filtersRef = useRef({ query, yard, mode, limit: shown, companyId: company.id });
  filtersRef.current = { query, yard, mode, limit: shown, companyId: company.id };

  useEffect(() => {
    if (!fastfieldOn) {
      setFeed("This desk doesn't use FastField.");
      return;
    }
    let stop = false;
    async function tick() {
      try {
        const result = await syncFastField({ data: { companyId: company.id } });
        if (stop) return;
        setFeed(result.message);
        if (result.ok && (result.added > 0 || result.merged > 0 || result.updated > 0)) {
          const next = await listMovements({ data: filtersRef.current });
          if (stop) return;
          setRows(next.rows);
          setYards(next.yards);
          setTotal(next.total);
          try {
            if (localStorage.getItem("yard-notify") === "on" && Notification.permission === "granted") {
              new Notification("The Yard", { body: result.message });
            }
          } catch {
            /* ignore */
          }
        }
      } catch (error) {
        if (!stop) setFeed(problem(error));
      }
    }
    void tick();
    const handle = window.setInterval(() => void tick(), 60000);
    return () => {
      stop = true;
      window.clearInterval(handle);
    };
  }, [company.id, fastfieldOn]);

  async function refresh() {
    const result = await listMovements({ data: { query, yard, mode, companyId: company.id } });
    setRows(result.rows);
    setYards(result.yards);
    setTotal(result.total);
  }

  async function takeFiles(list: FileList | File[]) {
    const files = [...list];
    if (files.length === 0) return;
    setBusy(true);
    setStatus("");
    const notes: string[] = [];
    for (const file of files) {
      try {
        const lower = file.name.toLowerCase();
        if (lower.endsWith(".csv") || file.type.includes("csv")) {
          const result = await saveCsv({ data: { filename: file.name, text: await file.text(), companyId: company.id } });
          notes.push(`${result.saved.length} from ${file.name}`);
          continue;
        }
        const result = await savePdf({ data: { filename: file.name, base64: await fileToBase64(file), companyId: company.id } });
        const label = result.row.stockNo || result.row.model || file.name;
        if (result.status === "duplicate") notes.push(`${label} was already on the desk`);
        else if (result.status === "merged") notes.push(`Filled in ${label}`);
        else notes.push(`${label} is on the desk`);
        setSelectedId(result.row.id);
      } catch (error) {
        notes.push(`${file.name}: ${problem(error)}`);
      }
    }
    try {
      await refresh();
    } catch (error) {
      notes.push(problem(error));
    }
    setStatus(notes.join(" · "));
    setBusy(false);
    setEditing(false);
    setCreating(false);
  }

  const takeFilesRef = useRef<(list: FileList | File[]) => Promise<void>>(async () => {});
  takeFilesRef.current = takeFiles;

  useEffect(() => {
    const over = (event: DragEvent) => {
      if (![...(event.dataTransfer?.types ?? [])].includes("Files")) return;
      event.preventDefault();
      setDragging(true);
    };
    const drop = (event: DragEvent) => {
      if (!event.dataTransfer?.files?.length) return;
      event.preventDefault();
      setDragging(false);
      void takeFilesRef.current(event.dataTransfer.files);
    };
    const end = () => setDragging(false);
    window.addEventListener("dragover", over);
    window.addEventListener("drop", drop);
    window.addEventListener("dragend", end);
    return () => {
      window.removeEventListener("dragover", over);
      window.removeEventListener("drop", drop);
      window.removeEventListener("dragend", end);
    };
  }, []);

  const needle = query.trim().toLowerCase();
  const exact = useMemo(() => {
    if (needle.length < 3) return null;
    return (
      rows.find(
        (row) => row.stockNo.toLowerCase() === needle || row.serial.toLowerCase() === needle,
      ) ?? null
    );
  }, [needle, rows]);

  function openRow(row: Movement) {
    setSelectedId(row.id);
    setEditing(false);
    setCreating(false);
    setConfirmRemove(false);
    setDraft(draftFromRow(row));
  }

  function startCreate() {
    setCreating(true);
    setEditing(true);
    setSelectedId(null);
    setConfirmRemove(false);
    setDraft(EMPTY_DRAFT);
  }

  async function saveDraft() {
    setBusy(true);
    setStatus("");
    try {
      const result = await saveManual({
        data: {
          ...(creating || !selected ? {} : { id: selected.id }),
          ...draft,
          filedAt: selected?.filedAt,
          companyId: company.id,
        },
      });
      setSelectedId(result.row.id);
      setCreating(false);
      setEditing(false);
      setStatus(creating ? `${result.row.stockNo || result.row.model} is on the desk` : "Slip updated");
      await refresh();
    } catch (error) {
      setStatus(problem(error));
    } finally {
      setBusy(false);
    }
  }

  async function removeSelected() {
    if (!selected) return;
    setBusy(true);
    try {
      await removeMovement({ data: { id: selected.id, companyId: company.id } });
      setSelectedId(null);
      setConfirmRemove(false);
      setStatus("Removed from the desk");
      await refresh();
    } catch (error) {
      setStatus(problem(error));
    } finally {
      setBusy(false);
    }
  }

  function closePanel() {
    setSelectedId(null);
    setCreating(false);
    setEditing(false);
    setConfirmRemove(false);
  }

  async function saveCopy() {
    if (editing || creating) {
      void saveDraft();
      return;
    }
    if (!selected) return;
    setBusy(true);
    setStatus("Making the PDF…");
    try {
      const bytes = await buildSlipPdf(selected, company.name);
      const blob = new Blob([Uint8Array.from(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = slipFileName(selected);
      link.click();
      URL.revokeObjectURL(url);
      setStatus("Saved the PDF");
    } catch (error) {
      setStatus(problem(error));
    } finally {
      setBusy(false);
    }
  }

  const panelOpen = Boolean(selected) || creating;

  return (
    <div className="min-h-screen pb-28">
      <header className="desk-chrome bg-steel text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm tracking-widest text-orange">{company.name.toUpperCase()}</p>
            <h1 className="font-display text-5xl leading-none tracking-wide">The Yard</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="max-w-sm text-sm leading-relaxed text-cream/80">
              {fastfieldOn
                ? "Machine Movement slips from the FastField portal land here on their own. Drop a PDF if you still have the email."
                : "This company's desk. Add slips by hand, or drop a PDF."}
            </p>
            <button type="button" onClick={() => setRentalOpen(true)} className="h-11 bg-orange px-4 font-semibold text-cream">
              Rentals
            </button>
            {onCompanies ? (
              <button type="button" onClick={onCompanies} className="h-11 border border-cream/30 px-4 font-semibold text-cream">
                Companies
              </button>
            ) : null}
            <button type="button" onClick={() => setSettingsOpen(true)} className="h-11 border border-cream/30 px-4 font-semibold text-cream">
              Settings
            </button>
            {seat.role !== "user" ? (
              <button type="button" onClick={() => setPeopleOpen(true)} className="h-11 bg-orange px-4 font-semibold text-cream">
                Add user
              </button>
            ) : null}
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-5">
          <label className="relative block">
            <span className="sr-only">Search the desk</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted" />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Stock #, serial, model, yard…"
              className="h-12 w-full rounded-md border border-transparent bg-card pr-4 pl-11 text-lg text-ink placeholder:text-muted"
            />
          </label>
        </div>
        <p className="mx-auto max-w-6xl px-4 pb-4 text-sm text-cream/70" aria-live="polite">
          {feed}
        </p>
      </header>

      <div className="desk-chrome mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <Chip active={yard === ""} onClick={() => setYard("")}>
            All yards
          </Chip>
          {yards.map((name) => (
            <Chip key={name} active={yard === name} onClick={() => setYard(name)}>
              {name}
            </Chip>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          <Chip active={mode === ""} onClick={() => setMode("")}>
            Every slip
          </Chip>
          <Chip active={mode === "in"} onClick={() => setMode("in")}>
            Came in
          </Chip>
          <Chip active={mode === "out"} onClick={() => setMode("out")}>
            Left
          </Chip>
          <Chip active={mode === "transfer"} onClick={() => setMode("transfer")}>
            Transfer
          </Chip>
          <Chip active={mode === "filename"} onClick={() => setMode("filename")}>
            Needs the PDF
          </Chip>
          <span className="ml-auto text-sm text-muted">
            {total > rows.length ? `${rows.length} of ${total}` : rows.length} {total === 1 ? "slip" : "slips"}
          </span>
        </div>

        {exact ? (
          <button
            type="button"
            onClick={() => openRow(exact)}
            className="border-l-4 border-orange bg-card px-4 py-3 text-left"
          >
            <p className="font-display text-sm tracking-widest text-orange">LAST SEEN</p>
            <p className="font-display text-4xl leading-none tracking-wide">
              {exact.model || "Machine"} <span className="text-orange">{exact.stockNo || exact.serial}</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              {exact.yard || "Yard not on the slip"} · {whenLabel(exact.filedAt)} · {directionLabel(exact.direction)}
              {exact.completeness === "filename" ? " · PDF still needed" : ""}
            </p>
          </button>
        ) : null}

        {rows.length === 0 ? (
          <div className="border border-dashed border-line bg-card px-4 py-10 text-center">
            <p className="font-display text-2xl tracking-wide">Nothing on the desk matches that.</p>
            <button type="button" className="mt-3 text-sm font-semibold text-orange" onClick={() => { setQuery(""); setYard(""); setMode(""); }}>
              Clear the search
            </button>
          </div>
        ) : (
          <>
            <ul className="flex flex-col gap-2 md:hidden">
              {rows.map((row) => (
                <li key={row.id}>
                  <button type="button" onClick={() => openRow(row)} className="w-full border border-line bg-card px-3 py-3 text-left">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-2xl leading-none tracking-wide">
                          {row.model || "—"} <span className="text-orange">{row.stockNo}</span>
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {row.yard} · {whenLabel(row.filedAt)}
                        </p>
                      </div>
                      <span className={`shrink-0 px-2 py-1 text-xs font-semibold tracking-wide ${badgeClass(row.direction)}`}>
                        {row.completeness === "filename" ? "Name only" : directionLabel(row.direction)}
                      </span>
                    </div>
                    {withIt(row) ? <p className="mt-2 text-sm">{withIt(row)}</p> : null}
                  </button>
                </li>
              ))}
            </ul>

            <div className="hidden overflow-hidden border border-line bg-card md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-chip text-xs tracking-widest text-muted uppercase">
                  <tr>
                    <th className="px-3 py-2 font-semibold">When</th>
                    <th className="px-3 py-2 font-semibold">Yard</th>
                    <th className="px-3 py-2 font-semibold">Model</th>
                    <th className="px-3 py-2 font-semibold">Stock</th>
                    <th className="px-3 py-2 font-semibold">With it</th>
                    <th className="px-3 py-2 font-semibold">Slip</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.id}
                      className="cursor-pointer border-t border-line hover:bg-paper"
                      onClick={() => openRow(row)}
                    >
                      <td className="px-3 py-3 whitespace-nowrap">{whenLabel(row.filedAt)}</td>
                      <td className="px-3 py-3">{row.yard}</td>
                      <td className="px-3 py-3 font-semibold">{row.model}</td>
                      <td className="px-3 py-3 font-display text-xl tracking-wide text-orange">{row.stockNo}</td>
                      <td className="px-3 py-3 text-muted">{withIt(row) || "—"}</td>
                      <td className="px-3 py-3">
                        <span className={`inline-block px-2 py-1 text-xs font-semibold tracking-wide ${badgeClass(row.direction)}`}>
                          {row.completeness === "filename" ? "Name only" : directionLabel(row.direction)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rows.length < total ? (
              <button
                type="button"
                onClick={() => setShown((count) => count + 200)}
                className="h-12 border border-line bg-card font-semibold"
              >
                Load older slips
              </button>
            ) : null}
          </>
        )}
      </div>

      {panelOpen ? (
        <div className="slip-screen fixed inset-0 z-30 flex flex-col bg-paper">
          <div className="no-print flex items-center gap-2 border-b border-line bg-card px-3 py-2">
            <button type="button" onClick={closePanel} className="inline-flex h-11 items-center gap-2 px-2 font-semibold">
              <ArrowLeft className="size-5" />
              Desk
            </button>
            <p className="font-display text-sm tracking-widest text-orange">
              {creating ? "NEW SLIP" : "MACHINE MOVEMENT"}
            </p>
            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-11 items-center gap-2 px-3 font-semibold"
              >
                <Printer className="size-4" />
                Print
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={saveCopy}
                className="inline-flex h-11 items-center gap-2 bg-orange px-4 font-semibold text-cream disabled:opacity-60"
              >
                {editing || creating ? "Save slip" : "Save"}
              </button>
            </div>
          </div>
          <div id="slip-sheet" className="slip-sheet mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-4 py-5">
              {editing ? (
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold">
                    Movement
                    <select
                      value={draft.direction}
                      onChange={(event) => setDraft({ ...draft, direction: event.target.value as Direction })}
                      className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3"
                    >
                      <option value="">Not sure yet</option>
                      <option value="in">Came in</option>
                      <option value="out">Left the yard</option>
                      <option value="transfer">Transfer</option>
                    </select>
                  </label>
                  {FIELDS.map((field) => (
                    <label key={field.key} className="text-sm font-semibold">
                      {field.label}
                      {field.wide ? (
                        <textarea
                          value={draft[field.key]}
                          onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                          rows={3}
                          className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 font-normal"
                        />
                      ) : (
                        <input
                          value={draft[field.key]}
                          onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                          className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 font-normal"
                        />
                      )}
                    </label>
                  ))}
                </div>
              ) : selected ? (
                <div>
                  <p className="font-display text-5xl leading-none tracking-wide">{selected.model || "Machine"}</p>
                  <p className="font-display text-4xl leading-none tracking-wide text-orange">{selected.stockNo || "No stock #"}</p>
                  <p className="mt-2 text-sm text-muted">
                    {selected.yard || "Yard missing"} · {whenLabel(selected.filedAt)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className={`px-2 py-1 text-xs font-semibold tracking-wide ${badgeClass(selected.direction)}`}>
                      {directionLabel(selected.direction)}
                    </span>
                    {selected.completeness === "filename" ? (
                      <span className="bg-chip px-2 py-1 text-xs font-semibold tracking-wide text-muted">PDF still needed</span>
                    ) : null}
                  </div>
                  {selected.completeness === "filename" ? (
                    <p className="mt-4 border-l-4 border-orange bg-paper px-3 py-2 text-sm">
                      This row is just the name on the FastField email. Drop that PDF and the hours, from/to, and who moved it will fill in here.
                    </p>
                  ) : null}
                  <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
                    <Fact label="Machine SN#" value={machineSn(selected)} />
                    <Fact label="Attachment" value={selected.attachment} />
                    <Fact label="Hours" value={selected.hours} />
                    <Fact label="From" value={selected.fromPlace} />
                    <Fact label="To" value={selected.toPlace} />
                    <Fact label="Customer" value={selected.customer} />
                    <Fact label="Hauled by" value={selected.hauledBy} />
                    <Fact label="Submitted by" value={selected.submittedBy} />
                  </dl>
                  {selected.photos.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-xs font-semibold tracking-widest text-muted uppercase">Photos</p>
                      <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {selected.photos.map((photo) => (
                          <button key={photo.file} type="button" onClick={() => setZoom(photo)} className="text-left">
                            <YardImage
                              file={photo.file}
                              alt={photo.label}
                              className="aspect-[4/3] w-full border border-line bg-paper object-cover"
                            />
                            <span className="mt-1 block text-xs text-muted">{photo.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {selected.notes ? <p className="mt-4 text-sm leading-relaxed">{selected.notes}</p> : null}
                  {selected.fields.length > 0 ? (
                    <div className="mt-4 border-t border-line pt-3">
                      <p className="text-xs font-semibold tracking-widest text-muted uppercase">On the slip</p>
                      <dl className="mt-2 flex flex-col gap-1 text-sm">
                        {selected.fields.map((field) => (
                          <div key={`${field.label}-${field.value}`} className="grid grid-cols-[7rem_1fr] gap-2">
                            <dt className="text-muted">{field.label}</dt>
                            <dd>{field.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ) : null}
                  {selected.filename ? (
                    <p className="mt-4 flex items-start gap-2 text-xs text-muted">
                      <FileText className="mt-0.5 size-4 shrink-0" />
                      {selected.filename}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
            <div className="no-print flex flex-wrap gap-2 border-t border-line bg-card px-4 py-3">
              {editing ? (
                <>
                  <button type="button" disabled={busy} onClick={() => void saveDraft()} className="h-11 bg-orange px-4 font-semibold text-cream disabled:opacity-60">
                    Save slip
                  </button>
                  <button
                    type="button"
                    className="h-11 px-3"
                    onClick={() => {
                      if (creating) {
                        setCreating(false);
                        setEditing(false);
                      } else if (selected) {
                        setDraft(draftFromRow(selected));
                        setEditing(false);
                      }
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="inline-flex h-11 items-center gap-2 px-3 font-semibold"
                    onClick={() => {
                      if (selected) setDraft(draftFromRow(selected));
                      setEditing(true);
                    }}
                  >
                    <Pencil className="size-4" />
                    Edit
                  </button>
                  {confirmRemove ? (
                    <button type="button" disabled={busy} onClick={() => void removeSelected()} className="inline-flex h-11 items-center gap-2 px-3 font-semibold text-orange">
                      <Trash2 className="size-4" />
                      Yes, remove it
                    </button>
                  ) : (
                    <button type="button" className="inline-flex h-11 items-center gap-2 px-3 text-muted" onClick={() => setConfirmRemove(true)}>
                      <Trash2 className="size-4" />
                      Remove
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
      ) : null}

      <div className="desk-chrome fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Drop Machine Movement PDFs</p>
            <p className="truncate text-sm text-muted" aria-live="polite">
              {status || "The file from the FastField email. CSV exports work too."}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={startCreate} className="h-11 px-3 text-sm font-semibold">
              Log one
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => fileRef.current?.click()}
              className="inline-flex h-11 items-center gap-2 bg-orange px-4 text-sm font-semibold text-cream disabled:opacity-60"
            >
              <Upload className="size-4" />
              {busy ? "Reading…" : "Choose files"}
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.csv,application/pdf,text/csv"
            multiple
            className="sr-only"
            onChange={(event) => {
              if (event.target.files) void takeFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </div>
      </div>

      {settingsOpen ? (
        <SettingsScreen
          seat={seat}
          companyId={company.id}
          fastfield={fastfieldOn}
          busy={busy}
          notices={notices}
          onClose={() => setSettingsOpen(false)}
          onSync={() => void syncNow()}
          onFastField={setFastfieldOn}
          onAddUser={() => {
            setSettingsOpen(false);
            setPeopleOpen(true);
          }}
          onReports={() => setReportsOpen(true)}
          onNotices={setNotices}
        />
      ) : null}

      {rentalOpen ? <RentalScreen seat={seat} companyId={company.id} onClose={() => setRentalOpen(false)} /> : null}

      {reportsOpen ? <ReportsScreen companyId={company.id} companyName={company.name} onClose={() => setReportsOpen(false)} /> : null}

      {peopleOpen ? <PeopleScreen seat={seat} companyId={company.id} onClose={() => setPeopleOpen(false)} /> : null}

      {zoom ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-steel/90 p-4"
          onClick={() => setZoom(null)}
          role="presentation"
        >
          <YardImage file={zoom.file} alt={zoom.label} className="max-h-[85vh] max-w-full border border-line bg-paper object-contain" />
        </div>
      ) : null}

      {dragging ? (
        <div className="fixed inset-0 z-40 grid place-items-center bg-steel/90 px-6 text-center text-cream">
          <div>
            <Upload className="mx-auto size-10 text-orange" />
            <p className="mt-3 font-display text-4xl tracking-wide">Drop it on the desk</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-11 px-3 text-sm font-semibold ${active ? "bg-steel text-cream" : "bg-chip text-ink"}`}
    >
      {children}
    </button>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs tracking-wide text-muted uppercase">{label}</dt>
      <dd className="font-medium">{value || "—"}</dd>
    </div>
  );
}

function rentalFacts(unit: RentalUnit): [string, string][] {
  const lines: [string, string][] = [
    ["Status", unit.status === "rented" ? "Rented" : "Available"],
    ["Location", unit.location],
    ["Model", unit.model],
    ["Serial", unit.serial],
    ["Stock", unit.stockNo],
    ["Hours", unit.hours],
    ["Attachment", unit.attachment],
    ["Customer", unit.customer],
    ["Specs", unit.specs],
  ];
  return lines.filter(([, value]) => value.trim());
}

async function buildRentalPdf(units: RentalUnit[], title: string, brand: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page = doc.addPage([PAPER_W, PAPER_H]);
  let y = PAPER_H - PAPER_MARGIN;
  const room = (need: number) => {
    if (y - need < 46) {
      page = doc.addPage([PAPER_W, PAPER_H]);
      y = PAPER_H - PAPER_MARGIN;
    }
  };
  page.drawText(pdfText(brand.toUpperCase()), { x: PAPER_MARGIN, y, size: 9, font: bold, color: PAPER_ORANGE });
  y -= 20;
  page.drawText("Rental fleet", { x: PAPER_MARGIN, y, size: 18, font: bold, color: PAPER_INK });
  y -= 8;
  page.drawLine({ start: { x: PAPER_MARGIN, y }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y }, thickness: 1.4, color: PAPER_INK });
  y -= 16;
  page.drawText(pdfText(title), { x: PAPER_MARGIN, y, size: 11, font, color: PAPER_MUTED });
  y -= 16;
  page.drawText(`${units.length} ${units.length === 1 ? "machine" : "machines"}`, { x: PAPER_MARGIN, y, size: 11, font, color: PAPER_INK });
  y -= 18;
  units.forEach((unit, index) => {
    const facts = rentalFacts(unit);
    const block = 28 + facts.length * 22;
    if ((block < 640 && y - block < 46) || y < 120) {
      page = doc.addPage([PAPER_W, PAPER_H]);
      y = PAPER_H - PAPER_MARGIN;
    }
    y -= 10;
    page.drawRectangle({ x: PAPER_MARGIN, y: y - 24, width: PAPER_WIDTH, height: 24, color: BAND });
    page.drawText(pdfText(`${index + 1}   ${unit.model || "Machine"} ${unit.serial}`), { x: PAPER_MARGIN + 8, y: y - 16, size: 11, font: bold, color: PAPER_INK });
    const aside = unit.status === "rented" ? "Rented" : "Available";
    page.drawText(aside, { x: PAPER_W - PAPER_MARGIN - bold.widthOfTextAtSize(aside, 9) - 8, y: y - 15, size: 9, font: bold, color: PAPER_ORANGE });
    y -= 24;
    for (const [label, value] of facts) {
      const valueLines = wrapPdf(value, font, 10, PAPER_WIDTH - 210);
      const height = valueLines.length * 13 + 10;
      room(height);
      const bottom = y - height;
      page.drawLine({ start: { x: PAPER_MARGIN, y: bottom }, end: { x: PAPER_MARGIN + PAPER_WIDTH, y: bottom }, thickness: 0.4, color: RULE });
      page.drawText(label, { x: PAPER_MARGIN + 8, y: y - 14, size: 9, font: bold, color: PAPER_MUTED });
      valueLines.forEach((line, lineIndex) => {
        page.drawText(line, { x: PAPER_MARGIN + 150, y: y - 14 - lineIndex * 13, size: 10, font, color: PAPER_INK });
      });
      y = bottom;
    }
  });
  stampPages(doc, font);
  return doc.save();
}

function RentalScreen({ seat, companyId, onClose }: { seat: YardSeat; companyId: string; onClose: () => void }) {
  const [units, setUnits] = useState<RentalUnit[]>([]);
  const [counts, setCounts] = useState({ rented: 0, available: 0 });
  const [status, setStatus] = useState<"" | RentalStatus>("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<RentalUnit | null>(null);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<RentalUnit | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function refresh(nextStatus = status, nextQuery = query) {
    const result = await listRentals({ data: { status: nextStatus, query: nextQuery, companyId } });
    setUnits(result.units);
    setCounts({ rented: result.rented, available: result.available });
    return result.units;
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      void refresh().catch((error: unknown) => setNote(problem(error)));
    }, query ? 180 : 0);
    return () => window.clearTimeout(handle);
  }, [status, query]);

  function blank(): RentalUnit {
    return { id: "", model: "", serial: "", stockNo: "", status: "available", location: "", customer: "", hours: "", attachment: "", specs: "", updatedAt: "" };
  }

  async function save(unit: RentalUnit) {
    setBusy(true);
    setNote("");
    try {
      const saved = await saveRental({ data: { ...unit, companyId } });
      const next = await refresh();
      const fresh = next.find((item) => item.id === saved.id) ?? null;
      setOpen(fresh);
      setAdding(false);
      setDraft(null);
      setNote("Saved.");
    } catch (error) {
      setNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  async function takeSheet(file: File) {
    setBusy(true);
    setNote("");
    try {
      const result = await importRentalSheet({ data: { filename: file.name, fileBase64: await fileToBase64(file), companyId } });
      await refresh();
      setNote(`Imported ${result.added} new and updated ${result.updated}.`);
    } catch (error) {
      setNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  const editing = draft ?? open;

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-paper">
      <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2">
        <button
          type="button"
          onClick={() => {
            if (editing) {
              setOpen(null);
              setDraft(null);
              setAdding(false);
              return;
            }
            onClose();
          }}
          className="inline-flex h-11 items-center gap-2 px-2 font-semibold"
        >
          <ArrowLeft className="size-5" />
          {editing ? "Rentals" : "Desk"}
        </button>
        <p className="font-display text-sm tracking-widest text-orange">RENTALS</p>
        {editing ? null : (
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={() => fileRef.current?.click()} className="h-11 px-3 font-semibold">
              Import Excel
            </button>
            <button
              type="button"
              onClick={() => {
                setAdding(true);
                setDraft(blank());
                setOpen(null);
              }}
              className="h-11 bg-orange px-4 font-semibold text-cream"
            >
              Add
            </button>
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void takeSheet(file);
            event.target.value = "";
          }}
        />
      </div>
      {editing ? (
        <form
          className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-3 overflow-y-auto px-4 py-5"
          onSubmit={(event) => {
            event.preventDefault();
            void save(editing);
          }}
        >
          <h2 className="font-display text-4xl leading-none tracking-wide">{editing.model || "New machine"}</h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => setDraft({ ...editing, status: "available" })} className={`h-11 flex-1 font-semibold ${editing.status === "available" ? "bg-steel text-cream" : "border border-line"}`}>
              Available
            </button>
            <button type="button" onClick={() => setDraft({ ...editing, status: "rented" })} className={`h-11 flex-1 font-semibold ${editing.status === "rented" ? "bg-orange text-cream" : "border border-line"}`}>
              Rented
            </button>
          </div>
          {(
            [
              ["model", "Model"],
              ["serial", "Serial"],
              ["stockNo", "Stock"],
              ["location", "Location"],
              ["customer", "Customer"],
              ["hours", "Hours"],
              ["attachment", "Attachment"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="text-sm font-semibold">
              {label}
              <input
                value={editing[key]}
                onChange={(event) => setDraft({ ...editing, [key]: event.target.value })}
                className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal"
              />
            </label>
          ))}
          <label className="text-sm font-semibold">
            Specs
            <textarea
              value={editing.specs}
              onChange={(event) => setDraft({ ...editing, specs: event.target.value })}
              rows={5}
              className="mt-1 w-full rounded-md border border-line bg-card px-3 py-2 font-normal"
            />
          </label>
          {note ? <p className="text-sm">{note}</p> : null}
          <button type="submit" disabled={busy} className="h-12 bg-orange font-semibold text-cream disabled:opacity-60">
            {busy ? "Saving…" : "Save"}
          </button>
          {open && seat.role !== "user" ? (
            <button
              type="button"
              className="h-11 font-semibold text-muted"
              onClick={() => {
                void removeRental({ data: { id: open.id, companyId } })
                  .then(() => refresh())
                  .then(() => {
                    setOpen(null);
                    setDraft(null);
                  })
                  .catch((error: unknown) => setNote(problem(error)));
              }}
            >
              Remove from rentals
            </button>
          ) : null}
        </form>
      ) : (
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
          <p className="text-sm text-muted">{counts.rented} rented · {counts.available} available</p>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Model, serial, customer, location"
            className="h-11 rounded-md border border-line bg-card px-3"
          />
          <div className="flex flex-wrap gap-2">
            <Chip active={status === ""} onClick={() => setStatus("")}>All</Chip>
            <Chip active={status === "rented"} onClick={() => setStatus("rented")}>Rented</Chip>
            <Chip active={status === "available"} onClick={() => setStatus("available")}>Available</Chip>
          </div>
          <p className="text-xs text-muted">Excel columns: Model, Serial, Stock, Status, Location, Customer, Hours, Attachment, Specs. Status is Rented or Available. A matching serial updates that machine.</p>
          {note ? <p className="text-sm">{note}</p> : null}
          {units.length === 0 ? <p className="font-display text-2xl tracking-wide">No rental equipment yet.</p> : null}
          <ul className="flex flex-col gap-2">
            {units.map((unit) => (
              <li key={unit.id}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(unit);
                    setDraft(unit);
                  }}
                  className="flex w-full items-start justify-between gap-3 border border-line bg-card px-3 py-3 text-left"
                >
                  <div>
                    <p className="font-display text-2xl leading-none tracking-wide">
                      {unit.model || "Machine"} <span className="text-orange">{unit.serial || unit.stockNo}</span>
                    </p>
                    <p className="mt-1 text-sm text-muted">{unit.location || "Location not set"}{unit.customer ? ` · ${unit.customer}` : ""}</p>
                  </div>
                  <span className={`shrink-0 px-2 py-1 text-xs font-semibold tracking-wide ${unit.status === "rented" ? "bg-orange text-cream" : "bg-steel text-cream"}`}>
                    {unit.status === "rented" ? "Rented" : "Available"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ReportsScreen({ companyId, companyName, onClose }: { companyId: string; companyName: string; onClose: () => void }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [model, setModel] = useState("");
  const [yard, setYard] = useState("");
  const [direction, setDirection] = useState<Direction | "">("");
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"moves" | "rentals">("moves");
  const [rentalStatus, setRentalStatus] = useState<"" | RentalStatus>("");
  const [rentals, setRentals] = useState<RentalUnit[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [yards, setYards] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [rows, setRows] = useState<Movement[]>([]);
  const [total, setTotal] = useState(0);
  const [ran, setRan] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    reportMovements({ data: { companyId } })
      .then((result) => {
        setYards(result.yards);
        setModels(result.models);
      })
      .catch(() => {});
  }, []);

  const machines = useMemo(() => {
    const keys = new Set(rows.map((row) => (machineSn(row) || row.model || row.id).toLowerCase()));
    return keys.size;
  }, [rows]);

  async function run() {
    setBusy(true);
    setNote("");
    try {
      if (kind === "rentals") {
        const result = await listRentals({ data: { status: rentalStatus, query, location: yard, companyId } });
        const matched = result.units.filter((unit) => !model || unit.model.toLowerCase().includes(model.toLowerCase()));
        setRentals(matched);
        setLocations(result.locations);
        setRows([]);
        setTotal(matched.length);
        setRan(true);
        return;
      }
      const result = await reportMovements({ data: { from, to, model, yard, direction, query, companyId } });
      setRows(result.rows);
      setTotal(result.total);
      setYards(result.yards);
      setModels(result.models);
      setRan(true);
      if (result.total > result.rows.length) {
        setNote(`Showing the newest ${result.rows.length} of ${result.total}. Narrow the dates to see the rest.`);
      }
    } catch (error) {
      setNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  async function savePdf() {
    if (kind === "rentals" ? rentals.length === 0 : rows.length === 0) return;
    setBusy(true);
    try {
      if (kind === "rentals") {
        const bits = [
          rentalStatus === "rented" ? "Rented" : rentalStatus === "available" ? "Available" : "Rented and available",
          yard || "All locations",
          model || "All models",
        ];
        const matched = rentals.filter((unit) => !model || unit.model.toLowerCase().includes(model.toLowerCase()));
        const bytes = await buildRentalPdf(matched, bits.join(" | "), companyName);
        const blob = new Blob([Uint8Array.from(bytes)], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "rental-report.pdf";
        link.click();
        URL.revokeObjectURL(url);
        return;
      }
      const bits = [
        from || to ? `${from || "start"} to ${to || "today"}` : "All dates",
        yard || "All yards",
        model || "All models",
        direction ? directionLabel(direction) : "Every move",
      ];
      const bytes = await buildReportPdf(rows, bits.join(" | "), companyName);
      const blob = new Blob([Uint8Array.from(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "yard-report.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="report-screen fixed inset-0 z-50 flex flex-col bg-paper">
      <div className="no-print flex items-center gap-2 border-b border-line bg-card px-3 py-2">
        <button type="button" onClick={onClose} className="inline-flex h-11 items-center gap-2 px-2 font-semibold">
          <ArrowLeft className="size-5" />
          Settings
        </button>
        <p className="font-display text-sm tracking-widest text-orange">REPORTS</p>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => window.print()} className="inline-flex h-11 items-center gap-2 px-3 font-semibold">
            <Printer className="size-4" />
            Print
          </button>
          <button type="button" disabled={busy || (kind === "rentals" ? rentals.length === 0 : rows.length === 0)} onClick={() => void savePdf()} className="inline-flex h-11 items-center gap-2 bg-orange px-4 font-semibold text-cream disabled:opacity-60">
            Save PDF
          </button>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 overflow-y-auto px-4 py-5">
        <div className="no-print flex flex-col gap-3">
          <h2 className="font-display text-4xl tracking-wide">{kind === "rentals" ? "Rental report" : "Equipment report"}</h2>
          <div className="flex flex-wrap gap-2">
            <Chip active={kind === "moves"} onClick={() => { setKind("moves"); setRan(false); }}>Movements</Chip>
            <Chip active={kind === "rentals"} onClick={() => { setKind("rentals"); setRan(false); }}>Rental fleet</Chip>
          </div>
          <p className="text-sm text-muted">
            {kind === "rentals"
              ? "The rental list: rented or available, where it is, and the specs on the machine."
              : "Every machine that matches. Each card is the full slip: serial, hours, where it went, who moved it, and the FastField lines."}
          </p>
          {kind === "moves" ? (
          <>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-semibold">
              From
              <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal" />
            </label>
            <label className="text-sm font-semibold">
              To
              <input type="date" value={to} onChange={(event) => setTo(event.target.value)} className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal" />
            </label>
            <label className="text-sm font-semibold">
              Model
              <input list="report-models" value={model} onChange={(event) => setModel(event.target.value)} placeholder="Any model" className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal" />
              <datalist id="report-models">
                {models.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>
            <label className="text-sm font-semibold">
              Location
              <select value={yard} onChange={(event) => setYard(event.target.value)} className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal">
                <option value="">All yards</option>
                {yards.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="text-sm font-semibold">
            Stock or serial
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Optional" className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal" />
          </label>
          <div className="flex flex-wrap gap-2">
            <Chip active={direction === ""} onClick={() => setDirection("")}>Every move</Chip>
            <Chip active={direction === "in"} onClick={() => setDirection("in")}>Came in</Chip>
            <Chip active={direction === "out"} onClick={() => setDirection("out")}>Left</Chip>
            <Chip active={direction === "transfer"} onClick={() => setDirection("transfer")}>Transfer</Chip>
          </div>
          </>
          ) : (
          <>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-semibold">
              Model
              <input value={model} onChange={(event) => setModel(event.target.value)} placeholder="Any model" className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal" />
            </label>
            <label className="text-sm font-semibold">
              Location
              <select value={yard} onChange={(event) => setYard(event.target.value)} className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal">
                <option value="">All locations</option>
                {locations.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="text-sm font-semibold">
            Serial, stock, or customer
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Optional" className="mt-1 h-11 w-full rounded-md border border-line bg-card px-3 font-normal" />
          </label>
          <div className="flex flex-wrap gap-2">
            <Chip active={rentalStatus === ""} onClick={() => setRentalStatus("")}>Rented and available</Chip>
            <Chip active={rentalStatus === "rented"} onClick={() => setRentalStatus("rented")}>Rented</Chip>
            <Chip active={rentalStatus === "available"} onClick={() => setRentalStatus("available")}>Available</Chip>
          </div>
          </>
          )}
          <button type="button" disabled={busy} onClick={() => void run()} className="h-12 bg-steel font-semibold text-cream disabled:opacity-60">
            {busy ? "Running…" : "Run report"}
          </button>
          {note ? <p className="text-sm">{note}</p> : null}
        </div>
        {ran ? (
          <p className="text-sm text-muted">
            {kind === "rentals"
              ? `${rentals.length} ${rentals.length === 1 ? "machine" : "machines"}`
              : `${total} ${total === 1 ? "movement" : "movements"} · ${machines} ${machines === 1 ? "machine" : "machines"}`}
          </p>
        ) : null}
        {kind === "rentals"
          ? rentals.map((unit) => (
            <article key={unit.id} className="border border-line bg-card px-4 py-4">
              <p className="font-display text-3xl leading-none tracking-wide">
                {unit.model || "Machine"} <span className="text-orange">{unit.serial || unit.stockNo}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{unit.status === "rented" ? "Rented" : "Available"} · {unit.location || "Location not set"}</p>
              <dl className="mt-3 flex flex-col gap-1 text-sm">
                {rentalFacts(unit).map(([label, value]) => (
                  <div key={`${unit.id}-${label}`} className="grid grid-cols-[9rem_1fr] gap-2">
                    <dt className="text-muted">{label}</dt>
                    <dd className="whitespace-pre-wrap">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))
          : rows.map((row) => (
          <article key={row.id} className="border border-line bg-card px-4 py-4">
            <p className="font-display text-3xl leading-none tracking-wide">
              {row.model || row.attachment || "Attachment"} <span className="text-orange">{row.stockNo || machineSn(row)}</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              {row.yard || "Yard missing"} · {whenLabel(row.filedAt)} · {directionLabel(row.direction)}
            </p>
            <dl className="mt-3 flex flex-col gap-1 text-sm">
              {slipFacts(row).map(([label, value]) => (
                <div key={`${row.id}-${label}-${value}`} className="grid grid-cols-[9rem_1fr] gap-2">
                  <dt className="text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {row.photos.length > 0 ? (
              <p className="mt-2 text-xs text-muted">{row.photos.length} photo{row.photos.length === 1 ? "" : "s"} on the slip</p>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

function SettingsScreen({
  seat,
  companyId,
  fastfield,
  busy,
  notices,
  onClose,
  onSync,
  onFastField,
  onAddUser,
  onReports,
  onNotices,
}: {
  seat: YardSeat;
  companyId: string;
  fastfield: boolean;
  busy: boolean;
  notices: boolean;
  onClose: () => void;
  onSync: () => void;
  onFastField: (on: boolean) => void;
  onAddUser: () => void;
  onReports: () => void;
  onNotices: (on: boolean) => void;
}) {
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [domain, setDomain] = useState("");
  const [usesFastField, setUsesFastField] = useState(fastfield);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (seat.role !== "dev") return;
    void deskSettings({ data: { companyId } })
      .then((row) => {
        setEmail(row.email);
        setDomain(row.domain);
        setUsesFastField(row.fastfield);
      })
      .catch((error: unknown) => setNote(error instanceof Error ? error.message : "Couldn't load this desk."));
  }, [companyId, seat.role]);

  async function saveDesk() {
    setSaving(true);
    setNote("");
    try {
      const saved = await saveDeskSettings({
        data: { companyId, fastfield: usesFastField, email, password, domain },
      });
      setPassword("");
      setUsesFastField(saved.fastfield);
      onFastField(saved.fastfield);
      setNote("This desk is saved.");
    } catch (error) {
      setNote(error instanceof Error ? error.message : "Couldn't save this desk.");
    } finally {
      setSaving(false);
    }
  }

  async function allowNotices() {
    if (typeof Notification === "undefined") {
      setNote("This browser doesn't do notifications.");
      return;
    }
    const permission = await Notification.requestPermission();
    const on = permission === "granted";
    try {
      localStorage.setItem("yard-notify", on ? "on" : "off");
    } catch {
      /* ignore */
    }
    onNotices(on);
    setNote(on ? "Notifications are on. New slips will ping you." : "Notifications stayed off.");
  }

  function stopNotices() {
    try {
      localStorage.setItem("yard-notify", "off");
    } catch {
      /* ignore */
    }
    onNotices(false);
    setNote("Notifications are off.");
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-paper">
      <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2">
        <button type="button" onClick={onClose} className="inline-flex h-11 items-center gap-2 px-2 font-semibold">
          <ArrowLeft className="size-5" />
          Desk
        </button>
        <p className="font-display text-sm tracking-widest text-orange">SETTINGS</p>
      </div>
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-3 overflow-y-auto px-4 py-5">
        <h2 className="font-display text-4xl tracking-wide">Settings</h2>
        <p className="text-sm text-muted">You are signed in as the {roleLabel(seat.role).toLowerCase()}.</p>
        {seat.role === "dev" ? (
          <form
            className="flex flex-col gap-2 border border-line bg-card p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void saveDesk();
            }}
          >
            <p className="font-display text-2xl tracking-wide">This desk</p>
            <p className="text-sm text-muted">FastField and the door domain stay with this company. The other desks do not use Bonneville's portal.</p>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={usesFastField} onChange={(event) => setUsesFastField(event.target.checked)} />
              Pull slips from FastField
            </label>
            <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="FastField email" className="h-11 rounded-md border border-line bg-paper px-3" autoComplete="off" />
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="FastField password, blank keeps the saved one" className="h-11 rounded-md border border-line bg-paper px-3" autoComplete="new-password" />
            <input value={domain} onChange={(event) => setDomain(event.target.value)} placeholder="Door domain, like theyardbec.com" className="h-11 rounded-md border border-line bg-paper px-3" autoComplete="off" />
            <button type="submit" disabled={saving} className="h-11 bg-steel font-semibold text-cream disabled:opacity-60">Save this desk</button>
          </form>
        ) : null}
        {usesFastField ? (
          <button type="button" disabled={busy} onClick={onSync} className="h-14 bg-steel px-4 text-left font-semibold text-cream disabled:opacity-60">
            <span className="block font-display text-2xl tracking-wide">Sync</span>
            <span className="block text-sm font-normal text-cream/80">Pull FastField now, instead of waiting.</span>
          </button>
        ) : null}
        <button type="button" onClick={onReports} className="h-14 border border-line bg-card px-4 text-left font-semibold">
          <span className="block font-display text-2xl tracking-wide">Reports</span>
          <span className="block text-sm font-normal text-muted">Every machine, by date, model, yard, and whether it came in, left, or transferred.</span>
        </button>
        {seat.role !== "user" ? (
          <button type="button" onClick={onAddUser} className="h-14 bg-orange px-4 text-left font-semibold text-cream">
            <span className="block font-display text-2xl tracking-wide">Add user</span>
            <span className="block text-sm font-normal text-cream/80">Create manager logins or user logins. You can add more than one of each.</span>
          </button>
        ) : null}
        <button type="button" onClick={() => void (notices ? stopNotices() : allowNotices())} className="h-14 border border-line bg-card px-4 text-left font-semibold">
          <span className="block font-display text-2xl tracking-wide">Notifications</span>
          <span className="block text-sm font-normal text-muted">{notices ? "On. Tap to turn them off." : "Off. Tap to allow them."}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            void signOut("/").catch(() => setNote("Sign out didn't finish. Try again."));
          }}
          className="h-14 border border-line bg-card px-4 text-left font-semibold"
        >
          <span className="block font-display text-2xl tracking-wide text-orange">Sign out</span>
        </button>
        {note ? <p className="text-sm">{note}</p> : null}
      </div>
    </div>
  );
}

function PersonTools({
  person,
  onDone,
  onNote,
}: {
  person: YardSeat;
  onDone: () => void;
  onNote: (note: string) => void;
}) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function savePassword() {
    setBusy(true);
    try {
      await setPersonPassword({ data: { userId: person.userId, password } });
      setPassword("");
      onNote(`Password reset for ${person.email}. The login is unlocked.`);
      onDone();
    } catch (error) {
      onNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  async function toggleLock() {
    setBusy(true);
    try {
      await setPersonLock({ data: { userId: person.userId, locked: !person.locked } });
      onNote(person.locked ? `${person.email} is unlocked.` : `${person.email} is locked.`);
      onDone();
    } catch (error) {
      onNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="New password"
          autoComplete="off"
          className="h-10 w-40 rounded-md border border-line bg-paper px-2 text-sm"
        />
        <button type="button" disabled={busy || password.length < 8} onClick={() => void savePassword()} className="h-10 px-3 text-sm font-semibold text-cream bg-steel disabled:opacity-50">
          Set password
        </button>
      </div>
      <button type="button" disabled={busy} onClick={() => void toggleLock()} className="text-left text-sm font-semibold text-orange disabled:opacity-50">
        {person.locked ? "Unlock" : "Lock"}
      </button>
    </div>
  );
}

function roleLabel(role: YardSeat["role"]): string {
  if (role === "dev") return "Dev login";
  if (role === "company") return "Manager login";
  return "User login";
}

function PeopleScreen({ seat, companyId, onClose }: { seat: YardSeat; companyId: string; onClose: () => void }) {
  const [people, setPeople] = useState<YardSeat[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "company">("user");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const result = await listPeople({ data: { companyId } });
    setPeople(result.people);
  }

  useEffect(() => {
    void refresh().catch((error: unknown) => setNote(problem(error)));
  }, []);

  const dev = people.find((person) => person.role === "dev") ?? (seat.role === "dev" ? seat : null);

  async function create(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setNote("");
    try {
      const nextRole = seat.role === "dev" ? role : "user";
      await addPerson({ data: { name, email, password, role: nextRole, companyId } });
      setName("");
      setEmail("");
      setPassword("");
      setRole("user");
      setNote(nextRole === "company" ? "Manager login is ready." : "User login is ready.");
      await refresh();
    } catch (error) {
      setNote(problem(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-paper">
      <div className="flex items-center gap-2 border-b border-line bg-card px-3 py-2">
        <button type="button" onClick={onClose} className="inline-flex h-11 items-center gap-2 px-2 font-semibold">
          <ArrowLeft className="size-5" />
          Desk
        </button>
        <p className="font-display text-sm tracking-widest text-orange">ADD USER</p>
      </div>
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 overflow-y-auto px-4 py-5">
        <section className="border border-line bg-card p-4">
          <p className="font-display text-sm tracking-widest text-orange">DEV LOGIN</p>
          <h2 className="font-display text-4xl leading-none tracking-wide">Dev login</h2>
          {dev ? (
            <p className="mt-2 text-sm">
              {dev.email.endsWith("@viewer.grok.invalid") ? "This is your dev login." : `${dev.name || dev.email}${dev.email ? ` · ${dev.email}` : ""}`}
              {" "}It controls everything.
            </p>
          ) : (
            <p className="mt-2 text-sm">No dev login yet.</p>
          )}
        </section>

        <form onSubmit={(event) => void create(event)} className="flex flex-col gap-3 border border-line bg-card p-4">
          <p className="font-display text-sm tracking-widest text-orange">ADD USER</p>
          <h2 className="font-display text-4xl leading-none tracking-wide">Add user</h2>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" className="h-11 rounded-md border border-line bg-paper px-3" />
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="h-11 rounded-md border border-line bg-paper px-3" />
          <input type="text" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password, 8 characters or more" className="h-11 rounded-md border border-line bg-paper px-3" autoComplete="off" />
          {seat.role === "dev" ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button type="button" onClick={() => setRole("company")} className={`h-14 px-3 text-left font-semibold ${role === "company" ? "bg-steel text-cream" : "border border-line bg-paper"}`}>
                <span className="block">Manager login</span>
                <span className={`block text-xs font-normal ${role === "company" ? "text-cream/80" : "text-muted"}`}>Adds and removes user logins. You can have more than one manager.</span>
              </button>
              <button type="button" onClick={() => setRole("user")} className={`h-14 px-3 text-left font-semibold ${role === "user" ? "bg-steel text-cream" : "border border-line bg-paper"}`}>
                <span className="block">User login</span>
                <span className={`block text-xs font-normal ${role === "user" ? "text-cream/80" : "text-muted"}`}>Uses the yard only.</span>
              </button>
            </div>
          ) : (
            <p className="text-sm text-muted">This adds a user login. They can use the yard and nothing else.</p>
          )}
          {note ? <p className="text-sm">{note}</p> : null}
          <button type="submit" disabled={busy} className="h-12 bg-orange font-semibold text-cream disabled:opacity-60">
            Add user
          </button>
        </form>

        <ul className="flex flex-col gap-2">
          {people.filter((person) => person.role !== "dev").map((person) => (
            <li key={person.userId} className="flex flex-col gap-3 border border-line bg-card px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{person.name || person.email}</p>
                <p className="text-sm text-muted">
                  {person.email} · {roleLabel(person.role)}
                  {person.locked ? " · Locked" : ""}
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-2 sm:items-end">
                {seat.role === "dev" ? (
                  <PersonTools
                    person={person}
                    onDone={() => void refresh()}
                    onNote={setNote}
                  />
                ) : null}
                {person.role !== "dev" && (seat.role === "dev" || person.role === "user") ? (
                  <button
                    type="button"
                    className="text-sm font-semibold text-orange"
                    onClick={() => {
                      void removePerson({ data: { userId: person.userId } })
                        .then(() => refresh())
                        .catch((error: unknown) => setNote(problem(error)));
                    }}
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

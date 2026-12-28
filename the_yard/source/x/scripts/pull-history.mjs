import { appendFileSync } from "node:fs";

const PORTAL = "https://portal.fastfieldforms.com";
const EMAIL = "";
const PASSWORD = "";
const OUT = new URL("../src/data/fastfield-history.jsonl", import.meta.url);
const GAP_MS = 900;
const MAX_SLIPS = 240;

const jar = new Map();
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function cookies(res) {
  const listed = typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
  for (const line of listed) {
    const pair = line.split(";")[0] ?? "";
    const cut = pair.indexOf("=");
    if (cut > 0) jar.set(pair.slice(0, cut).trim(), pair.slice(cut + 1).trim());
  }
}

async function req(path, init = {}) {
  const headers = {
    accept: "application/json, text/html, */*",
    origin: PORTAL,
    referer: `${PORTAL}/portal`,
    "user-agent": "BonnevilleYardDesk/1.0",
  };
  const cookie = [...jar.entries()].map(([key, value]) => `${key}=${value}`).join("; ");
  if (cookie) headers.cookie = cookie;
  if (init.token) headers.__RequestVerificationToken = init.token;
  let body;
  if (init.body !== undefined) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(init.body);
  }
  const res = await fetch(`${PORTAL}${path}`, { method: init.method ?? "GET", headers, body });
  cookies(res);
  return { status: res.status, text: await res.text() };
}

async function login() {
  const page = await req("/portal/login");
  const token = (page.text.match(/name="__RequestVerificationToken" type="hidden" value="([^"]+)"/) || [])[1];
  const signed = await req("/portal/logincommand", {
    method: "POST",
    token,
    body: {
      email: EMAIL,
      pwd: PASSWORD,
      mode: "login",
      tfaMode: null,
      tfaValidationCode: null,
      returnUrl: null,
      returnHash: null,
      orgId: null,
      realmName: null,
    },
  });
  if (!/"route"\s*:\s*"\/portal"/.test(signed.text)) throw new Error("login failed");
  const home = await req("/portal");
  const sessionToken = (home.text.match(/name="__RequestVerificationToken" type="hidden" value="([^"]+)"/) || [])[1];
  if (!sessionToken) throw new Error("no token");
  return sessionToken;
}

async function command(token, body) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const result = await req("/portal/command", { method: "POST", token, body });
    if (result.status < 400) return JSON.parse(result.text);
    if (result.status < 500) throw new Error(`refused ${result.status}`);
    await sleep(4000 * (attempt + 1));
  }
  throw new Error("busy");
}

function textValue(value) {
  if (typeof value === "string" || typeof value === "number") {
    const cleaned = String(value).replace(/\s+/g, " ").trim();
    if (!cleaned || /^(n\s*\/?\s*a|none|ns|—|-|\.)$/i.test(cleaned)) return "";
    return cleaned;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return "";
  if (typeof value.formatted_address === "string") return value.formatted_address.replace(/\n/g, ", ").trim();
  if (Array.isArray(value.selectedNames)) return value.selectedNames.map(String).join(", ").trim();
  return "";
}

function fieldsOf(detail) {
  const form = detail?.form;
  const pages = Array.isArray(form?.page) ? form.page : [];
  const found = [];
  for (const page of pages) {
    const sections = Array.isArray(page?.section) ? page.section : [];
    for (const section of sections) {
      const fields = Array.isArray(section?.field) ? section.field : [];
      for (const field of fields) {
        if (!field || typeof field.fieldKey !== "string") continue;
        found.push({
          key: field.fieldKey,
          label: typeof field.fieldName === "string" ? field.fieldName.trim() : field.fieldKey,
          type: typeof field.fieldType === "string" ? field.fieldType : "",
        });
      }
    }
  }
  return found;
}

function photoFile(raw) {
  const name = String(raw).split("/").pop()?.trim() ?? "";
  const match = name.match(/^([0-9]+_[0-9a-f-]{36}_[0-9a-f-]{36})(?:\.jpe?g)?$/i);
  return match?.[1] ? `${match[1]}.jpg` : "";
}

function slipOf(detail) {
  const submission = detail?.submission;
  if (!submission || typeof submission.submissionId !== "string") return null;
  if (!/machine movement/i.test(submission.formName ?? "")) return null;
  const meta = submission.formMetaData ?? {};
  const pairs = [];
  const photos = [];
  for (const field of fieldsOf(detail)) {
    const raw = submission[field.key] ?? meta[field.key];
    if (/photo|signature/i.test(field.type)) {
      const list = typeof raw === "string" ? [raw] : Array.isArray(raw) ? raw : [];
      for (const item of list) {
        const file = photoFile(typeof item === "string" ? item : item?.photo ?? "");
        if (file && !photos.some((photo) => photo.file === file)) {
          photos.push({ label: field.label.replace(/\s*picture\s*/gi, " ").trim() || "Photo", file });
        }
      }
      continue;
    }
    const value = textValue(meta[field.key]) || textValue(submission[field.key]);
    if (value) pairs.push({ label: field.label, value });
  }
  const pick = (test) => pairs.find((pair) => test.test(pair.label))?.value ?? "";
  const display = typeof submission.displayReferenceValue === "string" ? submission.displayReferenceValue : "";
  const updated = typeof submission.updatedAt === "string" ? new Date(submission.updatedAt) : null;
  return {
    fingerprint: `ff:${submission.submissionId}`,
    filedAt: updated && !Number.isNaN(updated.getTime()) ? updated.toISOString() : new Date().toISOString(),
    yard: pick(/yard/i),
    model: pick(/machine model|^model$/i).toUpperCase(),
    stockNo: pick(/stock/i),
    serial: pick(/machine\s*sn/i),
    attachment: pick(/attachment model|^attachment$/i),
    direction: /leaving|going|check-?out|outbound/i.test(pick(/coming or going|direction|in\/out/i))
      ? "out"
      : /coming|into|arriv|check-?in|inbound/i.test(pick(/coming or going|direction|in\/out/i))
        ? "in"
        : /transfer/i.test(pick(/department/i))
          ? "transfer"
          : "",
    customer: pick(/customer name/i),
    submittedBy: [pick(/printed name|bec rep/i), typeof submission.userName === "string" ? submission.userName.trim() : ""]
      .filter(Boolean)
      .join(" · "),
    hours: pick(/hours/i),
    notes: pairs.slice(0, 12).map((pair) => `${pair.label}: ${pair.value}`).join(" · ").slice(0, 2000),
    filename: display ? (display.toLowerCase().endsWith(".pdf") ? display : `${display}.pdf`) : "",
    photos: photos.slice(0, 12),
  };
}

const token = await login();
const dash = await command(token, { commandName: "Dashboard.GetDashboards" });
const dashboard = dash.dashboards?.[0];
const card = (dashboard?.cards ?? []).find((item) => item.type === "RecentSubmissions");
if (!dashboard || !card) throw new Error("no dashboard");
const end = new Date().toISOString().replace("Z", "+00:00");
let saved = 0;
for (let page = 0; page < 12 && saved < MAX_SLIPS; page += 1) {
  let data;
  try {
    data = await command(token, {
      commandName: "Dashboard.GetCardData",
      dashboardId: dashboard.dashboardId,
      startDate: "2016-01-01T00:00:00+00:00",
      endDate: end,
      selectedUser: dashboard.selectedUser ?? null,
      selectedUserGroup: dashboard.selectedUserGroup ?? null,
      dashboardFilters: dashboard.filters ?? [],
      card,
      page,
      maxResults: 40,
    });
  } catch (error) {
    console.log("page", page, error.message);
    break;
  }
  const records = data.records ?? [];
  console.log("page", page, "records", records.length);
  for (const record of records) {
    if (saved >= MAX_SLIPS) break;
    if (!/machine movement/i.test(record.formName ?? "")) continue;
    await sleep(GAP_MS);
    try {
      const detail = await command(token, {
        commandName: "Submission.GetSubmissionData",
        submissionId: record.submissionId,
      });
      const slip = slipOf(detail);
      if (!slip) continue;
      appendFileSync(OUT, `${JSON.stringify(slip)}\n`);
      saved += 1;
      if (saved % 10 === 0) console.log("saved", saved, slip.stockNo || slip.model);
    } catch (error) {
      console.log("skip", record.submissionId, error.message);
    }
  }
  if (records.length < 40) break;
}
console.log("done", saved);

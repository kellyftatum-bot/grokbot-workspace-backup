"use client";

import { useMemo, useState } from "react";
import { data } from "@/lib/data";

type Review =
  | { ok: false; errors: string[] }
  | { ok: true; kind: "contracts" | "tools"; added: number; removed: number; changed: number; rows: number };

export function AdminReview() {
  const [raw, setRaw] = useState("");
  const review = useMemo(() => (raw.trim() ? reviewImport(raw) : null), [raw]);

  return (
    <>
      <p className="warn">
        Review only. This page checks a tools CSV or a contracts JSON/CSV and shows a diff. It does not publish. In
        production this route sits behind Cloudflare Access.
      </p>
      <p className="muted">
        Current directory: {data.tools.length} tools, {data.contracts.length} contracts. A source URL is required on
        every contract. Verification (ver) is required.
      </p>
      <label>
        Paste CSV or JSON
        <textarea
          value={raw}
          onChange={(event) => setRaw(event.target.value)}
          aria-label="Import data"
          placeholder="Paste tools CSV or contracts JSON"
        />
      </label>
      {review && !review.ok ? (
        <div className="card">
          <h2>Needs a fix</h2>
          <ul>
            {review.errors.slice(0, 12).map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {review && review.ok ? (
        <div className="card">
          <h2>{review.kind === "contracts" ? "Contracts" : "Tools"} preview</h2>
          <p>
            {review.rows} rows. Added {review.added}. Removed {review.removed}. Changed {review.changed}.
          </p>
          <button className="btn" type="button" disabled>
            Commit disabled — review only
          </button>
        </div>
      ) : null}
      <h2>Link check</h2>
      <div className="tw">
        <table className="sheet">
          <caption className="vh">Tool link check status</caption>
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">Last checked</th>
              <th scope="col">Link status</th>
            </tr>
          </thead>
          <tbody>
            {data.tools.map((tool) => (
              <tr key={tool.slug}>
                <td>{tool.name}</td>
                <td>{tool.lastChecked}</td>
                <td>{tool.urlStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function reviewImport(input: string): Review {
  const text = input.trim();
  if (text.startsWith("[") || text.startsWith("{")) {
    try {
      const parsed = JSON.parse(text);
      return reviewContracts(Array.isArray(parsed) ? parsed : [parsed]);
    } catch {
      return { ok: false, errors: ["JSON could not be parsed."] };
    }
  }
  const rows = parseCsv(text);
  if (!rows.length) return { ok: false, errors: ["No rows found."] };
  const headers = Object.keys(rows[0] ?? {});
  if (headers.includes("public_pricing") || headers.includes("name")) return reviewTools(rows);
  if (headers.includes("county") || headers.includes("ver")) return reviewContracts(rows);
  return { ok: false, errors: ["Headers were not recognized as tools or contracts."] };
}

function reviewContracts(rows: Record<string, unknown>[]): Review {
  const errors: string[] = [];
  const parsed = rows.flatMap((row, index) => {
    const url = String(row.url ?? "");
    const ver = row.ver === true || row.ver === "true" || row.ver === "yes";
    const problems: string[] = [];
    if (!row.county) problems.push("county required");
    if (!row.tool) problems.push("tool required");
    if (!/^https?:\/\//.test(url)) problems.push("source url required");
    if (row.ver === undefined || row.ver === "") problems.push("verification required");
    if (problems.length) {
      errors.push(`Row ${index + 1}: ${problems.join("; ")}`);
      return [];
    }
    return [{ county: String(row.county), tool: String(row.tool), url, ver, amount: String(row.amount ?? "") }];
  });
  if (errors.length) return { ok: false, errors };
  const key = (row: { county: string; tool: string; url: string }) => `${row.county}|${row.tool}|${row.url}`;
  const signature = (row: { amount: string; ver: boolean }) => `${row.amount}|${row.ver}`;
  const current = new Map(data.contracts.map((row) => [key(row), signature(row)]));
  const next = new Map(parsed.map((row) => [key(row), signature(row)]));
  let added = 0;
  let changed = 0;
  let removed = 0;
  for (const [id, value] of next) {
    if (!current.has(id)) added += 1;
    else if (current.get(id) !== value) changed += 1;
  }
  for (const id of current.keys()) if (!next.has(id)) removed += 1;
  return { ok: true, kind: "contracts", added, removed, changed, rows: parsed.length };
}

function reviewTools(rows: Record<string, string>[]): Review {
  const errors: string[] = [];
  const parsed = rows.flatMap((row, index) => {
    const name = row.name || "";
    const slug = row.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const url = row.url || "";
    if (!name || !/^https?:\/\//.test(url)) {
      errors.push(`Row ${index + 1}: name and http(s) url required`);
      return [];
    }
    return [{ slug, pricing: row.public_pricing || row.publicPricing || "" }];
  });
  if (errors.length) return { ok: false, errors };
  const current = new Map(data.tools.map((tool) => [tool.slug, tool.publicPricing]));
  let added = 0;
  let changed = 0;
  for (const row of parsed) {
    if (!current.has(row.slug)) added += 1;
    else if (current.get(row.slug) !== row.pricing) changed += 1;
  }
  const slugs = new Set(parsed.map((row) => row.slug));
  const removed = data.tools.filter((tool) => !slugs.has(tool.slug)).length;
  return { ok: true, kind: "tools", added, removed, changed, rows: parsed.length };
}

function parseCsv(text: string): Record<string, string>[] {
  const lines = splitLines(text).filter((line) => line.trim() && !line.startsWith("#"));
  if (!lines.length) return [];
  const headers = splitRow(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = splitRow(line);
    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header.trim()] = cells[index] ?? "";
    });
    return row;
  });
}

function splitLines(text: string): string[] {
  const lines: string[] = [];
  let current = "";
  let quoted = false;
  for (const char of text) {
    if (char === '"') quoted = !quoted;
    if ((char === "\n" || char === "\r") && !quoted) {
      if (current.trim()) lines.push(current);
      current = "";
    } else current += char;
  }
  if (current.trim()) lines.push(current);
  return lines;
}

function splitRow(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"' && line[i + 1] === '"') {
      current += '"';
      i += 1;
    } else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) {
      cells.push(current);
      current = "";
    } else current += char;
  }
  cells.push(current);
  return cells;
}

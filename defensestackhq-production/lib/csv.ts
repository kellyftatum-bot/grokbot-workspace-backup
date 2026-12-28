import { PUBLIC_RECORD_NOTE, verificationLabel } from "./data";
import type { Contract } from "./types";

const FILE_NOTE =
  "Not legal advice. Prices change. Confirm with the vendor and the source record before relying on them. Nothing in this file is a recommendation.";

export function csvCell(value: string): string {
  return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function contractsToCsv(rows: Contract[]): string {
  const headers = [
    "county",
    "tool",
    "category",
    "amount",
    "term",
    "seats",
    "date",
    "source",
    "source_url",
    "verification_status",
    "annual",
    "note",
    "caveat",
    "not_legal_advice",
  ];
  const advice = `${FILE_NOTE} ${PUBLIC_RECORD_NOTE}`;
  const lines = [`# DefenseStack county contract prices. ${advice}`, headers.join(",")];
  for (const row of rows) {
    lines.push(
      [
        row.county,
        row.tool,
        row.cat,
        row.amount,
        row.term,
        row.seatsText,
        row.date,
        row.src,
        row.url,
        verificationLabel(row.ver),
        row.annual === null ? "" : String(row.annual),
        row.note,
        row.caveat,
        advice,
      ]
        .map(csvCell)
        .join(","),
    );
  }
  return `${lines.join("\n")}\n`;
}

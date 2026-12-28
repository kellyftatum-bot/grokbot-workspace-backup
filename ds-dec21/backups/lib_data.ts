import site from "../data/site.json";
import { SITE_URL } from "./site-url";
import type { Category, Contract, SiteData, Tool } from "./types";

export { SITE_URL };
export const DATA_AS_OF = "Dec 14, 2026";
export const DATA_AS_OF_ISO = "2026-12-14";
export const CONTACT_EMAIL = "defensestack@agentmail.to";
export const PUBLIC_RECORD_NOTE = "Public-record data, not legal advice.";

export const data = site as SiteData;

export const categories: Category[] = [
  { slug: "ai-drafting", name: "AI drafting (motions & discovery)" },
  { slug: "ai-legal-assistants", name: "AI legal assistants" },
  { slug: "digital-evidence-review", name: "Body-cam, jail-call & digital evidence review" },
  { slug: "legal-research", name: "Legal research" },
  { slug: "practice-management", name: "Practice management & billing" },
  { slug: "public-defender-ai", name: "Public defender AI platforms" },
  { slug: "public-defense-case-management", name: "Public defender case management" },
  { slug: "transcript-summaries", name: "Transcript & deposition summaries" },
  { slug: "transcription", name: "Transcription & redaction" },
  { slug: "confidentiality-redaction", name: "Confidentiality / redaction before AI" },
  { slug: "ediscovery", name: "eDiscovery" },
  { slug: "crimmigration", name: "Crimmigration / immigration-consequences research" },
];

export const contractCategories = [
  "AI legal assistant",
  "AI transcription / digital evidence",
  "Case management",
  "Legal research",
  "Document management / AI workflow",
];

const categoryNames = new Map(categories.map((category) => [category.slug, category.name]));

const contractMatchers: Record<string, (toolName: string) => boolean> = {
  justicetext: (name) => name === "JusticeText",
  "axon-justice": (name) => name.startsWith("Axon"),
  "westlaw-edge": (name) => name.startsWith("Westlaw"),
  "cocounsel-thomson-reuters": (name) => name.startsWith("CoCounsel"),
  "lexis-ai": (name) => name.startsWith("Lexis"),
  filevine: (name) => name === "Filevine",
  "journal-technologies-edefender": (name) =>
    name.includes("Journal Technologies") || name.includes("eDefender"),
  "zls-zls-ai": (name) => name.startsWith("ZLS"),
  longeye: (name) => name.startsWith("Longeye"),
};

export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function categoryName(slug: string): string {
  return categoryNames.get(slug) ?? slug;
}

export function toolBySlug(slug: string): Tool | undefined {
  return data.tools.find((tool) => tool.slug === slug);
}

export function toolsInCategory(slug: string): Tool[] {
  return data.tools.filter((tool) => tool.category === slug);
}

export function contractsForTool(slug: string): Contract[] {
  const match = contractMatchers[slug];
  return match ? data.contracts.filter((contract) => match(contract.tool)) : [];
}

export function pricingLabel(tool: Tool): string {
  const hasContracts = contractsForTool(tool.slug).length > 0;
  if (hasContracts && !/county contract/i.test(tool.publicPricing)) {
    return `${tool.publicPricing} (see county contracts)`;
  }
  return tool.publicPricing;
}

export function toolSearchText(tool: Tool): string {
  return `${tool.name} ${categoryName(tool.category)} ${tool.publicPricing} ${tool.cjisNote}`.toLowerCase();
}

export function contractToolNames(): string[] {
  return [...new Set(data.contracts.map((contract) => contract.tool))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function contractStats(rows: Contract[] = data.contracts) {
  const total = rows.length;
  const verified = rows.filter((row) => row.ver).length;
  const counts = new Map<string, number>();
  for (const row of rows) counts.set(row.cat, (counts.get(row.cat) ?? 0) + 1);
  return {
    total,
    verified,
    unverified: total - verified,
    toolCount: new Set(rows.map((row) => row.tool)).size,
    categoryCount: new Set(rows.map((row) => row.cat)).size,
    comparable: rows.filter((row) => row.annual !== null).length,
    withSeats: rows.filter((row) => row.annual !== null && row.seats).length,
    breakdown: contractCategories.map((category) => `${category}: ${counts.get(category) ?? 0}`).join("; "),
  };
}

export function honestLimits(stats = contractStats()): string {
  return `we now have ${stats.total} public contracts covering ${stats.toolCount} tools across ${stats.categoryCount} categories (${stats.breakdown}). Only ${stats.comparable} state a one-year, per-year or monthly figure we can compare; the rest are multi-year totals, contract increases, per-user rates or have caveats, so they are listed but left out of the yearly range and per-seat figures. Office size is stated in only ${stats.withSeats} comparable contracts, and most tools have just one to three data points. Many dates and seat counts are not stated in the records. ${stats.unverified} of the ${stats.total} are not verified against a primary county record and are flagged. We don't yet have county population or caseload data, so "closest match" is by office size where known. Treat this as a starting point for negotiation, not a quote.`;
}

export function money(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

export function verificationLabel(verified: boolean): string {
  return verified ? "Verified (primary record)" : "Not primary-verified";
}

export function sourceUrls(url: string): string[] {
  return url
    .split(" ; ")
    .map((part) => part.trim())
    .filter(Boolean);
}

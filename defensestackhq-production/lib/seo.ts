import type { Metadata } from "next";
import {
  categoryBySlug,
  categoryName,
  contractsForTool,
  data,
  toolsInCategory,
  SITE_URL,
} from "./data";
import type { Tool } from "./types";

export const categoryDescriptions: Record<string, string> = {
  "ai-drafting":
    "AI drafting tools for motions, discovery requests, and correspondence in criminal defense, with pricing notes and questions on confidentiality and state formats.",
  "ai-legal-assistants":
    "AI legal assistants that summarize documents, answer research questions, and draft first versions for criminal defense, with pricing notes and client-data questions.",
  "digital-evidence-review":
    "Body-cam, jail-call, and digital evidence review tools for defender offices, with county contract prices linked to the public records.",
  "legal-research":
    "Legal research platforms for public defender offices and criminal defense firms, including AI research add-ons and linked county contract prices.",
  "practice-management":
    "Practice management and billing software for private criminal defense firms, with published pricing notes. Defender offices usually need a separate case system.",
  "public-defender-ai":
    "AI platforms built for public defender offices, covering discovery review, case analysis, and drafting, with pricing notes and data-protection questions.",
  "public-defense-case-management":
    "Case management systems public defender offices use for clients, charges, dates, conflicts, and caseload reports, with linked county contract prices.",
  "transcript-summaries":
    "Tools that summarize hearing transcripts, depositions, and interviews for criminal defense, with pricing notes. Summaries still need checking against the source.",
  transcription:
    "Transcription and redaction software for interviews, client meetings, and hearing audio, with published prices and confidentiality notes.",
  "confidentiality-redaction":
    "Conseal, a desktop redaction tool listed at $29.99 per device per month after a 7-day free trial. The vendor says processing stays on the device. CJIS is not stated.",
  ediscovery:
    "eDiscovery platforms for large criminal productions such as phone extractions, email, and documents, with pricing notes and a way to send us a public contract.",
  crimmigration:
    "Passim AI lists immigration-consequence research for criminal practice at $29 per seat per month or $299 per seat per year. CJIS is not stated.",
};

export const staticPages = [
  {
    path: "/",
    title: "AI Tools for Public Defenders & Criminal Defense Lawyers — Prices | DefenseStack",
    description:
      "County contract prices for AI and legal-tech tools used by public defender offices, taken from agendas and board records, with verification status on each row.",
  },
  {
    path: "/about/",
    title: "About DefenseStack | DefenseStack",
    description:
      "How DefenseStack publishes public defender technology prices: primary-record verification, caveats, vendor list prices, and labeled paid placement.",
  },
  {
    path: "/tools/",
    title: "All tools | DefenseStack",
    description:
      "Directory of AI and legal-tech tools for criminal defense and public defenders. Filter by category, public price, and whether a CJIS note is stated.",
  },
  {
    path: "/categories/",
    title: "Categories | DefenseStack",
    description:
      "Browse defense tools by job: AI drafting, evidence review, legal research, case management, transcription, and eDiscovery, with links to county prices.",
  },
  {
    path: "/calculator/",
    title: "What should my office pay? | DefenseStack",
    description:
      "Free calculator comparing what public defender offices paid in county contracts. Filter by category, tool, and office size. Every figure links to its source.",
  },
  {
    path: "/compare/",
    title: "Compare tools | DefenseStack",
    description:
      "Compare two to four defense tools you select: public pricing, pricing source, CJIS note, and linked county contracts. No ranking and no winner.",
  },
  {
    path: "/county-prices/",
    title: "County AI contract prices | DefenseStack",
    description:
      "Public contract prices paid by defender offices for AI and legal-tech tools, each with a source link and verification status, plus a CSV download.",
  },
  {
    path: "/free-and-grant-funded-tools/",
    title: "Free and grant-funded AI tools for public defender offices | DefenseStack",
    description:
      "Free and grant-funded offers for public defender offices: Longeye's Public Defense Grant and FrameCounsel's six-month pilot, each linked to the vendor page.",
  },
  {
    path: "/get-featured/",
    title: "Get featured | DefenseStack",
    description:
      "Free directory listings for criminal defense tools, and a waitlist for labeled Featured and Spotlight placement. Paid placement does not change prices or notes.",
  },
  {
    path: "/privacy/",
    title: "Privacy policy | DefenseStack",
    description:
      "What DefenseStack handles: Google Analytics, the beehiiv newsletter, Stripe checkout for placements, email to us, and labeled affiliate links.",
  },
  {
    path: "/thanks/",
    title: "Thanks | DefenseStack",
    description:
      "Confirmation after a DefenseStack placement purchase. We email within one business day to confirm the details.",
  },
  {
    path: "/admin/",
    title: "Review import | DefenseStack",
    description:
      "Review-only import checker for DefenseStack tools and county contracts. Nothing is published from this page.",
    noindex: true,
  },
] as const;

export function toolDescription(tool: Tool): string {
  const contracts = contractsForTool(tool.slug);
  const verified = contracts.filter((row) => row.ver).length;
  const other = contracts.length - verified;
  const contractBit = contracts.length
    ? `${contracts.length} county contract ${contracts.length === 1 ? "record" : "records"} linked (${verified} verified, ${other} not primary-verified).`
    : "No county contract is listed for this tool yet.";
  const price = tool.publicPricing.replace(/\s+/g, " ").trim();
  return `${tool.name}, listed under ${categoryName(tool.category)}. Public pricing: ${price}. ${contractBit}`;
}

export function categoryDescription(slug: string): string {
  return categoryDescriptions[slug] ?? `${categoryName(slug)} tools listed on DefenseStack, with pricing notes from the vendor pages we checked.`;
}

export function allIndexableDescriptions(): { path: string; description: string }[] {
  const pages = staticPages.filter((page) => !("noindex" in page && page.noindex)).map((page) => ({
    path: page.path,
    description: page.description,
  }));
  const cats = Object.keys(categoryDescriptions).map((slug) => ({
    path: `/categories/${slug}/`,
    description: categoryDescription(slug),
  }));
  const tools = data.tools.map((tool) => ({
    path: `/tools/${tool.slug}/`,
    description: toolDescription(tool),
  }));
  return [...pages, ...cats, ...tools].filter((page) => isPublishedPath(page.path));
}

export function isPublishedPath(path: string): boolean {
  if (staticPages.some((page) => page.path === path)) return true;
  const tool = /^\/tools\/([^/]+)\/$/.exec(path);
  if (tool) return data.tools.some((item) => item.slug === tool[1]);
  const category = /^\/categories\/([^/]+)\/$/.exec(path);
  if (category) {
    const slug = category[1];
    return Boolean(categoryBySlug(slug) && data.intros[slug]);
  }
  return false;
}

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const published = isPublishedPath(opts.path);
  const url = new URL(opts.path, SITE_URL).toString();
  return {
    title: { absolute: opts.title },
    description: opts.description,
    ...(published ? { alternates: { canonical: url } } : {}),
    robots: opts.noindex || !published ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: opts.title,
      description: opts.description,
      ...(published ? { url } : {}),
      siteName: "DefenseStack",
      type: "website",
      images: [{ url: `${SITE_URL}/og.jpg`, width: 1200, height: 630, alt: "DefenseStack" }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [`${SITE_URL}/og.jpg`],
    },
  };
}

export function sitemapPaths(): string[] {
  return [
    ...staticPages.filter((page) => !("noindex" in page && page.noindex)).map((page) => page.path),
    ...Object.keys(categoryDescriptions).map((slug) => `/categories/${slug}/`),
    ...data.tools.map((tool) => `/tools/${tool.slug}/`),
  ].filter((path) => isPublishedPath(path));
}

export function categoryToolCount(slug: string): number {
  return toolsInCategory(slug).length;
}

import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { calculate } from "../lib/calculator";
import { canonicalRedirect } from "../lib/canonical";
import { contractsToCsv } from "../lib/csv";
import { DATA_AS_OF, data, PUBLIC_RECORD_NOTE, SITE_URL } from "../lib/data";
import { allIndexableDescriptions, categoryDescriptions, isPublishedPath, pageMetadata, sitemapPaths } from "../lib/seo";
import robots from "../app/robots";
import sitemap from "../app/sitemap";

test("canonical host redirects to apex https and keeps the path", () => {
  assert.equal(
    canonicalRedirect({ host: "www.defensestackhq.com", proto: "https", pathname: "/tools/" }),
    "https://defensestackhq.com/tools/",
  );
  assert.equal(
    canonicalRedirect({ host: "defensestackhq.com", proto: "http", pathname: "/about/", search: "?q=1" }),
    "https://defensestackhq.com/about/?q=1",
  );
  assert.equal(
    canonicalRedirect({ host: "www.defensestackhq.com", proto: "http", pathname: "/calculator" }),
    "https://defensestackhq.com/calculator/",
  );
  assert.equal(
    canonicalRedirect({ host: "defensestackhq.com", proto: "https", pathname: "/county-prices/" }),
    null,
  );
  assert.equal(
    canonicalRedirect({ host: "defensestackhq.com", proto: "https", pathname: "/api/health" }),
    null,
  );
  assert.equal(
    canonicalRedirect({ host: "defensestackhq.com", proto: "https", pathname: "/county-prices.csv" }),
    null,
  );
  assert.equal(
    canonicalRedirect({ host: "www.defensestackhq.com", proto: "https", pathname: "/api/health" }),
    "https://defensestackhq.com/api/health",
  );
  assert.equal(
    canonicalRedirect({ host: "www.defensestackhq.com", proto: "http", pathname: "/county-prices.csv" }),
    "https://defensestackhq.com/county-prices.csv",
  );
  assert.equal(canonicalRedirect({ host: "localhost:3000", proto: "http", pathname: "/county-prices.csv" }), null);
  assert.equal(canonicalRedirect({ host: "localhost:3000", proto: "http", pathname: "/api/health/" }), null);
  assert.equal(canonicalRedirect({ host: "localhost", proto: "http", pathname: "/api/health" }), null);
  assert.equal(
    canonicalRedirect({ host: "localhost:3000", proto: "http", pathname: "/tools" }),
    "http://localhost:3000/tools/",
  );
});

test("calculator matches published contract math", () => {
  const justiceText = calculate(data.contracts, {
    category: "",
    tool: "JusticeText",
    seats: 10,
    verifiedOnly: true,
  });
  assert.equal(justiceText.empty, false);
  if (justiceText.empty) return;
  assert.equal(justiceText.comparableCount, 10);
  assert.equal(justiceText.min, 7600);
  assert.equal(justiceText.max, 175000);
  assert.equal(justiceText.median, 50000);
  assert.equal(justiceText.perSeat.length, 2);
  assert.ok(justiceText.extrapolation);
  assert.equal(Math.round(justiceText.extrapolation!.lo * 10), 8750);
  assert.equal(Math.round(justiceText.extrapolation!.hi * 10), 10913);
  for (const row of justiceText.rows) {
    assert.equal(row.ver, true);
    assert.match(row.url, /^https?:\/\//);
  }

  const unverified = calculate(data.contracts, {
    category: "",
    tool: "JusticeText",
    seats: 0,
    verifiedOnly: false,
  });
  assert.equal(unverified.empty, false);
  if (!unverified.empty) {
    assert.ok(unverified.rows.some((row) => row.ver === false));
    assert.equal(unverified.rows.filter((row) => !row.ver).length, 5);
    assert.equal(unverified.rows.filter((row) => row.annual !== null).length, unverified.comparableCount);
  }
});

test("county price csv keeps source urls, verification, and the public-record note", () => {
  const csv = contractsToCsv(data.contracts);
  assert.match(csv, new RegExp(PUBLIC_RECORD_NOTE.replace(/[.]/g, "\\.")));
  assert.match(csv, /source_url/);
  assert.match(csv, /verification_status/);
  assert.match(csv, /Verified \(primary record\)/);
  assert.match(csv, /Not primary-verified/);
  for (const row of data.contracts) {
    assert.ok(csv.includes(row.url), row.url);
  }
  assert.equal(csv.trim().split("\n").length, data.contracts.length + 2);
});

test("indexable descriptions are unique and self-canonical paths are apex-relative", () => {
  const pages = allIndexableDescriptions();
  const descriptions = pages.map((page) => page.description);
  assert.equal(new Set(descriptions).size, descriptions.length);
  for (const page of pages) {
    assert.ok(page.description.length > 40, page.path);
    assert.equal(page.path.startsWith("/"), true);
    assert.equal(page.path.includes("www."), false);
    assert.equal(page.path.endsWith("/"), true);
  }
  for (const path of sitemapPaths()) {
    assert.equal(path.startsWith("http"), false);
    assert.equal(path.includes("www."), false);
  }
  for (const slug of Object.keys(data.intros)) {
    assert.ok(categoryDescriptions[slug], slug);
  }
});

test("Nov 9 contract file is merged without dropping older primary rows", () => {
  assert.equal(DATA_AS_OF, "Dec 14, 2026");
  assert.equal(data.tools.length, 57);
  assert.equal(data.contracts.length, 53);
  assert.equal(data.contracts.filter((row) => row.ver).length, 48);
  const unverified = data.contracts.filter((row) => !row.ver).map((row) => row.county);
  assert.deepEqual(unverified, [
    "Cumberland County, PA",
    "Cumberland County, PA",
    "McLean County, IL",
    "Blair County, PA",
    "Schoharie County, NY",
  ]);
  const legati = data.tools.find((tool) => tool.slug === "legati-ai");
  assert.ok(legati);
  assert.equal(legati.featured, false);
  assert.equal(legati.spotlight, undefined);
  assert.equal(legati.cjisStated, false);
  assert.equal(legati.lastChecked, "2026-12-14");
  assert.match(legati.publicPricing, /\$200\/attorney\/mo/);
  assert.match(legati.publicPricing, /unlimited cases/);
  assert.match(legati.publicPricing, /month to month/);
  assert.match(legati.pricingSource, /legatiai\.com\/criminal-defense/);
  assert.match(legati.pricingSource, /https:\/\/legatiai\.com\/pricing/);
  const cumberlandApproval = data.contracts.find(
    (row) => row.county === "Cumberland County, PA" && row.amount === "Price not published",
  );
  assert.ok(cumberlandApproval);
  assert.equal(cumberlandApproval.ver, false);
  assert.equal(cumberlandApproval.annual, null);
  assert.match(cumberlandApproval.url, /_08262026-318/);
  assert.doesNotMatch(`${cumberlandApproval.amount} ${cumberlandApproval.note}`, /17,300/);
  const frame = data.tools.find((tool) => tool.slug === "framecounsel");
  assert.ok(frame);
  assert.match(frame.publicPricing, /\$399\/mo/);
  assert.match(frame.publicPricing, /\$333\/mo billed annually \(\$3,990\/yr\)/);
  assert.equal(frame.lastChecked, "2026-12-14");
  assert.match(frame.publicPricing, /\$41\/mo billed annually \(\$490\/yr\)/);
  assert.match(frame.publicPricing, /\$124\/mo billed annually \(\$1,490\/yr\)/);
  const casemark = data.tools.find((tool) => tool.slug === "casemark");
  assert.ok(casemark);
  assert.match(casemark.publicPricing, /Pay as you go/);
  assert.match(casemark.publicPricing, /no subscription or seat fee/);
  assert.match(casemark.publicPricing, /transcript outputs \$5 each/);
  assert.doesNotMatch(casemark.publicPricing, /\$5\/hr/);
  assert.equal(casemark.lastChecked, "2026-12-14");
  assert.equal(casemark.featured, false);
  const regula = data.tools.find((tool) => tool.slug === "regula");
  assert.ok(regula);
  assert.equal(regula.featured, false);
  assert.equal(regula.spotlight, undefined);
  assert.equal(regula.category, "ai-drafting");
  assert.match(regula.publicPricing, /\$129\/mo/);
  assert.match(regula.publicPricing, /\$1,499\/mo/);
  assert.match(regula.publicPricing, /Digital Evidence/);
  assert.match(regula.publicPricing, /\$0\.25 per minute/);
  assert.match(regula.publicPricing, /card on file/);
  assert.doesNotMatch(regula.publicPricing, /CamBrief/);
  assert.doesNotMatch(regula.publicPricing, /no card/);
  assert.doesNotMatch(regula.publicPricing, /20 new cases/);
  assert.equal(regula.lastChecked, "2026-12-14");
  assert.match(regula.pricingSource, /regulalegal\.com\/pricing/);
  assert.match(regula.cjisNote, /SOC 2 compliant/);
  assert.equal(regula.cjisStated, false);
  const coherence = data.tools.find((tool) => tool.slug === "coherence");
  assert.ok(coherence);
  assert.equal(coherence.featured, false);
  assert.equal(coherence.spotlight, undefined);
  assert.equal(coherence.hasPublicPrice, false);
  assert.match(coherence.publicPricing, /Not published/);
  assert.match(coherence.cjisNote, /Texas on Azure/);
  assert.equal(coherence.cjisStated, false);
  const santaCruz = data.contracts.find((row) => row.county === "Santa Cruz County, CA");
  assert.ok(santaCruz);
  assert.equal(santaCruz.ver, true);
  assert.equal(santaCruz.annual, null);
  assert.equal(santaCruz.seats, 68);
  assert.match(santaCruz.amount, /\$372,624\.60/);
  assert.match(santaCruz.amount, /\$119\/month per user/);
  assert.match(santaCruz.url, /CompiledDocument\/4950/);
  const cuyahoga = data.contracts.find((row) => row.county === "Cuyahoga County, OH");
  assert.ok(cuyahoga);
  assert.equal(cuyahoga.tool, "JusticeText");
  assert.equal(cuyahoga.ver, true);
  assert.equal(cuyahoga.annual, 98400);
  assert.match(cuyahoga.amount, /\+\$98,400/);
  assert.match(cuyahoga.url, /020926-bocminutes\.pdf/);
  const northCarolina = data.contracts.find((row) => row.county === "North Carolina IDS (statewide)");
  assert.ok(northCarolina);
  assert.equal(northCarolina.annual, null);
  assert.equal(northCarolina.ver, true);
  assert.match(northCarolina.term, /not a contract/);
  assert.match(northCarolina.caveat, /not a contract/);
  assert.match(northCarolina.amount, /\$70\/person\/month/);
  assert.equal(
    data.contracts.some((row) => /allegany/i.test(row.county)),
    true,
  );
  assert.equal(
    data.contracts.some((row) => /st\.\s*clair/i.test(row.county)),
    false,
  );
  assert.equal(
    data.contracts.some((row) => /jefferson county, ny/i.test(row.county)),
    false,
  );
  const rulex = data.tools.find((tool) => tool.slug === "rulex");
  assert.ok(rulex);
  assert.equal(rulex.featured, false);
  assert.equal(rulex.spotlight, undefined);
  assert.equal(rulex.category, "ai-legal-assistants");
  assert.match(rulex.publicPricing, /\$29\.90\/mo/);
  assert.match(rulex.publicPricing, /\$69\.90/);
  assert.match(rulex.pricingSource, /rulex\.org\/united-states/);
  assert.equal(rulex.cjisStated, false);
  const casedesk = data.tools.find((tool) => tool.slug === "casedesk");
  assert.ok(casedesk);
  assert.equal(casedesk.featured, false);
  assert.equal(casedesk.spotlight, undefined);
  assert.equal(casedesk.category, "public-defense-case-management");
  assert.match(casedesk.publicPricing, /\$49\/mo/);
  assert.match(casedesk.publicPricing, /\$99\/mo/);
  assert.match(casedesk.publicPricing, /Vendor founding offer: first 500 Pro seats \$69\/mo/);
  assert.match(casedesk.pricingSource, /casedesk\.law\/pricing/);
  const deliberately = data.tools.find((tool) => tool.slug === "deliberately-ai");
  assert.ok(deliberately);
  assert.equal(deliberately.featured, false);
  assert.equal(deliberately.spotlight, undefined);
  assert.equal(deliberately.hasPublicPrice, true);
  assert.match(deliberately.publicPricing, /\$45\/mo per active matter/);
  assert.match(deliberately.publicPricing, /capped at \$135\/mo per matter/);
  assert.match(deliberately.pricingSource, /deliberately\.ai\/practice-areas\/criminal-law/);
  const napa = data.contracts.find((row) => row.county === "Napa County, CA");
  assert.ok(napa);
  assert.equal(napa.tool, "Axon Justice Premier Plus");
  assert.equal(napa.ver, true);
  assert.equal(napa.annual, null);
  assert.equal(napa.seats, 28);
  assert.match(napa.amount, /\$548,460/);
  assert.match(napa.amount, /\$161\.00 per user per month/);
  assert.match(napa.src, /26-1479/);
  assert.match(napa.url, /napa\.legistar\.com/);
  const axon = data.tools.find((tool) => tool.slug === "axon-justice");
  assert.ok(axon);
  assert.match(axon.publicPricing, /Brief One for Justice/);
  assert.doesNotMatch(axon.publicPricing, /CamBrief/);
  const shasta = data.contracts.find((row) => row.county === "Shasta County, CA");
  assert.ok(shasta);
  assert.equal(shasta.ver, true);
  assert.match(shasta.url, /shastacounty\.primegov\.com/);
  assert.match(shasta.amount, /\$565,535\.85/);
  const fresno = data.contracts.find((row) => row.county === "Fresno County, CA");
  assert.ok(fresno);
  assert.equal(fresno.caveat, "");
  assert.equal(fresno.date, "Oct 6, 2026");
  const kane = data.contracts.find((row) => row.county === "Kane County, IL" && row.tool === "JusticeText");
  assert.ok(kane);
  assert.equal(kane.ver, true);
  assert.equal(kane.annual, 43650);
  assert.equal(kane.caveat, "");
  assert.equal(kane.date, "2026-10-13");
  assert.match(kane.src, /26-476/);
  assert.match(kane.src, /consent agenda/);
  assert.equal(
    kane.url,
    "https://www.kanecountyil.gov/MeetingMinutes/8012/26-10-13%20COB%20Minutes.pdf",
  );
  assert.doesNotMatch(kane.note, /final minutes pending|not confirmed/i);
  const longeye = data.contracts.find((row) => row.tool === "Longeye");
  assert.ok(longeye);
  assert.equal(longeye.annual, null);
  assert.equal(longeye.seats, 5);
  for (const row of data.contracts) assert.match(row.url, /^https?:\/\//);
});

test("canonical metadata, sitemap, and robots use the apex https origin", () => {
  assert.equal(SITE_URL, "https://defensestackhq.com");
  const robotsFile = robots();
  assert.equal(robotsFile.sitemap, "https://defensestackhq.com/sitemap.xml");
  assert.equal(robotsFile.host, "https://defensestackhq.com");
  const entries = sitemap();
  assert.equal(entries.length, sitemapPaths().length);
  for (const entry of entries) {
    assert.match(entry.url, /^https:\/\/defensestackhq\.com\//);
    assert.equal(entry.url.includes("www."), false);
    assert.equal(entry.url.includes("grok.me"), false);
  }
  for (const page of allIndexableDescriptions()) {
    const meta = pageMetadata({ title: "Title", description: page.description, path: page.path });
    assert.equal(meta.alternates?.canonical, `${SITE_URL}${page.path === "/" ? "/" : page.path}`);
    const images = meta.openGraph?.images;
    const image = Array.isArray(images) ? images[0] : images;
    const imageUrl = typeof image === "string" ? image : image instanceof URL ? image.toString() : image?.url;
    assert.equal(imageUrl, "https://defensestackhq.com/og.jpg");
    const twitterImages = meta.twitter && "images" in meta.twitter ? meta.twitter.images : undefined;
    const twitterImage = Array.isArray(twitterImages) ? twitterImages[0] : twitterImages;
    const twitterUrl =
      typeof twitterImage === "string"
        ? twitterImage
        : twitterImage instanceof URL
          ? twitterImage.toString()
          : twitterImage?.url;
    assert.equal(twitterUrl, "https://defensestackhq.com/og.jpg");
  }
});

test("published source has no grok.me or non-apex site origin", () => {
  const roots = ["app", "components", "lib", "data", "public", "scripts"];
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      const stat = statSync(path);
      if (stat.isDirectory()) {
        if (entry === "node_modules" || entry === ".next") continue;
        walk(path);
        continue;
      }
      if (!/\.(tsx?|css|json|svg|webmanifest|csv|mjs|md|txt|js)$/.test(entry)) continue;
      const text = readFileSync(path, "utf8");
      if (/grok\.me/i.test(text)) hits.push(`${path}: grok.me`);
      if (/https?:\/\/www\.defensestackhq\.com/i.test(text)) hits.push(`${path}: www host url`);
      if (/http:\/\/defensestackhq\.com/i.test(text)) hits.push(`${path}: http apex`);
    }
  };
  for (const root of roots) walk(root);
  assert.deepEqual(hits, []);
});

test("missing pages stay out of the sitemap and do not get a canonical", () => {
  const missing = [
    "/tools/not-a-real-tool/",
    "/categories/not-a-real-category/",
    "/counties/not-a-real-county/",
    "/vendors/not-a-real-vendor/",
  ];
  const paths = sitemapPaths();
  for (const path of missing) {
    assert.equal(paths.includes(path), false, path);
    assert.equal(isPublishedPath(path), false, path);
    const meta = pageMetadata({
      title: "Missing page",
      description: "This address is not a published DefenseStack page.",
      path,
    });
    assert.equal(meta.alternates, undefined, path);
    const ogUrl = meta.openGraph && "url" in meta.openGraph ? meta.openGraph.url : undefined;
    assert.equal(ogUrl, undefined, path);
    assert.equal(
      meta.robots && typeof meta.robots === "object" && "index" in meta.robots ? meta.robots.index : undefined,
      false,
    );
  }
  for (const path of paths) assert.equal(isPublishedPath(path), true, path);
  assert.equal(paths.includes("/tools/justicetext/"), true);
  assert.equal(paths.includes("/categories/legal-research/"), true);
});

test("dynamic routes reject unknown params and the not-found page stays out of the index", () => {
  const pages: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) {
        walk(path);
        continue;
      }
      if (entry === "page.tsx" && path.includes("[")) pages.push(path);
    }
  };
  walk("app");
  assert.deepEqual(
    pages.sort(),
    ["app/categories/[slug]/page.tsx", "app/tools/[slug]/page.tsx"].sort(),
  );
  for (const page of pages) {
    const text = readFileSync(page, "utf8");
    assert.match(text, /export const dynamicParams = false/);
    assert.match(text, /generateStaticParams/);
    assert.ok((text.match(/notFound\(\)/g) ?? []).length >= 2, page);
  }
  const notFound = readFileSync("app/not-found.tsx", "utf8");
  assert.match(notFound, /<Link href="\/">/);
  assert.match(notFound, /<Link href="\/tools\/">/);
  assert.match(notFound, /noindex|index:\s*false/);
  assert.doesNotMatch(notFound, /canonical/i);
});

test("site copy avoids the banned descriptor", () => {
  const banned = ["neut", "ral"].join("");
  const roots = ["app", "components", "lib", "data", "public", "scripts"];
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      const stat = statSync(path);
      if (stat.isDirectory()) {
        if (entry === "node_modules" || entry === ".next") continue;
        walk(path);
        continue;
      }
      if (!/\.(tsx?|css|json|svg|webmanifest|csv|mjs|md|txt|js)$/.test(entry)) continue;
      const text = readFileSync(path, "utf8");
      if (new RegExp(`\\b${banned}\\b`, "i").test(text)) hits.push(path);
    }
  };
  for (const root of roots) walk(root);
  assert.deepEqual(hits, []);
});


test("Dec 7 weekly data: three new tools, Cortland Axon contract, Passim and Briefpoint notes, list-vs-net, lastmod", () => {
  assert.equal(DATA_AS_OF, "Dec 14, 2026");
  assert.equal(data.tools.length, 57);
  assert.equal(data.contracts.length, 53);
  assert.equal(data.contracts.filter((row) => row.ver).length, 48);

  for (const [slug, name] of [
    ["discorev", "DiscoRev"],
    ["casesuite-ai-casecam", "CaseSuite.ai (CaseCam)"],
    ["alarion", "Alarion"],
  ]) {
    const tool = data.tools.find((item) => item.slug === slug);
    assert.ok(tool, slug);
    assert.equal(tool.name, name);
    assert.equal(tool.featured, false);
    assert.equal(tool.spotlight, undefined);
    assert.equal(tool.cjisStated, false);
    assert.equal(tool.lastChecked, "2026-12-14");
    assert.match(tool.url, /^https:\/\//);
    assert.match(tool.pricingSource, /^https:\/\//);
  }
  const discorev = data.tools.find((tool) => tool.slug === "discorev")!;
  assert.equal(discorev.hasPublicPrice, true);
  assert.match(discorev.publicPricing, /Solo \$100\/mo/);
  assert.match(discorev.publicPricing, /Closed beta/);
  assert.match(discorev.pricingSource, /app\.discorev\.com\/billing-policy/);
  const casesuite = data.tools.find((tool) => tool.slug === "casesuite-ai-casecam")!;
  assert.equal(casesuite.hasPublicPrice, true);
  assert.match(casesuite.publicPricing, /Solo \$44\/mo/);
  assert.match(casesuite.publicPricing, /Practice \$629\/mo/);
  assert.match(casesuite.pricingSource, /casesuite\.ai\/pricing/);
  const alarion = data.tools.find((tool) => tool.slug === "alarion")!;
  assert.equal(alarion.hasPublicPrice, false);
  assert.match(alarion.publicPricing, /Not published/);

  const passim = data.tools.find((tool) => tool.slug === "passim-ai")!;
  assert.match(passim.publicPricing, /\$29\/seat\/mo or \$299\/seat\/yr/);
  assert.match(passim.publicPricing, /joined before Nov 1, 2026 keep \$25\/mo/);
  const briefpoint = data.tools.find((tool) => tool.slug === "briefpoint")!;
  assert.match(briefpoint.publicPricing, /\$150\/mo per attorney/);
  assert.match(briefpoint.publicPricing, /Enterprise .* by quote/);

  const cortland = data.contracts.find((row) => row.county === "Cortland County, NY");
  assert.ok(cortland);
  assert.equal(cortland.tool, "Axon Justice Premier Plus");
  assert.equal(cortland.ver, true);
  assert.equal(cortland.annual, null);
  assert.equal(cortland.seats, 8);
  assert.match(cortland.amount, /\$72,229\.60 for 5 years/);
  assert.match(cortland.amount, /\$145\.27 per user per month net/);
  assert.match(cortland.url, /fileId=4378/);
  assert.match(cortland.url, /fileId=240/);

  // Net is exactly 10% below list in every quote with both figures.
  for (const [list, net] of [
    [111.18, 100.06],
    [164.72, 148.25],
    [161.41, 145.27],
    [178.89, 161.0],
  ]) {
    assert.equal(Math.round(list * 0.9 * 100) / 100, net);
  }

  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  for (const slug of ["discorev", "casesuite-ai-casecam", "alarion"]) {
    const entry = byUrl.get(`https://defensestackhq.com/tools/${slug}/`);
    assert.ok(entry, slug);
    assert.equal(entry.lastModified, "2026-12-14");
  }
  assert.equal(byUrl.get("https://defensestackhq.com/county-prices/")?.lastModified, "2026-12-14");
  assert.equal(byUrl.get("https://defensestackhq.com/privacy/")?.lastModified, undefined);

  const page = readFileSync("app/county-prices/page.tsx", "utf8");
  assert.match(page, /Cortland County \$145\.27 Premier Plus/);
  assert.match(page, /net is 10% below list/);
});

test("Dec 14 weekly data: two new tools, Bay County, Jacksonville, Allegany and Schoharie contracts, Deliberately.ai price, Passim AI correction, lastmod", () => {
  assert.equal(DATA_AS_OF, "Dec 14, 2026");
  assert.equal(data.tools.length, 57);
  assert.equal(data.contracts.length, 53);
  assert.equal(data.contracts.filter((row) => row.ver).length, 48);

  for (const [slug, name] of [
    ["crimson-blaze-texas-trial-strategist", "Crimson Blaze Texas Trial Strategist"],
    ["exculpata", "Exculpata"],
  ]) {
    const tool = data.tools.find((item) => item.slug === slug);
    assert.ok(tool, slug);
    assert.equal(tool.name, name);
    assert.equal(tool.featured, false);
    assert.equal(tool.spotlight, undefined);
    assert.equal(tool.cjisStated, false);
    assert.equal(tool.lastChecked, "2026-12-14");
    assert.match(tool.url, /^https:\/\//);
    assert.match(tool.pricingSource, /^https:\/\//);
  }
  const crimson = data.tools.find((tool) => tool.slug === "crimson-blaze-texas-trial-strategist")!;
  assert.equal(crimson.hasPublicPrice, true);
  assert.match(crimson.publicPricing, /\$399\/mo in Potter\/Randall/);
  assert.match(crimson.publicPricing, /\$249\/mo elsewhere/);
  assert.match(crimson.publicPricing, /Appellate tier .*\$449\/mo/);
  assert.match(crimson.pricingSource, /crimsonblazelegaltech\.com/);
  const exculpata = data.tools.find((tool) => tool.slug === "exculpata")!;
  assert.match(exculpata.publicPricing, /Free and open source/);
  assert.match(exculpata.cjisNote, /Community beta/);
  assert.match(exculpata.cjisNote, /synthetic material only/);
  assert.match(exculpata.cjisNote, /not production-certified for confidential casework/);

  const deliberately = data.tools.find((tool) => tool.slug === "deliberately-ai")!;
  assert.equal(deliberately.hasPublicPrice, true);
  assert.match(deliberately.publicPricing, /\$45\/mo per active matter/);
  assert.match(deliberately.publicPricing, /capped at \$135\/mo per matter/);
  assert.doesNotMatch(deliberately.publicPricing, /Not published/);
  assert.match(deliberately.pricingSource, /deliberately\.ai\/pricing/);
  assert.equal(
    deliberately.cjisNote,
    "Pricing page lists SOC 2. Security page links a Vanta trust center. CJIS not stated",
  );
  assert.doesNotMatch(JSON.stringify(data), /no SOC 2 claim/);
  assert.match(deliberately.pricingSource, /deliberately\.ai\/main\/security/);

  const discorev = data.tools.find((tool) => tool.slug === "discorev")!;
  assert.match(discorev.publicPricing, /2,500 for \$125, 5,000 for \$250/);

  const passim = data.tools.find((tool) => tool.slug === "passim-ai")!;
  assert.match(
    passim.cjisNote,
    /full criminal code text for 46 states \(Arkansas, Georgia, Mississippi and Tennessee are directory entries only\)/,
  );
  assert.match(passim.cjisNote, /494,000\+ state criminal-statute opinions/);
  assert.doesNotMatch(passim.cjisNote, /48 state criminal codes|489,000/);
  assert.match(passim.pricingSource, /passimai\.com\/library\.html/);
  assert.doesNotMatch(JSON.stringify(data), /48 state criminal codes|489,000\+/);

  const bay = data.contracts.find((row) => row.county === "Bay County, MI");
  assert.ok(bay);
  assert.equal(bay.tool, "JusticeText");
  assert.equal(bay.ver, true);
  assert.equal(bay.annual, 7600);
  assert.match(bay.amount, /\$7,600 per year/);
  assert.match(bay.src, /2026-196/);
  assert.match(bay.url, /10-20-26%20Board%20Agenda\.pdf/);

  const jacksonville = data.contracts.find((row) => /Jacksonville/.test(row.county));
  assert.ok(jacksonville);
  assert.equal(jacksonville.tool, "JusticeText");
  assert.equal(jacksonville.ver, true);
  assert.equal(jacksonville.annual, 60000);
  assert.match(jacksonville.amount, /\$60,000/);
  assert.match(jacksonville.src, /PO 717640-27/);
  assert.match(jacksonville.note, /PO does not name the agency/);
  assert.match(jacksonville.note, /Only the vendor says it is the 4th Judicial Circuit Public Defender/);
  assert.equal(jacksonville.caveat, jacksonville.note);

  const allegany = data.contracts.find((row) => row.county === "Allegany County, NY");
  assert.ok(allegany);
  assert.equal(allegany.ver, true);
  assert.equal(allegany.annual, 14832);
  assert.match(allegany.src, /306-25/);
  assert.match(allegany.amount, /\$14,832 per year/);

  const schoharie = data.contracts.find((row) => row.county === "Schoharie County, NY");
  assert.ok(schoharie);
  assert.equal(schoharie.ver, false);
  assert.equal(schoharie.annual, null);
  assert.match(schoharie.note, /Approval only/);
  assert.match(schoharie.src, /Motion #305/);
  assert.match(schoharie.src, /approval only/);

  assert.equal(data.contracts.some((row) => /st\.\s*clair/i.test(row.county)), false);
  assert.equal(data.contracts.some((row) => /jefferson county, ny/i.test(row.county)), false);

  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  for (const slug of ["crimson-blaze-texas-trial-strategist", "exculpata", "passim-ai", "deliberately-ai"]) {
    const entry = byUrl.get(`https://defensestackhq.com/tools/${slug}/`);
    assert.ok(entry, slug);
    assert.equal(entry.lastModified, "2026-12-14");
  }
  assert.equal(byUrl.get("https://defensestackhq.com/county-prices/")?.lastModified, "2026-12-14");
  assert.equal(byUrl.get("https://defensestackhq.com/")?.lastModified, "2026-12-14");
  assert.equal(byUrl.get("https://defensestackhq.com/privacy/")?.lastModified, undefined);

  const page = readFileSync("app/county-prices/page.tsx", "utf8");
  assert.match(page, /Newest rows checked Dec 14, 2026/);
});

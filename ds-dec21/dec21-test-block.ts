
test("Dec 21 weekly data: three new tools, Allegany PDCMS Pro and Humboldt eDefender contracts, pricing updates, Deliberately.ai SOC 2, lastmod", () => {
  assert.equal(DATA_AS_OF, "Dec 21, 2026");
  assert.equal(data.tools.length, 60);
  assert.equal(data.contracts.length, 55);
  assert.equal(data.contracts.filter((row) => row.ver).length, 50);

  for (const [slug, name] of [
    ["saruman-legal-ai", "Saruman Legal AI"],
    ["first-chair", "First Chair"],
    ["acquittify", "Acquittify"],
  ]) {
    const tool = data.tools.find((item) => item.slug === slug);
    assert.ok(tool, slug);
    assert.equal(tool.name, name);
    assert.equal(tool.featured, false);
    assert.equal(tool.spotlight, undefined);
    assert.equal(tool.cjisStated, false);
    assert.equal(tool.lastChecked, "2026-12-21");
    assert.match(tool.url, /^https:\/\//);
    assert.match(tool.pricingSource, /^https:\/\//);
  }
  const saruman = data.tools.find((tool) => tool.slug === "saruman-legal-ai")!;
  assert.equal(saruman.category, "ediscovery");
  assert.equal(saruman.hasPublicPrice, false);
  assert.match(saruman.publicPricing, /Not published/);
  assert.match(saruman.pricingSource, /app\.sarumanlegal\.com\/public-defender-ai/);
  const firstChair = data.tools.find((tool) => tool.slug === "first-chair")!;
  assert.equal(firstChair.category, "ai-legal-assistants");
  assert.equal(firstChair.hasPublicPrice, true);
  assert.match(firstChair.publicPricing, /Solo Practitioner \$149\/mo/);
  assert.match(firstChair.publicPricing, /Law Practice \$299\/mo/);
  assert.match(firstChair.publicPricing, /\$39\.98\/mo or \$350\/yr per case/);
  assert.match(firstChair.cjisNote, /CAVEAT: Terms Section 4 and FAQ state user inputs may not be covered by attorney-client privilege/);
  assert.match(firstChair.pricingSource, /firstchairdefense\.com/);
  const acquittify = data.tools.find((tool) => tool.slug === "acquittify")!;
  assert.equal(acquittify.category, "ai-legal-assistants");
  assert.equal(acquittify.hasPublicPrice, true);
  assert.match(acquittify.publicPricing, /Standard \$19\.99\/mo/);
  assert.match(acquittify.publicPricing, /Pro \$199\/mo/);
  assert.match(acquittify.pricingSource, /acquittify\.io\/#pricing/);

  const sonix = data.tools.find((tool) => tool.slug === "sonix")!;
  assert.match(sonix.publicPricing, /Core \$25\/mo \(\$250\/yr\)/);
  assert.match(sonix.publicPricing, /Advanced \$50\/mo \(\$500\/yr\)/);
  assert.match(sonix.publicPricing, /Pro \$80\/mo \(\$800\/yr\)/);
  assert.match(sonix.publicPricing, /extra seats \+\$25\/mo \(\+\$250\/yr\)/);
  assert.doesNotMatch(sonix.publicPricing, /\$275|\$550|\$880/);
  const evidenceCopilot = data.tools.find((tool) => tool.slug === "evidence-copilot")!;
  assert.match(evidenceCopilot.publicPricing, /Solo \$39\/user\/mo \(60 media hrs\)/);
  assert.match(evidenceCopilot.publicPricing, /2-seat min \(200 hrs\)/);
  assert.match(evidenceCopilot.publicPricing, /PD Office \$750\/attorney\/yr \(100 hrs\)/);
  const brady = data.tools.find((tool) => tool.slug === "brady")!;
  assert.match(brady.publicPricing, /Basic \$45\/attorney\/mo \(up to 15 videos \/ 20 hrs, 15 Ask Wilson credits, 150 doc pages\/mo\)/);
  assert.match(brady.publicPricing, /Advanced \$85\/attorney\/mo \(up to 30 videos \/ 40 hrs, 30 Ask Wilson credits, 400 doc pages\/mo\)/);
  const casemark = data.tools.find((tool) => tool.slug === "casemark")!;
  assert.match(casemark.publicPricing, /video clips \$5\/clip \(capped at \$25\/video\)/);
  assert.match(casemark.publicPricing, /translation \$5 \+ \$0\.10\/page/);
  assert.doesNotMatch(casemark.publicPricing, /Para/);
  assert.doesNotMatch(casemark.pricingSource, /product=para/);
  const conseal = data.tools.find((tool) => tool.slug === "conseal")!;
  assert.match(conseal.publicPricing, /\$29\.99\/device\/mo after 14-day free trial/);
  assert.doesNotMatch(conseal.publicPricing, /7-day/);
  const casesuite = data.tools.find((tool) => tool.slug === "casesuite-ai-casecam")!;
  assert.doesNotMatch(casesuite.publicPricing, /older plan names/);
  assert.match(casesuite.publicPricing, /Practice \$629\/mo/);
  const deliberately = data.tools.find((tool) => tool.slug === "deliberately-ai")!;
  assert.equal(
    deliberately.cjisNote,
    "Pricing page and security page both list SOC 2 (report via Vanta Trust Center). CJIS not stated",
  );
  const otter = data.tools.find((tool) => tool.slug === "otter-ai")!;
  assert.doesNotMatch(otter.publicPricing, /Head Start|40% off/);

  const alleganyPdcms = data.contracts.find(
    (row) => row.county === "Allegany County, NY" && /PDCMS/.test(row.tool),
  );
  assert.ok(alleganyPdcms);
  assert.equal(alleganyPdcms.ver, true);
  assert.match(alleganyPdcms.amount, /\$33,360 total \(\$13,680 annual \+ \$19,680 one-time upgrade\)/);
  assert.match(alleganyPdcms.src, /425-26/);
  assert.match(alleganyPdcms.url, /102826-Board-Meeting-Minutes-final\.pdf/);
  assert.equal(data.contracts.filter((row) => row.county === "Allegany County, NY").length, 2);

  const humboldt = data.contracts.find((row) => row.county === "Humboldt County, CA");
  assert.ok(humboldt);
  assert.equal(humboldt.ver, true);
  assert.match(humboldt.tool, /Journal Technologies eDefender/);
  assert.match(humboldt.amount, /\$83,811 in FY26\/27/);
  assert.match(humboldt.amount, /\$463,110 sum over 5 fiscal years/);
  assert.equal(
    humboldt.caveat,
    "AB109 realignment funding approval by the Community Corrections Partnership Executive Committee, not a Board of Supervisors contract award.",
  );
  assert.match(humboldt.url, /humboldtgov\.org\/AgendaCenter/);

  assert.equal(data.contracts.some((row) => /st\.\s*clair/i.test(row.county)), false);
  assert.equal(data.contracts.some((row) => /jefferson county, ny/i.test(row.county)), false);
  assert.equal(data.contracts.some((row) => /allegan county/i.test(row.county)), false);
  assert.equal(data.contracts.some((row) => /otsego/i.test(row.county)), false);

  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  for (const slug of ["saruman-legal-ai", "first-chair", "acquittify", "sonix", "deliberately-ai"]) {
    const entry = byUrl.get(`https://defensestackhq.com/tools/${slug}/`);
    assert.ok(entry, slug);
    assert.equal(entry.lastModified, "2026-12-21");
  }
  assert.equal(byUrl.get("https://defensestackhq.com/county-prices/")?.lastModified, "2026-12-21");
  assert.equal(byUrl.get("https://defensestackhq.com/")?.lastModified, "2026-12-21");

  const page = readFileSync("app/county-prices/page.tsx", "utf8");
  assert.match(page, /Newest rows checked Dec 21, 2026/);
});

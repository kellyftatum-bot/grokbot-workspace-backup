import Link from "next/link";
import { CountyPriceBrowser } from "@/components/CountyPriceBrowser";
import { Newsletter } from "@/components/Newsletter";
import { CONTACT_EMAIL, contractStats, data } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/county-prices/")!;
export const metadata = pageMetadata(page);

export default function CountyPricesPage() {
  const stats = contractStats();
  return (
    <main id="content" className="page">
      <h1>What counties actually pay for defense AI</h1>
      <p>
        Public contract prices for AI and legal-tech tools bought by public defender offices. {stats.verified} of{" "}
        {stats.total} entries, covering {stats.toolCount} tools in {stats.categoryCount} categories, are verified
        against the county&apos;s own agenda, minutes or board document; the rest are clearly marked. Unknown dates and
        seat counts are shown as &quot;Not stated&quot;. Rows with caveats are flagged in red.
      </p>
      <CountyPriceBrowser rows={data.contracts} />
      <p className="muted">
        Newest rows checked Nov 30, 2026. Know of a public contract? <a href={`mailto:${CONTACT_EMAIL}`}>Send it to us</a> with a
        link to the record. The full file is also at <Link href="/county-prices.csv">/county-prices.csv</Link>.
      </p>
      <p className="muted">
        Axon per user per month, from verified records: North Carolina IDS about $70 (rate reported in commission
        minutes), Shasta County $100.06 Premier / $148.25 Premier Plus, Napa County $161 Premier Plus.
      </p>
      <Newsletter />
    </main>
  );
}

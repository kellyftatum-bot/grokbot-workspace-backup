import Link from "next/link";
import { ContractTable } from "@/components/ContractTable";
import { Newsletter } from "@/components/Newsletter";
import { categories, contractStats, data, PUBLIC_RECORD_NOTE, SITE_URL, toolsInCategory } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/")!;
export const metadata = pageMetadata(page);

export default function HomePage() {
  const stats = contractStats();
  const verified = data.contracts.filter((row) => row.ver);
  const spotlight = data.tools.find((tool) => tool.spotlight);
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DefenseStack",
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#org` },
  };

  return (
    <main id="content" className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <section className="hero">
        <h1>What counties actually pay for defense AI</h1>
        <p>
          Real public-defender contract prices, sourced from county agendas and board records. {stats.verified}{" "}
          verified against primary records.
        </p>
        <p className="warn">
          <b>{PUBLIC_RECORD_NOTE}</b>
        </p>
        <p>
          <a className="btn" href="#newsletter">
            Get new county contracts weekly (free)
          </a>{" "}
          <Link href="/calculator/">or check what your office should pay</Link>
        </p>
        <p className="muted">The price table scrolls sideways on small screens.</p>
        <ContractTable rows={verified} caption="Verified county contract prices" />
        <p>
          <Link href="/county-prices/">Full tracker, including unverified entries</Link>
          {" · "}
          <a href="/county-prices.csv">Download county prices CSV</a>
        </p>
      </section>
      <div className="card">
        <h2>New: What should my office pay?</h2>
        <p>
          Free calculator. Enter your office size and see what comparable counties paid, with every figure linked to
          its public record. <span className="tag">Made by DefenseStack</span>
        </p>
        <p>
          <Link className="btn" href="/calculator/">
            Open the calculator
          </Link>
        </p>
      </div>
      {spotlight ? (
        <div className="featbox">
          <h2>Spotlight</h2>
          <p className="tag">Sponsored</p>
          <p>
            <Link href={`/tools/${spotlight.slug}/`}>{spotlight.name}</Link>
          </p>
        </div>
      ) : null}
      <h2>Browse {data.tools.length} tools</h2>
      <p>
        <Link href="/tools/">Search and filter all tools</Link>
      </p>
      <div className="grid">
        {categories.map((category) => (
          <div className="card" key={category.slug}>
            <Link href={`/categories/${category.slug}/`}>{category.name}</Link>{" "}
            <span className="muted">({toolsInCategory(category.slug).length})</span>
          </div>
        ))}
      </div>
      <section>
        <h2>The DefenseStack weekly</h2>
        <p>New tools, price changes, and public county contracts, once a week. Free.</p>
        <Newsletter />
      </section>
    </main>
  );
}

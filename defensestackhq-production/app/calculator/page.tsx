import { Calculator } from "@/components/Calculator";
import { Newsletter } from "@/components/Newsletter";
import { CONTACT_EMAIL, data, honestLimits, SITE_URL } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/calculator/")!;
export const metadata = pageMetadata(page);

export default function CalculatorPage() {
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "What should my office pay?",
    description: page.description,
    url: `${SITE_URL}/calculator/`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    creator: { "@id": `${SITE_URL}/#org` },
  };
  return (
    <main id="content" className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <h1>What should my office pay?</h1>
      <p>
        <span className="tag">Made by DefenseStack</span> Free. No vendor pays to influence these results. Every figure
        comes from a public contract and links to its source.
      </p>
      <div className="warn">
        <b>Honest limits:</b> {honestLimits()}
      </div>
      <Calculator contracts={data.contracts} />
      <Newsletter />
      <p className="muted">
        Don&apos;t see your tool, or know of a public contract? Counties and defender offices:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>send it to us</a> with a link to the record and we&apos;ll add it.
      </p>
    </main>
  );
}

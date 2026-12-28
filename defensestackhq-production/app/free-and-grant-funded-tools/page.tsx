import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { CONTACT_EMAIL } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/free-and-grant-funded-tools/")!;
export const metadata = pageMetadata(page);

const programs = [
  {
    tool: "Longeye",
    slug: "longeye",
    category: "Body-cam/jail-call evidence review",
    summary:
      "Public Defense Grant: approved offices receive a $50,000 grant that covers a full year of the full Longeye platform, with no obligation. Longeye says it is open to public defender offices and legal-defense nonprofits, among others.",
    sourceLabel: "longeye.com/public-defense-grant",
    sourceUrl: "https://www.longeye.com/public-defense-grant",
    sourceKind: "vendor page",
    extra:
      "Eligibility and approval are decided by Longeye. Lancaster County, NE accepted this grant in Aug 2026 (C-26-0601).",
  },
  {
    tool: "FrameCounsel",
    slug: "framecounsel",
    category: "Public defender AI",
    summary:
      "Public Defender Pilot Program: qualified PD offices get 6 months of full access free, then $49 per seat per month. Offices with 8 or more seats are told to contact FrameCounsel about volume pricing.",
    sourceLabel: "framecounsel.com/pricing",
    sourceUrl: "https://framecounsel.com/pricing",
    sourceKind: "vendor page",
    extra: "",
  },
];

export default function FreeToolsPage() {
  return (
    <main id="content" className="page">
      <h1>Free and grant-funded AI tools for public defender offices</h1>
      <p>
        Some vendors listed on DefenseStack offer free access or grants to public defender offices. Each entry below
        links to the vendor&apos;s own page, where we read the terms. Vendor terms below were read Oct 30, 2026. Tool links were checked again Nov 9, 2026.
      </p>
      {programs.map((program) => (
        <article className="card" key={program.slug}>
          <h2>
            <Link href={`/tools/${program.slug}/`}>{program.tool}</Link>
          </h2>
          <p className="tag">{program.category}</p>
          <p>{program.summary}</p>
          <p>
            Source:{" "}
            <a href={program.sourceUrl} target="_blank" rel="nofollow noopener">
              {program.sourceLabel}
              <span className="vh"> (opens in a new tab)</span>
            </a>{" "}
            ({program.sourceKind}). {program.extra}
          </p>
        </article>
      ))}
      <p>
        Terms can change. Confirm eligibility and terms with the vendor before applying. No vendor paid to appear on
        this page. Nothing here is legal advice; check your ethics obligations, protective orders and vendor terms
        before using any tool with client data.
      </p>
      <p>
        Know of another free program or grant for a listed tool? <a href={`mailto:${CONTACT_EMAIL}`}>Send it to us</a>{" "}
        with a link to the source. See also <Link href="/county-prices/">what counties actually pay</Link> and the{" "}
        <Link href="/calculator/">calculator</Link>.
      </p>
      <Newsletter />
    </main>
  );
}

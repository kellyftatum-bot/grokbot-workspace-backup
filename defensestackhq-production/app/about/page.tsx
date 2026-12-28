import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { CONTACT_EMAIL } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/about/")!;
export const metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <main id="content" className="page">
      <h1>About DefenseStack</h1>
      <p>
        <b>DefenseStack shows what public defense offices actually pay for technology.</b>
      </p>
      <p>
        Public defenders are buying AI transcription, evidence review, legal research and case-management tools, often
        without knowing what a fair price is. Vendors know what every county pays; offices usually don&apos;t.
        DefenseStack closes that gap by publishing real contract prices from public records, alongside a directory of
        the tools themselves.
      </p>
      <h2>What we publish</h2>
      <ul>
        <li>
          <b>County prices.</b> Contract amounts, terms and seat counts for public defender technology, taken from
          county board agendas, resolutions and contract packets.
        </li>
        <li>
          <b>The tool directory.</b> AI and legal-tech tools used in criminal defense, organized by what they do.
        </li>
        <li>
          <b>The calculator.</b> Enter your office size and see what comparable counties paid.
        </li>
        <li>
          <b>The weekly newsletter.</b> New contracts, price changes and new tools, once a week, free.
        </li>
      </ul>
      <h2>How we verify</h2>
      <ul>
        <li>Every price entry links to the public record it comes from.</li>
        <li>
          An entry is marked <b>Verified</b> only after we have read the primary record (for example, the board
          resolution or agenda item) ourselves.
        </li>
        <li>
          Anything we could not confirm against a primary record is labeled <b>Unverified</b>.
        </li>
        <li>
          When a figure is ambiguous (for example, one contract amount that covers several agencies), we say so in a
          caveat next to the number rather than guessing.
        </li>
        <li>Vendor list prices are marked as vendor-published and are not treated as contract prices.</li>
      </ul>
      <h2>How paid placement works</h2>
      <p>
        Basic listings are free. Vendors can buy labeled Featured or Spotlight placement or newsletter sponsorship.
        Paid placement is always labeled &quot;Featured&quot; or &quot;Sponsored.&quot; No vendor can pay to influence
        our rankings, prices, sources or notes.
      </p>
      <p>
        If you think an entry is wrong, <a href={`mailto:${CONTACT_EMAIL}`}>tell us</a> and we will check the record
        and correct it.
      </p>
      <h2>Submit a contract</h2>
      <p>
        Know of a public defender technology contract we haven&apos;t listed? Send us the county, the vendor, and a
        link to the public record (agenda item, resolution, or contract). Public records requests and budget documents
        are welcome too. We will verify the record before anything is published.
      </p>
      <h2>Who runs DefenseStack</h2>
      <p>
        DefenseStack is published by <b>Jared X.</b>
      </p>
      <h2>Contact</h2>
      <p>
        Corrections, contract submissions and questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>
        Read the <Link href="/privacy/">privacy policy</Link>.
      </p>
      <Newsletter />
    </main>
  );
}

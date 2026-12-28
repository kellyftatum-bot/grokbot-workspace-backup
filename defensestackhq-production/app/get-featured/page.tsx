import { CONTACT_EMAIL } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/get-featured/")!;
export const metadata = pageMetadata(page);

const WAITLIST = `mailto:${CONTACT_EMAIL}?subject=Featured%20waitlist`;

export default function GetFeaturedPage() {
  return (
    <main id="content" className="page">
      <h1>Get featured on DefenseStack</h1>
      <p>
        Every tool relevant to criminal defense can be listed for free. Paid options put your tool in front of defense
        lawyers and public defenders.
      </p>
      <div className="pricing-grid">
        <article className="pc">
          <h2>Basic listing</h2>
          <p className="pr">Free</p>
          <ul>
            <li>Standard listing in the directory</li>
            <li>Claim and correct your listing</li>
          </ul>
          <a className="btn alt" href="#contact">
            Claim your listing
          </a>
        </article>
        <article className="pc hot">
          <h2>Featured</h2>
          <p className="pr">
            $49/mo
            <small>or $490/yr (2 months free)</small>
          </p>
          <ul>
            <li>Shown in a labeled Featured box at the top of your category</li>
            <li>&quot;Featured&quot; label</li>
            <li>Featured spots are limited. Waitlist open.</li>
          </ul>
          <a className="btn" href={WAITLIST}>
            Join the waitlist
          </a>
        </article>
        <article className="pc">
          <h2>Premium Spotlight</h2>
          <p className="pr">
            $99/mo
            <small>or $990/yr (2 months free)</small>
          </p>
          <ul>
            <li>Everything in Featured</li>
            <li>Homepage spotlight slot</li>
            <li>Mention in the newsletter</li>
            <li>Spots are limited. Waitlist open.</li>
          </ul>
          <a className="btn" href={WAITLIST}>
            Join the waitlist
          </a>
        </article>
        <article className="pc">
          <h2>Newsletter sponsorship</h2>
          <p className="pr">
            $75/issue
            <small>or $250 for 4 issues</small>
          </p>
          <ul>
            <li>Sponsor slot in the DefenseStack newsletter</li>
            <li>Clearly labeled &quot;Sponsored&quot;</li>
          </ul>
          <a className="btn" href="https://buy.stripe.com/fZuaEX584bFqdmA53p0x204">
            Buy 1 issue
          </a>
          <a className="btn alt" href="https://buy.stripe.com/8x228r7gcfVGfuI9jF0x205">
            Buy 4-issue pack
          </a>
        </article>
      </div>
      <section className="fo">
        <h2>Featured spots are limited. Waitlist open.</h2>
        <p>Featured placement is capped in each category. Join the waitlist and we&apos;ll email you when your category opens.</p>
        <p>
          <a className="btn" href={WAITLIST}>
            Join the waitlist
          </a>
        </p>
      </section>
      <h2>How paid placements work</h2>
      <p>
        Paid placement is always labeled &quot;Featured&quot; or &quot;Sponsored.&quot; No vendor can pay to influence
        our rankings, prices, sources or notes. Featured tools appear in a separate labeled box above the regular list,
        which stays in the same order.
      </p>
      <p>
        Prices in USD; sales tax added at checkout where applicable. Prefer an invoice? Invoices are available on
        request. <a href={`mailto:${CONTACT_EMAIL}`}>Contact us</a>.
      </p>
      <section id="contact">
        <h2>Contact</h2>
        <p>
          Questions, invoices, or custom sponsorships: email us. <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>
    </main>
  );
}

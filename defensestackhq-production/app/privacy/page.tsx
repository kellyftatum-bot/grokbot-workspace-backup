import { CONTACT_EMAIL } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/privacy/")!;
export const metadata = pageMetadata(page);

export default function PrivacyPage() {
  return (
    <main id="content" className="page">
      <h1>Privacy policy</h1>
      <p>Last updated October 20, 2026</p>
      <p>
        This page explains, in plain language, what information DefenseStack (defensestackhq.com) handles and why. Short
        version: we collect only what you give us, we use it to run the site and the newsletter, and we don&apos;t sell
        it.
      </p>
      <h2>Browsing the site</h2>
      <p>
        You can read DefenseStack without an account. We use Google Analytics to measure visits, such as which pages
        are read and roughly where visitors come from. Google Analytics sets cookies to do this; see{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">
          how Google uses this data
          <span className="vh"> (opens in a new tab)</span>
        </a>
        . We don&apos;t use advertising trackers. Affiliate links (see below) may lead to vendor sites that set their
        own cookies. The site is hosted on Cloudflare, which processes basic technical data (such as IP address,
        browser type and the pages requested) to deliver pages and protect the site from abuse. See{" "}
        <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">
          Cloudflare&apos;s privacy policy
          <span className="vh"> (opens in a new tab)</span>
        </a>
        .
      </p>
      <h2>Newsletter</h2>
      <p>
        If you sign up for the weekly newsletter, your email address goes to our newsletter provider, beehiiv, through
        a form embedded on our pages. We use it only to send the newsletter. beehiiv may record opens and clicks and
        may set cookies through its form. Every issue has an unsubscribe link, and you can unsubscribe anytime. See{" "}
        <a href="https://www.beehiiv.com/privacy" target="_blank" rel="noopener">
          beehiiv&apos;s privacy policy
          <span className="vh"> (opens in a new tab)</span>
        </a>
        .
      </p>
      <h2>Payments</h2>
      <p>
        Vendors who buy a listing or sponsorship pay through Stripe-hosted checkout pages. Stripe collects and
        processes card and billing details; we never see or store your full card number. We receive what we need to
        deliver the placement and keep records, such as your name, email, the tool name you enter, and what you
        bought. See{" "}
        <a href="https://stripe.com/privacy" target="_blank" rel="noopener">
          Stripe&apos;s privacy policy
          <span className="vh"> (opens in a new tab)</span>
        </a>
        .
      </p>
      <h2>Email</h2>
      <p>
        If you email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> (for questions, invoices,
        corrections or contract submissions), we keep your message and address to reply and to follow up on your
        request.
      </p>
      <h2>How we use and share information</h2>
      <p>
        We use information only to run the site, send the newsletter, deliver paid placements, answer messages and meet
        legal or tax obligations. We don&apos;t sell or rent personal information. We share it only with the service
        providers named above, or when the law requires it.
      </p>
      <h2>Your choices</h2>
      <p>
        You can unsubscribe from the newsletter anytime, and you can email us to ask what we hold about you or to have
        it corrected or deleted, subject to records we must keep (for example, for taxes).
      </p>
      <h2 id="affiliate-links">Affiliate links</h2>
      <p>
        Some tool links are affiliate links, and each one is labeled. When you click one, you leave DefenseStack and
        go to the vendor&apos;s site. The vendor or its affiliate program may set a cookie or use a referral code to
        credit us for the referral. That tracking happens on the vendor&apos;s site under its own privacy policy, not
        ours. DefenseStack doesn&apos;t receive your name, payment details or anything else you enter on the
        vendor&apos;s site. We may see referral totals and the commissions earned. Commissions never change our
        listings, rankings, prices or notes.
      </p>
      <h2>Public records</h2>
      <p>
        Contract prices on this site come from public government records. They describe agencies and vendors, not
        individual visitors.
      </p>
      <h2>Changes</h2>
      <p>If this policy changes, we will update this page and the date above.</p>
      <h2>Contact</h2>
      <p>
        Questions about privacy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </main>
  );
}

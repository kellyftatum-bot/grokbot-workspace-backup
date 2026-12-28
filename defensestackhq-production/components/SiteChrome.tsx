"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL, DATA_AS_OF } from "@/lib/data";
import { useCompareTools } from "./lists";

const NAV = [
  { href: "/tools/", label: "Tools" },
  { href: "/categories/", label: "Categories" },
  { href: "/county-prices/", label: "County prices" },
  { href: "/calculator/", label: "Calculator" },
  { href: "/get-featured/", label: "Get featured" },
  { href: "/about/", label: "About" },
];

function bare(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function Header() {
  const pathname = bare(usePathname() || "/");
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="bar">
        <div className="brand">
          <Link className="logo" href="/" aria-current={pathname === "/" ? "page" : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="" width={28} height={28} />
            DefenseStack
          </Link>
          <InstallButton />
        </div>
        <nav aria-label="Primary">
          {NAV.map((item) => {
            const current = pathname === bare(item.href) || (bare(item.href) !== "/" && pathname.startsWith(`${bare(item.href)}/`));
            return (
              <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function InstallButton() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(true);
  const [help, setHelp] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) {
      setShow(false);
      return;
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!show || installed) return null;

  async function onClick() {
    if (!promptEvent) {
      setHelp((value) => !value);
      return;
    }
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    setPromptEvent(null);
    if (choice.outcome === "accepted") setInstalled(true);
  }

  return (
    <div className="install">
      <button className="install-btn" type="button" onClick={onClick}>
        Download
      </button>
      {help ? (
        <p className="install-help" role="status">
          iPhone: tap Share, then Add to Home Screen. Android: open the browser menu and choose Install app or Add to
          Home screen. Once it is on your home screen it opens like an app and keeps a copy for offline use.
        </p>
      ) : null}
    </div>
  );
}

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function Banner() {
  return (
    <p className="banner">
      Data as of {DATA_AS_OF}. Prices change. Confirm with the source record.
    </p>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page legal">
        <h2>Legal & Disclosures</h2>
        <p>
          <b>Paid listings.</b> Basic listings are free. Vendors can pay for Featured or Spotlight placement or
          newsletter sponsorship. Paid placement is always labeled &quot;Featured&quot; or &quot;Sponsored.&quot; No
          vendor can pay to change our rankings, prices, sources or notes.
        </p>
        <p>
          <b>Affiliate links.</b> Some links on DefenseStack are affiliate links, including links to Sonix. If you
          sign up or buy through one, we may earn a commission at no extra cost to you. Affiliate links are always
          labeled &quot;Affiliate link&quot; where they appear, with a disclosure next to them. Commissions never
          affect which tools we list, how we rank or describe them, or the prices, sources and notes we publish.{" "}
          <Link href="/privacy/#affiliate-links">See how we handle this</Link>.
        </p>
        <p>
          <b>Accuracy; not legal advice.</b> Prices and features change. Confirm with the vendor and the source record
          before relying on them. Nothing on this site is legal advice or a recommendation for any matter. Check your
          ethics obligations, protective orders and vendor terms before using any tool with client data.
        </p>
        <p>
          <b>Trademarks.</b> Product and company names belong to their owners and are used only to identify them.
          Listing a product does not mean its owner endorses DefenseStack, or that DefenseStack endorses the product.
        </p>
        <p>
          <b>Privacy.</b> We collect only what you give us (such as your newsletter email address or payment details
          handled by our payment processor). We use it to run the site and the newsletter, and we don&apos;t sell it.
          Unsubscribe anytime. <Link href="/privacy/">Privacy policy</Link>.
        </p>
        <p>
          Follow DefenseStack:{" "}
          <a href="https://www.linkedin.com/company/defensestackhq" target="_blank" rel="noopener">
            LinkedIn
          </a>{" "}
          ·{" "}
          <a href="https://www.youtube.com/@defensestackhq" target="_blank" rel="noopener">
            YouTube
          </a>{" "}
          ·{" "}
          <a href="https://www.tiktok.com/@defensestackhq" target="_blank" rel="noopener">
            TikTok
          </a>
        </p>
        <p>
          Published by Jared X. · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> · <Link href="/about/">About</Link>{" "}
          · <Link href="/privacy/">Privacy</Link> · © 2026 DefenseStack
        </p>
      </div>
    </footer>
  );
}

export function CompareBar() {
  const selected = useCompareTools();
  if (!selected.length) return null;
  return (
    <div className="compare-bar">
      <div className="inner">
        <p style={{ margin: 0 }}>
          {selected.length} selected for comparison. Pick 2 to 4. No winner is declared.
        </p>
        <Link className="btn" href="/compare/">
          Open compare
        </Link>
      </div>
    </div>
  );
}

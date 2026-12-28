import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | DefenseStack" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="content" className="page">
      <h1>Page not found</h1>
      <p>That page is not on DefenseStack.</p>
      <p>
        <Link href="/">Home</Link>
        {" · "}
        <Link href="/tools/">Directory</Link>
      </p>
    </main>
  );
}

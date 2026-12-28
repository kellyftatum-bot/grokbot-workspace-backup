import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/thanks/")!;
export const metadata = pageMetadata(page);

export default function ThanksPage() {
  return (
    <main id="content" className="page">
      <h1>Thanks!</h1>
      <p>We&apos;ll set up your placement within 1 business day and email you to confirm details.</p>
      <p>
        Questions? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
      <p>
        <Link href="/">Back to DefenseStack</Link>
      </p>
    </main>
  );
}

import Link from "next/link";
import { Newsletter } from "@/components/Newsletter";
import { ToolsBrowser } from "@/components/ToolsBrowser";
import { data } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/tools/")!;
export const metadata = pageMetadata(page);

export default function ToolsPage() {
  return (
    <main id="content" className="page">
      <h1>All tools</h1>
      <p>
        <Link href="/free-and-grant-funded-tools/">Free and grant-funded tools for public defender offices</Link>
      </p>
      <ToolsBrowser tools={data.tools} />
      <Newsletter />
    </main>
  );
}

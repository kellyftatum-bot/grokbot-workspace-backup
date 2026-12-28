import { CompareView } from "@/components/CompareView";
import { Crumbs } from "@/components/Crumbs";
import { data } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/compare/")!;
export const metadata = pageMetadata(page);

export default function ComparePage() {
  return (
    <main id="content" className="page">
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Compare" }]} />
      <h1>Compare tools</h1>
      <CompareView tools={data.tools} />
    </main>
  );
}

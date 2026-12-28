import Link from "next/link";
import { categories, toolsInCategory } from "@/lib/data";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/categories/")!;
export const metadata = pageMetadata(page);

export default function CategoriesPage() {
  return (
    <main id="content" className="page">
      <h1>Categories</h1>
      <p>
        AI and legal-tech tools for public defenders and criminal defense lawyers, by category. Browse the tools
        defense offices actually buy: AI for public defenders, body cam footage review AI, jail call transcription
        software, criminal discovery software, legal research, and public defender case management software. Each
        category explains what the tools do, what to ask before you buy, and what counties have paid, linked to the
        public records on our County prices page. Prices change, so confirm with the vendor and the source record.
      </p>
      <div className="grid">
        {categories.map((category) => (
          <div className="card" key={category.slug}>
            <Link href={`/categories/${category.slug}/`}>{category.name}</Link>{" "}
            <span className="muted">({toolsInCategory(category.slug).length})</span>
          </div>
        ))}
      </div>
    </main>
  );
}

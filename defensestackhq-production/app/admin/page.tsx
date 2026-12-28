import { AdminReview } from "@/components/AdminReview";
import { pageMetadata, staticPages } from "@/lib/seo";

const page = staticPages.find((item) => item.path === "/admin/")!;
export const metadata = pageMetadata(page);

export default function AdminPage() {
  return (
    <main id="content" className="page">
      <h1>Review import</h1>
      <AdminReview />
    </main>
  );
}

import { notFound } from "next/navigation";
import { Crumbs } from "@/components/Crumbs";
import { ToolCard } from "@/components/ToolCard";
import { CONTACT_EMAIL, categoryBySlug, data, toolsInCategory } from "@/lib/data";
import { categoryDescription, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(data.intros).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  const intro = data.intros[slug];
  if (!category || !intro) notFound();
  return pageMetadata({
    title: `${category.name} | DefenseStack`,
    description: categoryDescription(slug),
    path: `/categories/${slug}/`,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  const intro = data.intros[slug];
  if (!category || !intro) notFound();
  const tools = toolsInCategory(slug);
  const featured = tools.filter((tool) => tool.featured);
  const rest = tools.filter((tool) => !tool.featured);
  const waitlist = intro.waitlist
    ? `mailto:${intro.waitlist}`
    : `mailto:${CONTACT_EMAIL}?subject=Featured%20waitlist`;

  return (
    <main id="content" className="page">
      <Crumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories/" },
          { label: category.name },
        ]}
      />
      <h1>{category.name}</h1>
      <section className="catintro" dangerouslySetInnerHTML={{ __html: intro.html }} />
      <p className="muted">
        <b>Featured spots are limited. Waitlist open.</b> <a href={waitlist}>Join the waitlist</a>
      </p>
      {featured.length ? (
        <div className="featbox">
          <h2>Featured</h2>
          <div className="grid">
            {featured.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      ) : null}
      <h2>All {category.name} tools</h2>
      <div className="grid">
        {rest.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </main>
  );
}

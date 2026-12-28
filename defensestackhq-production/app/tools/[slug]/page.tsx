import Link from "next/link";
import { notFound } from "next/navigation";
import { ContractTable } from "@/components/ContractTable";
import { Crumbs } from "@/components/Crumbs";
import { PricingSource } from "@/components/ToolCard";
import { categoryBySlug, contractsForTool, data, toolBySlug } from "@/lib/data";
import { pageMetadata, toolDescription } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return data.tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();
  return pageMetadata({
    title: `${tool.name} | DefenseStack`,
    description: toolDescription(tool),
    path: `/tools/${tool.slug}/`,
  });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();
  const category = categoryBySlug(tool.category);
  const contracts = contractsForTool(tool.slug);
  const sourceIsUrl = tool.pricingSource.includes("http");
  const href = tool.affiliateUrl ?? tool.url;

  return (
    <main id="content" className="page">
      <Crumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools/" },
          { label: tool.name },
        ]}
      />
      {category ? (
        <p>
          <Link href={`/categories/${category.slug}/`}>{category.name}</Link>
        </p>
      ) : null}
      <h1>{tool.name}</h1>
      <div className="card">
        {tool.affiliateUrl ? (
          <p className="warn">
            <b>Disclosure: DefenseStack earns a commission</b> if you sign up for Sonix through the link below, at no
            extra cost to you. It doesn&apos;t affect our listing, prices, sources or notes.{" "}
            <Link href="/privacy/#affiliate-links">Details</Link>
          </p>
        ) : null}
        <p>
          <b>Official site:</b>{" "}
          <a href={href} target="_blank" rel={tool.affiliateUrl ? "sponsored nofollow noopener" : "nofollow noopener"}>
            {tool.url}
            <span className="vh"> (opens in a new tab)</span>
          </a>{" "}
          {tool.affiliateUrl ? <span className="tag">Affiliate link</span> : null}
        </p>
        <p>
          <b>Public pricing:</b> {tool.publicPricing}
        </p>
        <PricingSource source={tool.pricingSource} />
        <p>
          <b>CJIS / confidentiality:</b> {tool.cjisNote}. Ask the vendor about CJIS compliance, data retention and
          whether your data trains models before uploading discovery.
        </p>
      </div>
      {sourceIsUrl ? (
        <p className="muted">Pricing and security notes read from the vendor&apos;s official pages. Last checked {tool.lastChecked}.</p>
      ) : (
        <p className="warn">Pricing not yet verified on the vendor&apos;s own site. Check the vendor site.</p>
      )}
      <p className="muted">Link check: {tool.urlStatus}</p>
      {contracts.length ? (
        <>
          <h2>County contracts</h2>
          <p className="muted">The price table scrolls sideways on small screens.</p>
          <ContractTable rows={contracts} caption={`${tool.name} county contracts`} />
        </>
      ) : null}
      <p className="muted">
        Are you {tool.name}? <Link href="/get-featured/">Claim or correct this listing</Link>.
      </p>
    </main>
  );
}

"use client";

import Link from "next/link";
import { categoryName, contractsForTool } from "@/lib/data";
import type { Tool } from "@/lib/types";
import { ContractTable } from "./ContractTable";
import { clearCompare, useCompareTools } from "./lists";
import { PricingSource } from "./ToolCard";

export function CompareView({ tools }: { tools: Tool[] }) {
  const selected = useCompareTools();
  const picked = selected.map((slug) => tools.find((tool) => tool.slug === slug)).filter((tool): tool is Tool => !!tool);

  return (
    <>
      <p>
        Side-by-side notes for the tools you picked. This is not a ranking and it does not name a winner. Save tools
        from the <Link href="/tools/">directory</Link> and choose Compare on 2 to 4 of them.
      </p>
      {picked.length < 2 ? (
        <div className="card">
          <p>Pick at least 2 tools. You have {picked.length} selected.</p>
        </div>
      ) : (
        <>
          <div className="tw">
            <table className="sheet">
              <caption className="vh">Side-by-side tool notes</caption>
              <thead>
                <tr>
                  <th scope="col">Field</th>
                  {picked.map((tool) => (
                    <th key={tool.slug} scope="col">
                      <Link href={`/tools/${tool.slug}/`}>{tool.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Category</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>{categoryName(tool.category)}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Public pricing</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>{tool.publicPricing}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Pricing source</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>
                      <PricingSource source={tool.pricingSource} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">CJIS / confidentiality</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>
                      {tool.cjisNote}
                      {tool.cjisStated ? (
                        <>
                          <br />
                          <span className="tag">CJIS stated</span>
                        </>
                      ) : null}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Last checked</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>{tool.lastChecked}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Link check</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>{tool.urlStatus}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Official site</th>
                  {picked.map((tool) => (
                    <td key={tool.slug}>
                      <a
                        href={tool.affiliateUrl ?? tool.url}
                        target="_blank"
                        rel={tool.affiliateUrl ? "sponsored nofollow noopener" : "nofollow noopener"}
                      >
                        {tool.url}
                        <span className="vh"> (opens in a new tab)</span>
                      </a>
                      {tool.affiliateUrl ? <span className="tag">Affiliate link</span> : null}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          {picked.map((tool) => {
            const rows = contractsForTool(tool.slug);
            if (!rows.length) return null;
            return (
              <section key={tool.slug}>
                <h2>{tool.name} county contracts</h2>
                <ContractTable rows={rows} caption={`${tool.name} county contracts`} />
              </section>
            );
          })}
          <p>
            <button className="btn alt" type="button" onClick={() => clearCompare()}>
              Clear selection
            </button>
          </p>
        </>
      )}
    </>
  );
}

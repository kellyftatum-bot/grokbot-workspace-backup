"use client";

import Link from "next/link";
import { useState } from "react";
import { categoryName, pricingLabel } from "@/lib/data";
import type { Tool } from "@/lib/types";
import { toggleCompare, toggleSaved, useCompareTools, useSavedTools } from "./lists";

export function ToolCard({ tool }: { tool: Tool }) {
  const saved = useSavedTools();
  const compare = useCompareTools();
  const [note, setNote] = useState<string | null>(null);
  const isSaved = saved.includes(tool.slug);
  const inCompare = compare.includes(tool.slug);

  return (
    <article className="card">
      <h2 className="card-title">
        <Link href={`/tools/${tool.slug}/`}>{tool.name}</Link>
      </h2>
      <span className="tag">{categoryName(tool.category)}</span>
      <p className="muted">{pricingLabel(tool)}</p>
      {tool.cjisStated ? <span className="tag">CJIS stated</span> : null}
      <div className="row-actions">
        <button className="icon-btn" type="button" aria-pressed={isSaved} onClick={() => toggleSaved(tool.slug)}>
          {isSaved ? "Saved" : "Save"}
        </button>
        <button
          className="icon-btn"
          type="button"
          aria-pressed={inCompare}
          onClick={() => setNote(toggleCompare(tool.slug))}
        >
          {inCompare ? "In compare" : "Compare"}
        </button>
      </div>
      {note ? <p className="note">{note}</p> : null}
    </article>
  );
}

export function PricingSource({ source }: { source: string }) {
  const parts = source
    .split(" ; ")
    .map((part) => part.trim())
    .filter(Boolean);
  if (!parts.length) return <p className="muted">Pricing source: none yet</p>;
  return (
    <p className="muted">
      Pricing source:{" "}
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {index > 0 ? " ; " : null}
          {part.startsWith("http") ? (
            <a href={part} target="_blank" rel="nofollow noopener">
              {part}
              <span className="vh"> (opens in a new tab)</span>
            </a>
          ) : (
            part
          )}
        </span>
      ))}
    </p>
  );
}

"use client";

import { useMemo, useState } from "react";
import { categories, categoryName, toolSearchText } from "@/lib/data";
import type { Tool } from "@/lib/types";
import { useSavedTools } from "./lists";
import { ToolCard } from "./ToolCard";

export function ToolsBrowser({ tools }: { tools: Tool[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [priced, setPriced] = useState(false);
  const [cjis, setCjis] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState("name");
  const saved = useSavedTools();

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tools
      .filter((tool) => {
        const matchesQuery = !needle || toolSearchText(tool).includes(needle);
        const matchesCategory = !category || tool.category === category;
        const matchesPrice = !priced || tool.hasPublicPrice;
        const matchesCjis = !cjis || tool.cjisStated;
        const matchesSaved = !savedOnly || saved.includes(tool.slug);
        return matchesQuery && matchesCategory && matchesPrice && matchesCjis && matchesSaved;
      })
      .slice()
      .sort((a, b) => {
        if (sort === "category") {
          const byCategory = categoryName(a.category).localeCompare(categoryName(b.category));
          if (byCategory) return byCategory;
        }
        if (sort === "checked") {
          const byChecked = b.lastChecked.localeCompare(a.lastChecked);
          if (byChecked) return byChecked;
        }
        return a.name.localeCompare(b.name);
      });
  }, [tools, query, category, priced, cjis, savedOnly, saved, sort]);

  return (
    <>
      <div className="card filters">
        <label>
          Search
          <input
            type="search"
            placeholder="Search tools, tasks, security..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories / tasks</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <input type="checkbox" checked={priced} onChange={(event) => setPriced(event.target.checked)} />
          Has public price
        </label>
        <label>
          <input type="checkbox" checked={cjis} onChange={(event) => setCjis(event.target.checked)} />
          CJIS stated
        </label>
        <label>
          <input type="checkbox" checked={savedOnly} onChange={(event) => setSavedOnly(event.target.checked)} />
          Saved
        </label>
        <label>
          Sort
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="name">Name</option>
            <option value="category">Category</option>
            <option value="checked">Last checked</option>
          </select>
        </label>
        <span className="muted">
          {visible.length} tool{visible.length === 1 ? "" : "s"}
        </span>
      </div>
      <div className="grid">
        {visible.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { contractCategories, PUBLIC_RECORD_NOTE } from "@/lib/data";
import { contractsToCsv } from "@/lib/csv";
import type { Contract } from "@/lib/types";
import { ContractTable } from "./ContractTable";
import { toggleAlert, useAlertCategories } from "./lists";

export function CountyPriceBrowser({ rows }: { rows: Contract[] }) {
  const [category, setCategory] = useState("");
  const alerts = useAlertCategories();
  const visible = useMemo(
    () => rows.filter((row) => !category || row.cat === category),
    [rows, category],
  );

  function downloadFiltered() {
    const blob = new Blob([contractsToCsv(visible)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "defensestack-county-prices.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <p className="warn">
        <b>{PUBLIC_RECORD_NOTE}</b> Each row links to the public record it came from. Anything not checked
        against that record is labeled Not primary-verified.
      </p>
      <p>
        <a href="/county-prices.csv">Download the full county-prices CSV</a>
        <span className="muted"> — source URL and verification status on every row.</span>
      </p>
      <div className="card filters">
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Category">
            <option value="">All categories</option>
            {contractCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <span className="muted">
          {visible.length} contracts
        </span>
        <button className="btn" type="button" onClick={downloadFiltered}>
          Download filtered CSV
        </button>
      </div>
      <p className="muted">The price table scrolls sideways on small screens.</p>
      <ContractTable rows={visible} caption="County contract prices" />
      <section className="card" aria-label="New-contract alerts">
        <h2>New-contract alerts</h2>
        <p>
          Alerts go out through the weekly newsletter first. Pick the contract categories you care about and
          we&apos;ll keep that preference on this device. Web push by category is not on yet.
        </p>
        <div className="filters">
          {contractCategories.map((item) => (
            <label key={item}>
              <input type="checkbox" checked={alerts.includes(item)} onChange={() => toggleAlert(item)} />
              {item}
            </label>
          ))}
        </div>
        {alerts.length ? (
          <p className="muted">
            Watching {alerts.length} categor{alerts.length === 1 ? "y" : "ies"} on this device.
          </p>
        ) : null}
      </section>
    </>
  );
}

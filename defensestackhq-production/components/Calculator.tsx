"use client";

import { useMemo, useState } from "react";
import { calculate } from "@/lib/calculator";
import { contractCategories, contractToolNames, money, PUBLIC_RECORD_NOTE, sourceUrls } from "@/lib/data";
import type { Contract } from "@/lib/types";
import { ExternalLink } from "./ExternalLink";

export function Calculator({ contracts }: { contracts: Contract[] }) {
  const [category, setCategory] = useState("");
  const [tool, setTool] = useState("");
  const [seats, setSeats] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const tools = useMemo(() => contractToolNames(), []);
  const seatCount = Number(seats) || 0;
  const result = useMemo(
    () => calculate(contracts, { category, tool, seats: seatCount, verifiedOnly }),
    [contracts, category, tool, seatCount, verifiedOnly],
  );

  return (
    <>
      <div className="card filters">
        <label>
          Category
          <select id="cc" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All</option>
            {contractCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Tool
          <select id="ct" value={tool} onChange={(event) => setTool(event.target.value)}>
            <option value="">All</option>
            {tools.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label htmlFor="cs">Attorneys / users in your office</label>
        <input
          id="cs"
          type="number"
          min={0}
          inputMode="numeric"
          value={seats}
          onChange={(event) => setSeats(event.target.value)}
        />
        <label>
          <input
            id="cv"
            type="checkbox"
            checked={verifiedOnly}
            onChange={(event) => setVerifiedOnly(event.target.checked)}
          />
          Verified only
        </label>
      </div>
      {result.empty ? (
        <div className="card">
          <p>
            No public contracts match yet. Know of one? <a href="mailto:defensestack@agentmail.to">Send it in</a>.
          </p>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>What comparable counties paid</h2>
            <p className="warn">
              <b>{PUBLIC_RECORD_NOTE}</b>
            </p>
            {result.comparableCount ? (
              <p>
                <b>Annual range:</b> {money(result.min)} to {money(result.max)} across {result.comparableCount}{" "}
                comparable contract{result.comparableCount > 1 ? "s" : ""} (median {money(result.median)}). Some are
                not-to-exceed caps or year-1 figures, not final spend.
              </p>
            ) : (
              <p className="muted">
                None of these contracts state a comparable one-year figure, so no annual range is shown.
              </p>
            )}
            {result.excludedCount > 0 ? (
              <p className="muted">
                {result.excludedCount} more matching contract{result.excludedCount > 1 ? "s are" : " is"} listed below
                but left out of the range (multi-year totals, increases, per-user rates or caveats).
              </p>
            ) : null}
            {result.perSeat.length ? (
              <>
                <p>
                  <b>Per-seat figures (where office size is stated):</b>
                </p>
                <ul>
                  {result.perSeat.map((row) => (
                    <li key={`${row.county}-${row.annual}-${row.seats}`}>
                      {money(row.perSeat)} per attorney/user per year: {row.county} ({row.seats} seats,{" "}
                      {money(row.annual)}). Source:{" "}
                      {sourceUrls(row.url).map((href, index) => (
                        <span key={href}>
                          {index > 0 ? "; " : null}
                          <ExternalLink href={href}>{index === 0 ? row.src : "Additional record"}</ExternalLink>
                        </span>
                      ))}{" "}
                      {row.ver ? <b>Verified</b> : <span className="warnt">Not primary-verified</span>}
                    </li>
                  ))}
                </ul>
                {result.extrapolation ? (
                  <p>
                    <b>
                      For {result.extrapolation.seats} attorney{result.extrapolation.seats > 1 ? "s" : ""}:
                    </b>{" "}
                    applying those per-seat rates gives roughly {money(result.extrapolation.lo * result.extrapolation.seats)}
                    {result.extrapolation.hi === result.extrapolation.lo
                      ? ""
                      : ` to ${money(result.extrapolation.hi * result.extrapolation.seats)}`}{" "}
                    a year. This is a simple extrapolation from only {result.extrapolation.points} data point
                    {result.extrapolation.points > 1 ? "s" : ""}; vendors often price site-wide, so your real quote may
                    differ.
                  </p>
                ) : null}
              </>
            ) : (
              <p className="muted">None of these contracts state office size, so no per-seat figure is available.</p>
            )}
          </div>
          <h2>{result.closest ? "Closest matches first" : "All matching contracts"}</h2>
          <p className="muted">The comparison table scrolls sideways on small screens.</p>
          <div className="tw">
            <table className="sheet">
              <caption className="vh">Comparable county contracts</caption>
              <thead>
                <tr>
                  <th scope="col">County</th>
                  <th scope="col">Tool / category</th>
                  <th scope="col">Per year</th>
                  <th scope="col">Office size</th>
                  <th scope="col">Contract amount / term</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((row) => (
                  <tr key={`${row.county}-${row.tool}-${row.url}-${row.amount}`}>
                    <td>{row.county}</td>
                    <td>
                      {row.tool}
                      <br />
                      <span className="muted">{row.cat}</span>
                    </td>
                    <td>
                      {row.annual === null ? <span className="muted">Not compared</span> : money(row.annual)}
                      <br />
                      <span className="muted">{row.note}</span>
                      {row.caveat ? (
                        <>
                          <br />
                          <span className="warnt">Caveat: {row.caveat}</span>
                        </>
                      ) : null}
                    </td>
                    <td>{row.seats ? `${row.seats} seats` : <span className="muted">Not stated</span>}</td>
                    <td>
                      {row.amount}
                      <br />
                      <span className="muted">{row.term}</span>
                    </td>
                    <td>
                      {sourceUrls(row.url).map((href, index) => (
                        <span key={href}>
                          {index > 0 ? "; " : null}
                          <ExternalLink href={href}>{index === 0 ? row.src : "Additional record"}</ExternalLink>
                        </span>
                      ))}{" "}
                      {row.ver ? <b>Verified</b> : <span className="warnt">Not primary-verified</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}

import { sourceUrls, verificationLabel } from "@/lib/data";
import type { Contract } from "@/lib/types";
import { ExternalLink } from "./ExternalLink";

export function ContractTable({ rows, caption }: { rows: Contract[]; caption: string }) {
  return (
    <div className="tw">
      <table className="sheet">
        <caption className="vh">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">County</th>
            <th scope="col">Tool</th>
            <th scope="col">Category</th>
            <th scope="col">Amount</th>
            <th scope="col">Term / scope</th>
            <th scope="col">Seats</th>
            <th scope="col">Date</th>
            <th scope="col">Source</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.county}-${row.tool}-${row.url}-${row.amount}`}>
              <td>{row.county}</td>
              <td>{row.tool}</td>
              <td>{row.cat}</td>
              <td>
                {row.amount}
                {row.caveat ? (
                  <>
                    <br />
                    <span className="warnt">Caveat: {row.caveat}</span>
                  </>
                ) : null}
              </td>
              <td>{row.term}</td>
              <td>{row.seatsText}</td>
              <td>{row.date}</td>
              <td>
                {sourceUrls(row.url).map((href, index) => (
                  <span key={href}>
                    {index > 0 ? "; " : null}
                    <ExternalLink href={href}>{index === 0 ? row.src : "Additional record"}</ExternalLink>
                  </span>
                ))}
              </td>
              <td>
                {row.ver ? (
                  <b>{verificationLabel(true)}</b>
                ) : (
                  <span className="warnt">{verificationLabel(false)}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

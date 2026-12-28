import { useEffect, useState } from "react";
import { addCompany, listCompanies, type YardCompany } from "@/lib/companies.functions";

const SITES = [
  { name: "Defense Stack", host: "defensestackhq.com" },
  { name: "Alder Chart", host: "alderchart.com" },
  { name: "PatchWork", host: "patchworkhelp.com" },
];

export function CompanyHost({ onOpen }: { onOpen: (company: YardCompany) => void }) {
  const [companies, setCompanies] = useState<Array<YardCompany & { slips: number; rentals: number; people: number }>>([]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  function load() {
    return listCompanies().then((result) => setCompanies(result.companies));
  }

  useEffect(() => {
    void load().catch((error: unknown) => setNote(error instanceof Error ? error.message : "Couldn't load companies."));
  }, []);

  async function create() {
    setBusy(true);
    setNote("");
    try {
      const created = await addCompany({ data: { name } });
      setName("");
      await load();
      onOpen(created);
    } catch (error) {
      setNote(error instanceof Error ? error.message : "Couldn't add that company.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-paper">
      <header className="bg-steel text-cream">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <p className="font-display text-sm tracking-widest text-orange">THE YARD</p>
          <h1 className="font-display text-5xl leading-none tracking-wide">Companies</h1>
          <p className="mt-2 max-w-md text-sm text-cream/80">Your sites, then each yard desk. A yard's slips stay inside that company.</p>
        </div>
      </header>
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-5">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Sites</p>
        {SITES.map((site) => (
          <a
            key={site.host}
            href={`https://${site.host}`}
            className="flex items-center justify-between gap-3 border border-line bg-card px-4 py-4"
          >
            <div>
              <p className="font-display text-3xl leading-none tracking-wide">{site.name}</p>
              <p className="mt-1 text-sm text-muted">{site.host}</p>
            </div>
            <span className="font-semibold text-orange">Open</span>
          </a>
        ))}
        <p className="mt-4 text-xs font-semibold tracking-widest text-muted uppercase">Yard desks</p>
        <form
          className="flex flex-col gap-2 border border-line bg-card p-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            void create();
          }}
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Company name"
            className="h-11 flex-1 rounded-md border border-line bg-paper px-3"
          />
          <button type="submit" disabled={busy || name.trim().length < 2} className="h-11 bg-orange px-4 font-semibold text-cream disabled:opacity-60">
            Add company
          </button>
        </form>
        {note ? <p className="text-sm">{note}</p> : null}
        {companies.map((company) => (
          <button
            key={company.id}
            type="button"
            onClick={() => onOpen(company)}
            className="flex items-center justify-between gap-3 border border-line bg-card px-4 py-4 text-left"
          >
            <div>
              <p className="font-display text-sm tracking-widest text-orange">{company.name.toUpperCase()}</p>
              <p className="font-display text-3xl leading-none tracking-wide">The Yard</p>
              <p className="mt-1 text-sm text-muted">
                {company.slips} slips · {company.rentals} rentals · {company.people} logins
                {company.fastfield ? " · FastField" : ""}
              </p>
            </div>
            <span className="font-semibold text-orange">Open</span>
          </button>
        ))}
      </div>
    </main>
  );
}

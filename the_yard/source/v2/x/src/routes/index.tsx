import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CompanyHost } from "@/components/company-host";
import { YardDesk } from "@/components/yard-desk";
import { deskAtHost, type YardCompany } from "@/lib/companies.functions";
import { RedirectToSignIn, SignInGate, UserButton } from "@/lib/auth/gates";
import { claimOwner, whoAmI, yardHasOwner, type YardSeat } from "@/lib/people.functions";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <SignInGate fallback={<RedirectToSignIn />}>
      <GatedDesk />
    </SignInGate>
  );
}

function GatedDesk() {
  const [seat, setSeat] = useState<YardSeat | null | undefined>(undefined);
  const [hasOwner, setHasOwner] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let stop = false;
    Promise.all([whoAmI(), yardHasOwner()])
      .then(([me, yard]) => {
        if (stop) return;
        setSeat(me);
        setHasOwner(yard.hasOwner);
      })
      .catch((caught: unknown) => {
        if (stop) return;
        setError(caught instanceof Error ? caught.message : "Couldn't check this login.");
        setSeat(null);
        setHasOwner(null);
      });
    return () => {
      stop = true;
    };
  }, []);

  const claiming = useRef(false);

  useEffect(() => {
    if (seat !== null || hasOwner !== false || claiming.current) return;
    claiming.current = true;
    void claimOwner()
      .then(() => whoAmI())
      .then((me) => {
        setSeat(me);
        setHasOwner(true);
      })
      .catch((caught: unknown) => {
        claiming.current = false;
        setError(caught instanceof Error ? caught.message : "Couldn't make this the dev login.");
      });
  }, [seat, hasOwner]);

  if (seat === undefined && !error) {
    return <main className="grid min-h-screen place-items-center text-muted">Opening the yard…</main>;
  }

  if (!seat) {
    return (
      <main className="grid min-h-screen place-items-center bg-paper px-4">
        <div className="w-full max-w-md">
          <p className="font-display text-sm tracking-widest text-orange">THE YARD</p>
          <h1 className="font-display text-5xl leading-none tracking-wide">The Yard</h1>
          <p className="mt-3 text-sm">
            {hasOwner
              ? "This login isn't on the yard. The dev login or a manager login has to add you."
              : "The first login is the dev login. It controls everything."}
          </p>
          {error ? <p className="mt-2 text-sm text-orange">{error}</p> : null}
          <div className="mt-4 flex items-center gap-3">
            {!hasOwner ? (
              <button
                type="button"
                className="h-11 bg-orange px-4 font-semibold text-cream"
                onClick={() => {
                  setError("");
                  void claimOwner()
                    .then(() => whoAmI())
                    .then((me) => {
                      if (!me) throw new Error("The dev login did not stick. Try again.");
                      setSeat(me);
                      setHasOwner(true);
                    })
                    .catch((caught: unknown) =>
                      setError(caught instanceof Error ? caught.message : "Couldn't make this the dev login."),
                    );
                }}
              >
                Make this the dev login
              </button>
            ) : null}
            <UserButton />
          </div>
        </div>
      </main>
    );
  }

  return <DeskFor seat={seat} />;
}

function DeskFor({ seat }: { seat: YardSeat }) {
  const host = typeof window === "undefined" ? "" : window.location.hostname.toLowerCase().replace(/^www\./, "").split(":")[0];
  const looksLikeDoor = host !== "" && host !== "theyardnow.com" && host !== "localhost" && !host.endsWith("grok.me") && !host.endsWith("grok-sandbox.com");
  const [doorCompany, setDoorCompany] = useState<YardCompany | null>(null);
  const [doorReady, setDoorReady] = useState(!looksLikeDoor);
  const [company, setCompany] = useState<YardCompany | null>(null);

  useEffect(() => {
    if (!looksLikeDoor) return;
    let stop = false;
    void deskAtHost({ data: { host } })
      .then((result) => {
        if (!stop) setDoorCompany(result.company);
      })
      .finally(() => {
        if (!stop) setDoorReady(true);
      });
    return () => {
      stop = true;
    };
  }, [host, looksLikeDoor]);

  useEffect(() => {
    if (doorCompany || seat.role !== "dev") return;
    try {
      const saved = localStorage.getItem("yard-company");
      if (!saved) return;
      const parsed = JSON.parse(saved) as YardCompany;
      if (parsed?.id && parsed?.name) setCompany(parsed);
    } catch {
      localStorage.removeItem("yard-company");
    }
  }, [seat.role, doorCompany]);

  if (!doorReady) {
    return <main className="grid min-h-screen place-items-center text-muted">Opening the yard…</main>;
  }

  if (doorCompany && seat.role !== "dev" && seat.companyId && seat.companyId !== doorCompany.id) {
    return (
      <main className="grid min-h-screen place-items-center px-4 text-center">
        <p>This address is {doorCompany.name}. Use that company's login, or open theyardnow.com.</p>
      </main>
    );
  }

  if (!doorCompany && seat.role === "dev" && !company) {
    return (
      <CompanyHost
        onOpen={(next) => {
          localStorage.setItem("yard-company", JSON.stringify(next));
          setCompany(next);
        }}
      />
    );
  }

  const open = doorCompany
    ?? (seat.role === "dev"
      ? company
      : { id: seat.companyId, name: seat.companyName || "Company", fastfield: seat.fastfield, domain: "" });

  if (!open?.id) {
    return (
      <main className="grid min-h-screen place-items-center px-4 text-center">
        <p>This login isn't assigned to a company. The dev login has to add it to one.</p>
      </main>
    );
  }

  return (
    <YardDesk
      seat={seat}
      company={open}
      onCompanies={!doorCompany && seat.role === "dev" ? () => {
        localStorage.removeItem("yard-company");
        setCompany(null);
      } : undefined}
    />
  );
}

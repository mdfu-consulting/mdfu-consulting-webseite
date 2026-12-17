import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "In der Schweiz Unternehmen gründen",
  description:
    "Politische Stabilität, Steuervorteile und guter Bankzugang machen die Schweiz attraktiv. Wir übernehmen Handelsregister, Kontoeröffnung und steuerliche Erstberatung.",
  alternates: { canonical: "/leistungen/firmengruendungen/firmengruendungen-schweiz" },
};

export default function Page() {
  return (
    <div className="mdfu">
      {" "}
      <section className="hero">
        {" "}
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
          {" "}
          <div className="stack" style={{ flex: "1 1 560px", minWidth: "0" }}>
            {" "}
            <nav className="crumb" aria-label="Brotkrumen">
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Firmengründungen</span>{" "}
              <span aria-hidden="true">/</span> <span>Gründen in der Schweiz</span>
            </nav>{" "}
            <p className="eyebrow">Firmengründungen</p> <h1 className="h1">In der Schweiz Unternehmen gründen</h1>{" "}
            <p className="lead">
              Politische Stabilität, Steuervorteile und guter Bankzugang machen die Schweiz attraktiv. Wir übernehmen
              Handelsregister, Kontoeröffnung und steuerliche Erstberatung.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <Link className="btn btn-l" href="/leistungen/sofortgruendung">
                Jetzt gründen
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link className="btn btn-lo" href="/kostenloses-erstgespraech">
                Kostenloses Erstgespräch
              </Link>
            </div>{" "}
          </div>{" "}
          <div style={{ flex: "0 1 360px", minWidth: "0" }}>
            <div style={{ border: "1px solid #34376b", borderBottom: "0" }}>
              <div
                style={{
                  padding: "20px 24px",
                  borderBottom: "1px solid #34376b",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span className="num" style={{ color: "#ffffff", fontSize: "40px" }}>
                  CHF 20.000
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>GmbH</span>
              </div>
              <div
                style={{
                  padding: "20px 24px",
                  borderBottom: "1px solid #34376b",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span className="num" style={{ color: "#ffffff", fontSize: "40px" }}>
                  CHF 100.000
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>AG</span>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Rechtsformen</p>
            <h2 className="h2">Rechtsformen in der Schweiz</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">GmbH</h3>
              <p className="p">
                Für kleine und mittlere Unternehmen. CHF 20.000 Stammkapital, voll einzuzahlen. Gesellschafter stehen
                namentlich im Register.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">AG</h3>
              <p className="p">
                Für größere Firmen und Holdings. CHF 100.000 Grundkapital, davon mindestens CHF 50.000 bei Gründung.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">Domizil</h3>
              <p className="p">
                Ohne Schweizer Wohnsitz brauchen Sie einen lokalen Domizilträger – wir vermitteln ihn.
              </p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Gut zu wissen</p>
            <h2 className="h2">Unser Service</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Handelsregister</h3>
              <p className="p">Eintragung aus einer Hand.</p>
            </div>
            <div className="card">
              <h3 className="h3">Bankkonto</h3>
              <p className="p">Kontoeröffnung bei Schweizer Banken.</p>
            </div>
            <div className="card">
              <h3 className="h3">Steuern</h3>
              <p className="p">Steuerliche Erstberatung inklusive.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

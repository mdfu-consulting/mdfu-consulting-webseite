import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "In Österreich Unternehmen gründen",
  description:
    "Das österreichische Firmenbuch hat eigene Formvorschriften. Wir koordinieren Ihre Gründung mit Partnerberatern in Wien.",
  alternates: { canonical: "/leistungen/firmengruendungen/firmengruendungen-oesterreich" },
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
              <span aria-hidden="true">/</span> <span>Gründen in Österreich</span>
            </nav>{" "}
            <p className="eyebrow">Firmengründungen</p> <h1 className="h1">In Österreich Unternehmen gründen</h1>{" "}
            <p className="lead">
              Das österreichische Firmenbuch hat eigene Formvorschriften. Wir koordinieren Ihre Gründung mit
              Partnerberatern in Wien.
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
                  35.000 €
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
                  10.000 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>FlexKapG</span>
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
                  70.000 €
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
            <h2 className="h2">Rechtsformen in Österreich</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">GmbH</h3>
              <p className="p">
                Die häufigste Form. 35.000 € Stammkapital, davon mindestens 17.500 € bei Gründung. Eintrag im
                Firmenbuch.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">FlexKapG</h3>
              <p className="p">
                Seit Mitte 2024 möglich. Ab 10.000 € Kapital, erlaubt u. a. Anteile mit unterschiedlichen Stimmrechten.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">AG</h3>
              <p className="p">Mindestens 70.000 € Grundkapital – für größere Investorenkreise.</p>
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
            <h2 className="h2">Lokal begleitet</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Partner in Wien</h3>
              <p className="p">Steuerberater und Notare vor Ort.</p>
            </div>
            <div className="card">
              <h3 className="h3">Firmenbuch</h3>
              <p className="p">Wir achten auf die österreichischen Formvorschriften.</p>
            </div>
            <div className="card">
              <h3 className="h3">Strategisch wählen</h3>
              <p className="p">Die Rechtsform ist später schwer zu ändern.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

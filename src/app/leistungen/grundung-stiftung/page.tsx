import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Gründung Stiftung",
  description:
    "Wir gründen Stiftungen digital und rechtskonform in Deutschland, Österreich, der Schweiz und weiteren Ländern – gemeinsam mit lokalen Partnern.",
  alternates: { canonical: "/leistungen/grundung-stiftung" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Steuerberatung</span>{" "}
              <span aria-hidden="true">/</span> <span>Gründung Stiftung</span>
            </nav>{" "}
            <p className="eyebrow">Gründung Stiftung</p>{" "}
            <h1 className="h1">Die Zukunft Ihrer Familie und Ihres Lebenswerks sichern</h1>{" "}
            <p className="lead">
              Wir gründen Stiftungen digital und rechtskonform in Deutschland, Österreich, der Schweiz und weiteren
              Ländern – gemeinsam mit lokalen Partnern.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <Link className="btn btn-l" href="/kostenloses-erstgespraech">
                Jetzt Stiftung gründen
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
              <a className="btn btn-lo" href="#preise">
                {"Preise & Pakete"}
              </a>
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
                  bis 40 %
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Optimierung der Besteuerung</span>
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
                  ab 500.000 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Vermögen sinnvoll</span>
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
            <p className="eyebrow">Vorteile</p>
            <h2 className="h2">Warum eine Stiftung?</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Vermögensschutz</h3>
              <p className="p">Vermögen bleibt über Generationen gebunden.</p>
            </div>
            <div className="card">
              <h3 className="h3">Nachfolge</h3>
              <p className="p">Ideal, um ein Unternehmen dauerhaft zu sichern.</p>
            </div>
            <div className="card">
              <h3 className="h3">Keine Gesellschafter</h3>
              <p className="p">Anders als GmbH oder Holding gehört die Stiftung sich selbst.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Der Ablauf</p>
            <h2 className="h2">So läuft es ab</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="step">
              <span className="n">SCHRITT 1</span>
              <h3 className="h3">Fragebogen</h3>
              <p className="p">Ihre Ziele und Ihr Vermögen im Überblick.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Strategiegespräch</h3>
              <p className="p">Kostenlos und unverbindlich.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">{"Jurisdiktion & Angebot"}</h3>
              <p className="p">Wir wählen Land und Stiftungsart und erstellen Ihr Angebot.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

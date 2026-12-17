import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Gründung Holding",
  description:
    "Eine Muttergesellschaft hält die Anteile Ihrer operativen Firmen. Das senkt die Steuerlast, trennt Risiken und macht Sie flexibler.",
  alternates: { canonical: "/leistungen/gruendung-holding" },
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
              <span aria-hidden="true">/</span> <span>Gründung Holding</span>
            </nav>{" "}
            <p className="eyebrow">Gründung Holding</p>{" "}
            <h1 className="h1">Steuerlich attraktive Holding-Modelle in Deutschland</h1>{" "}
            <p className="lead">
              Eine Muttergesellschaft hält die Anteile Ihrer operativen Firmen. Das senkt die Steuerlast, trennt Risiken
              und macht Sie flexibler.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <Link className="btn btn-l" href="/kostenloses-erstgespraech">
                Jetzt Holding gründen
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
                  ca. 95 %
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>steuerfreie Dividenden</span>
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
                  ca. 1,5 %
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>effektive Steuerlast</span>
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
                  3–7
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Werktage Gründungszeit</span>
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
            <p className="eyebrow">Holding-Arten</p>
            <h2 className="h2">Welche Holding passt zu Ihnen?</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Management-Holding</h3>
              <p className="p">Steuert die Töchter strategisch – sinnvoll ab etwa 500.000 € Jahresumsatz.</p>
            </div>
            <div className="card">
              <h3 className="h3">Operative Holding</h3>
              <p className="p">Ist selbst geschäftlich tätig und hält zusätzlich Beteiligungen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Organisatorische Holding</h3>
              <p className="p">Bündelt Verwaltung und zentrale Funktionen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Vermögensverwaltende Holding</h3>
              <p className="p">Verwaltet Beteiligungen, Immobilien und Kapital.</p>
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
              <p className="p">Kurz Ihre Struktur und Ziele beschreiben.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Strategiegespräch</h3>
              <p className="p">Kostenlos klären wir das passende Modell.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Gründung</h3>
              <p className="p">Nach dem Angebot steht Ihre Holding in 3–7 Werktagen.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

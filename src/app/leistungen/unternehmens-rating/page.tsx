import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Unternehmens-Rating",
  description:
    "Deutsche Wirtschaftsprüfer und Steuerberater analysieren Ihr Unternehmen im Detail. Ein neutrales Rating schafft eine faire Preisbasis und beschleunigt Kauf, Verkauf und Nachfolge.",
  alternates: { canonical: "/leistungen/unternehmens-rating" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/unternehmensboerse">Betriebsbörse</Link> <span aria-hidden="true">/</span>{" "}
              <span>Unternehmens-Rating</span>
            </nav>{" "}
            <p className="eyebrow">Unternehmens-Rating</p>{" "}
            <h1 className="h1">Was ist Ihr Unternehmen wirklich wert?</h1>{" "}
            <p className="lead">
              Deutsche Wirtschaftsprüfer und Steuerberater analysieren Ihr Unternehmen im Detail. Ein neutrales Rating
              schafft eine faire Preisbasis und beschleunigt Kauf, Verkauf und Nachfolge.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <Link className="btn btn-l" href="/kostenloses-erstgespraech">
                Kostenloses Erstgespräch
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
                  bis 4 Mon.
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>schneller einen Nachfolger finden</span>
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
            <p className="eyebrow">Bewertungsverfahren</p>
            <h2 className="h2">Die passende Methode für jeden Anlass</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Multiplikatorverfahren</h3>
              <p className="p">Schnelle Einordnung über Branchenkennzahlen.</p>
            </div>
            <div className="card">
              <h3 className="h3">IDW S1</h3>
              <p className="p">Der Standard für die Ermittlung des Unternehmenswerts.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"IDW S6 & S11"}</h3>
              <p className="p">Sanierungskonzepte und Beurteilung der Insolvenzreife.</p>
            </div>
            <div className="card">
              <h3 className="h3">IDW S8</h3>
              <p className="p">Fairness Opinion für Transaktionen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Verkehrswertgutachten</h3>
              <p className="p">Bewertung von Immobilien und Vermögenswerten.</p>
            </div>
            <div className="card">
              <h3 className="h3">AWH-Verfahren</h3>
              <p className="p">Speziell für Handwerksbetriebe.</p>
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
              <p className="p">Eckdaten zu Unternehmen, Branche und Anlass.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Strategiegespräch</h3>
              <p className="p">Wir wählen gemeinsam das passende Verfahren.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Durchführung</h3>
              <p className="p">Die Prüfer erstellen Ihr Rating und erläutern das Ergebnis.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="preise">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Preise</p>
            <h2 className="h2">{"Preise & Pakete"}</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="price">
              {" "}
              <h3 className="h3">Basic</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">0 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Erste Einordnung des Werts.
              </p>{" "}
              <ul className="check">
                <li>Ohne Beteiligungen</li>
                <li>Ohne Immobilien</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">2.499 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Vollständige Bewertung.
              </p>{" "}
              <ul className="check">
                <li>Inklusive Beteiligungen</li>
                <li>Inklusive Immobilien</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">4.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Für komplexe Unternehmen.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Immaterielle Vermögenswerte</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

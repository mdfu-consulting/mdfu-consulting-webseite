import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Wegzugsbesteuerung & DBA",
  description:
    "Seit dem 1. Januar 2025 gilt eine verschärfte Wegzugsbesteuerung. Mit der richtigen Planung und den passenden Doppelbesteuerungsabkommen senken Sie Ihre Steuerlast.",
  alternates: { canonical: "/leistungen/wegzugsbesteuerung-dba" },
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
              <span aria-hidden="true">/</span> <span>{"Wegzugsbesteuerung & DBA"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Wegzugsbesteuerung & DBA"}</p>{" "}
            <h1 className="h1">Auswandern, ohne doppelt zu zahlen</h1>{" "}
            <p className="lead">
              Seit dem 1. Januar 2025 gilt eine verschärfte Wegzugsbesteuerung. Mit der richtigen Planung und den
              passenden Doppelbesteuerungsabkommen senken Sie Ihre Steuerlast.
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
        </div>{" "}
      </section>{" "}
      <section className="">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Worauf es ankommt</p>
            <h2 className="h2">Die wichtigsten Punkte</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Verschärfte Regeln</h3>
              <p className="p">Eine Änderung im Investmentsteuergesetz erhöht seit 2025 die Last für Auswanderer.</p>
            </div>
            <div className="card">
              <h3 className="h3">Doppelbesteuerungsabkommen</h3>
              <p className="p">Freistellungs- oder Anrechnungsmethode können Steuern deutlich senken.</p>
            </div>
            <div className="card">
              <h3 className="h3">Betriebsverlagerung</h3>
              <p className="p">Wer den ganzen Betrieb verlegt, muss auch das Außensteuergesetz beachten.</p>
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
              <h3 className="h3">Situationsanalyse</h3>
              <p className="p">Wir prüfen Ihre Vermögenswerte und Ihr Zielland vertraulich.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Kostenloses Strategiegespräch</h3>
              <p className="p">
                Unverbindlich und persönlich oder per Video: Wir schätzen Ihre Lage ein und nennen Vorgehen, Kosten und
                Dauer.
              </p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Start der Umsetzung</h3>
              <p className="p">Wir bereiten Ihre Redomizilierung vor und führen sie durch.</p>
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
            <div className="price hl">
              {" "}
              <h3 className="h3">Basispaket</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">1.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Für überschaubare Vermögenswerte.
              </p>{" "}
              <ul className="check">
                <li>Analyse der Wegzugssituation</li>
                <li>DBA-Prüfung</li>
                <li>Handlungsempfehlung</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Flexpaket</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">199 €</span>
                <span className="per">pro Stunde</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Für größere Projekte.
              </p>{" "}
              <ul className="check">
                <li>Individuelle Beratung</li>
                <li>Abrechnung nach Aufwand</li>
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

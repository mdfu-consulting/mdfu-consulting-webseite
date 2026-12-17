import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Gesellschafter-Suche",
  description:
    "Ein treuhänderischer Gesellschafter hält Ihre Anteile – vorübergehend oder dauerhaft. So bleibt im Handelsregister verborgen, wer hinter Ihrem Unternehmen steht.",
  alternates: { canonical: "/leistungen/gesellschafter-suche" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>{"Unternehmens- & IT-Beratung"}</span>{" "}
              <span aria-hidden="true">/</span> <span>Gesellschafter-Suche</span>
            </nav>{" "}
            <p className="eyebrow">Gesellschafter-Suche</p> <h1 className="h1">Diskretion für Ihre GmbH oder UG</h1>{" "}
            <p className="lead">
              Ein treuhänderischer Gesellschafter hält Ihre Anteile – vorübergehend oder dauerhaft. So bleibt im
              Handelsregister verborgen, wer hinter Ihrem Unternehmen steht.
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
            <p className="eyebrow">Typische Gründe</p>
            <h2 className="h2">Wann ein Treuhand-Gesellschafter sinnvoll ist</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Diskretion</h3>
              <p className="p">Wettbewerber sollen nicht im Register sehen, wer beteiligt ist.</p>
            </div>
            <div className="card">
              <h3 className="h3">Markteintritt</h3>
              <p className="p">Ein neuer Markt soll ohne bekannten Namen erschlossen werden.</p>
            </div>
            <div className="card">
              <h3 className="h3">Image</h3>
              <p className="p">Ihr Name soll nicht mit einem Projekt verbunden werden.</p>
            </div>
            <div className="card">
              <h3 className="h3">Umstrukturierung</h3>
              <p className="p">Anteile sollen übergangsweise gehalten werden.</p>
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
              <p className="p">Fragebogen zu Ihrer Situation, besprochen mit Anwälten und Steuerberatern.</p>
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
              <p className="p">
                Nach dem Angebot mit Fertigstellungsdatum erhalten Sie Vorschläge – oft am selben Tag.
              </p>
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
          <div className="grid">
            <div className="price">
              {" "}
              <h3 className="h3">Paket A</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">8.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Gesellschafter aus dem Nicht-EU-Ausland.
              </p>{" "}
              <ul className="check">
                <li>Treuhändische Anteilsübernahme</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Paket B</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">14.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Gesellschafter aus dem Nicht-EU-Ausland.
              </p>{" "}
              <ul className="check">
                <li>Treuhändische Anteilsübernahme</li>
                <li>Domizilierungspaket</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Paket C</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">16.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Gesellschafter aus dem Nicht-EU-Ausland.
              </p>{" "}
              <ul className="check">
                <li>Treuhändische Anteilsübernahme</li>
                <li>Erweitertes Domizilierungspaket</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Paket D</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">21.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Gesellschafter aus dem EU-Ausland.
              </p>{" "}
              <ul className="check">
                <li>Treuhändische Anteilsübernahme</li>
                <li>Domizilierungspaket</li>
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

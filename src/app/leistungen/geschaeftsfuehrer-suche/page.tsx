import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Geschäftsführer-Suche",
  description:
    "Wir vermitteln diskret Interims- und Treuhandgeschäftsführer – meist innerhalb weniger Tage. Auf Wunsch übernimmt der Geschäftsführer eine bestehende GmbH oder gründet eine neue, inklusive Notar, Register und Konto.",
  alternates: { canonical: "/leistungen/geschaeftsfuehrer-suche" },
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
              <span aria-hidden="true">/</span> <span>Geschäftsführer-Suche</span>
            </nav>{" "}
            <p className="eyebrow">Geschäftsführer-Suche</p>{" "}
            <h1 className="h1">Bestimmen Sie, welche Informationen öffentlich sind</h1>{" "}
            <p className="lead">
              Wir vermitteln diskret Interims- und Treuhandgeschäftsführer – meist innerhalb weniger Tage. Auf Wunsch
              übernimmt der Geschäftsführer eine bestehende GmbH oder gründet eine neue, inklusive Notar, Register und
              Konto.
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
                  Tag 1
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>oft Amtsantritt am selben Tag</span>
              </div>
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
              <p className="p">
                Sie schildern Ihre Ausgangslage; wir prüfen sie vertraulich mit Anwälten und Steuerberatern.
              </p>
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
                Wir stellen Ihnen einen passenden Geschäftsführer vor – oft mit Amtsantritt am selben Tag.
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
          <div className="grid-3">
            <div className="price">
              {" "}
              <h3 className="h3">Basic</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">8.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Suche im Nicht-EU-Ausland.
              </p>{" "}
              <ul className="check">
                <li>Vorauswahl geeigneter Kandidaten</li>
                <li>{"Notar & Handelsregister"}</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">13.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Suche im EU-Ausland.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Domizilierung für 12 Monate</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">18.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Suche im MDFU-Netzwerk.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Geschäftsführer aus unserem Netzwerk</li>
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

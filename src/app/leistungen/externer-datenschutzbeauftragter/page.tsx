import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Externer Datenschutzbeauftragter",
  description:
    "Verstöße gegen die DSGVO können bis zu 20 Mio. € kosten. Ein zertifizierter externer Datenschutzbeauftragter analysiert Ihre Lage und sorgt dauerhaft für Konformität.",
  alternates: { canonical: "/leistungen/externer-datenschutzbeauftragter" },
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
              <span aria-hidden="true">/</span> <span>Externer Datenschutzbeauftragter</span>
            </nav>{" "}
            <p className="eyebrow">Externer Datenschutzbeauftragter</p>{" "}
            <h1 className="h1">Effektiver Datenschutz für Ihr Unternehmen</h1>{" "}
            <p className="lead">
              Verstöße gegen die DSGVO können bis zu 20 Mio. € kosten. Ein zertifizierter externer
              Datenschutzbeauftragter analysiert Ihre Lage und sorgt dauerhaft für Konformität.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <Link className="btn btn-l" href="/kostenloses-erstgespraech">
                Jetzt schützen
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
                  20 Mio. €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>mögliche Strafe bei DSGVO-Verstößen</span>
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
            <p className="eyebrow">Der Ablauf</p>
            <h2 className="h2">So läuft es ab</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="step">
              <span className="n">SCHRITT 1</span>
              <h3 className="h3">Erstgespräch</h3>
              <p className="p">Wir prüfen den Status quo Ihres Datenschutzes.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Vermittlung</h3>
              <p className="p">Sie erhalten einen passenden DSB aus unserem Expertenpool.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Mandat</h3>
              <p className="p">Der DSB übernimmt und sichert Ihr Unternehmen langfristig ab.</p>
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
                <span className="amt">139 €</span>
                <span className="per">pro Monat, bis 7 Arbeitsplätze</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Gesetzliche Pflicht erfüllt.
              </p>{" "}
              <ul className="check">
                <li>Benennung als externer DSB</li>
                <li>Ansprechpartner für Behörden</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">299 €</span>
                <span className="per">pro Monat, bis 7 Arbeitsplätze</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Mit Dokumentation.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Mitarbeiter-Dokumente</li>
                <li>Verzeichnis von Verarbeitungstätigkeiten</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">799 €</span>
                <span className="per">pro Monat, ab 100 Mitarbeitern</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Für größere Organisationen.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Monatliches Audit</li>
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

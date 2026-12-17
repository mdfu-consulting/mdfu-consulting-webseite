import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "KI- & Digitalisierungsberatung",
  description:
    "Zertifizierte IT-Spezialisten entwickeln Lösungen für die digitale Infrastruktur kleiner und mittlerer Unternehmen – von generativer KI bis zur Prozessautomatisierung.",
  alternates: { canonical: "/leistungen/digitalisierungsberatung" },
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
              <span aria-hidden="true">/</span> <span>{"KI- & Digitalisierungsberatung"}</span>
            </nav>{" "}
            <p className="eyebrow">{"KI- & Digitalisierungsberatung"}</p>{" "}
            <h1 className="h1">Machen Sie Ihr Unternehmen fit für KI</h1>{" "}
            <p className="lead">
              Zertifizierte IT-Spezialisten entwickeln Lösungen für die digitale Infrastruktur kleiner und mittlerer
              Unternehmen – von generativer KI bis zur Prozessautomatisierung.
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
            <p className="eyebrow">Leistungen</p>
            <h2 className="h2">Wobei wir unterstützen</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">KI-Tools einführen</h3>
              <p className="p">Generative KI dort einsetzen, wo sie wirklich Zeit spart.</p>
            </div>
            <div className="card">
              <h3 className="h3">Prozesse automatisieren</h3>
              <p className="p">Abläufe analysieren und digital neu aufsetzen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Data Science</h3>
              <p className="p">Vorhandene Daten nutzen, um Entscheidungen und Gewinne zu verbessern.</p>
            </div>
            <div className="card">
              <h3 className="h3">Online-Präsenz</h3>
              <p className="p">Website und digitale Kanäle modernisieren.</p>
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
              <h3 className="h3">Erstgespräch</h3>
              <p className="p">Wir analysieren Situation, Prozesse und eingesetzte Tools.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Strategiephase</h3>
              <p className="p">Gemeinsam wählen wir passende Werkzeuge und Wege.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Umsetzung</h3>
              <p className="p">Unsere Spezialisten setzen die Maßnahmen um.</p>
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
                <span className="amt">1.499 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Analyse und Empfehlungen.
              </p>{" "}
              <ul className="check">
                <li>Ist-Analyse</li>
                <li>Tool-Empfehlungen</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">4.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Strategie und erste Umsetzung.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Einführung ausgewählter Tools</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">9.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Umfassende Transformation.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Prozessautomatisierung</li>
                <li>Begleitung der Teams</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
          <p className="small" style={{ margin: "0" }}>
            Paketinhalte beispielhaft – bitte mit dem aktuellen Leistungsumfang abgleichen.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

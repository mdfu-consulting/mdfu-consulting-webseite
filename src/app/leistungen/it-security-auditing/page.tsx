import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "IT-Security & Auditing",
  description:
    "Wir vermitteln zertifizierte IT-Sicherheitsexperten, die Ihre Infrastruktur analysieren und Ihr Unternehmen vor Cyberangriffen schützen.",
  alternates: { canonical: "/leistungen/it-security-auditing" },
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
              <span aria-hidden="true">/</span> <span>{"IT-Security & Auditing"}</span>
            </nav>{" "}
            <p className="eyebrow">{"IT-Security & Auditing"}</p>{" "}
            <h1 className="h1">Schwachstellen finden, bevor es andere tun</h1>{" "}
            <p className="lead">
              Wir vermitteln zertifizierte IT-Sicherheitsexperten, die Ihre Infrastruktur analysieren und Ihr
              Unternehmen vor Cyberangriffen schützen.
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
            <p className="eyebrow">Der Ablauf</p>
            <h2 className="h2">So läuft es ab</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="step">
              <span className="n">SCHRITT 1</span>
              <h3 className="h3">Erstgespräch</h3>
              <p className="p">Wir besprechen Ihre Situation und Ihre IT-Infrastruktur.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Vermittlung</h3>
              <p className="p">Sie erhalten einen passenden IT-Sicherheitsbeauftragten (ISB).</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Audit</h3>
              <p className="p">Der ISB prüft Ihre Systeme und empfiehlt konkrete Maßnahmen.</p>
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
                <span className="per">bis 15 Mitarbeiter</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Der Einstieg in mehr Sicherheit.
              </p>{" "}
              <ul className="check">
                <li>Basis-Check</li>
                <li>Kurzbericht</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">2.299 €</span>
                <span className="per">bis 25 Arbeitsplätze</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Tiefere technische Prüfung.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Vulnerability Detection</li>
                <li>Cloud-Analyse</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">3.499 €</span>
                <span className="per">bis 35 Arbeitsplätze</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Inklusive menschlicher Faktor.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Social-Engineering-Analyse</li>
                <li>E-Mail- und Home-Office-Analyse</li>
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

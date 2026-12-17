import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Unternehmens- & Vertragsrecht",
  description:
    "Für Selbstständige, Gründer, Käufer, Geschäftsführer und Gesellschafter: Gesellschaftsrecht, Vertragsgestaltung und Due Diligence bei M&A-Transaktionen.",
  alternates: { canonical: "/leistungen/unternehmens-und-vertragsrecht" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Rechtsberatung</span>{" "}
              <span aria-hidden="true">/</span> <span>{"Unternehmens- & Vertragsrecht"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Unternehmens- & Vertragsrecht"}</p>{" "}
            <h1 className="h1">Rechtssicher gründen, wachsen und verhandeln</h1>{" "}
            <p className="lead">
              {
                "Für Selbstständige, Gründer, Käufer, Geschäftsführer und Gesellschafter: Gesellschaftsrecht, Vertragsgestaltung und Due Diligence bei M&A-Transaktionen."
              }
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
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Verträge</p>
            <h2 className="h2">Was wir für Sie gestalten</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">{"AGB & Bedingungen"}</h3>
              <p className="p">Allgemeine Geschäfts-, Einkaufs- und Verkaufsbedingungen.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"Arbeit & Dienstleistung"}</h3>
              <p className="p">Arbeits-, Dienst- und Beraterverträge.</p>
            </div>
            <div className="card">
              <h3 className="h3">Gesellschaft</h3>
              <p className="p">Gesellschafts- und Geschäftsführerverträge.</p>
            </div>
            <div className="card">
              <h3 className="h3">Vertraulichkeit</h3>
              <p className="p">NDAs für Verhandlungen und Projekte.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Netzwerk</p>
            <h2 className="h2">International aufgestellt</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">{"Steuerberater & Notare"}</h3>
              <p className="p">Enge Zusammenarbeit für reibungslose Abläufe.</p>
            </div>
            <div className="card">
              <h3 className="h3">Partner im Ausland</h3>
              <p className="p">Niederlande, Großbritannien, USA, Luxemburg, Liechtenstein und Schweiz.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"M&A-Erfahrung"}</h3>
              <p className="p">Due Diligence für Käufer und Verkäufer.</p>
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
              <h3 className="h3">Situationsanalyse</h3>
              <p className="p">Wir prüfen Ihre Unterlagen und Fragen vertraulich.</p>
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
              <p className="p">Nach dem Angebot erstellen wir die nötigen Verträge – oft noch am selben Tag.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Liquidation & Insolvenz",
  description:
    "Bei Sanierung, Insolvenz, Liquidation oder Geschäftsaufgabe helfen wir schnell. Fachanwälte und Steuerberater übernehmen den Kontakt zu Finanzamt, Gläubigern und Mitarbeitenden.",
  alternates: { canonical: "/leistungen/liquidation" },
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
              <span aria-hidden="true">/</span> <span>{"Liquidation & Insolvenz"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Liquidation & Insolvenz"}</p>{" "}
            <h1 className="h1">Geordnet beenden, Vermögen schützen</h1>{" "}
            <p className="lead">
              Bei Sanierung, Insolvenz, Liquidation oder Geschäftsaufgabe helfen wir schnell. Fachanwälte und
              Steuerberater übernehmen den Kontakt zu Finanzamt, Gläubigern und Mitarbeitenden.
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
            <p className="eyebrow">Leistungen</p>
            <h2 className="h2">Wobei wir helfen</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Früherkennung</h3>
              <p className="p">Überschuldung und Zahlungsunfähigkeit rechtzeitig erkennen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Keine Verschleppung</h3>
              <p className="p">Fristen einhalten und persönliche Haftung vermeiden.</p>
            </div>
            <div className="card">
              <h3 className="h3">Privatvermögen schützen</h3>
              <p className="p">Für Geschäftsführer und Gesellschafter.</p>
            </div>
            <div className="card">
              <h3 className="h3">Kommunikation</h3>
              <p className="p">Wir sprechen mit Finanzamt, Gläubigern und Angestellten.</p>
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
              <p className="p">Juristen, Steuerberater und Insolvenzspezialisten prüfen Ihre Lage vertraulich.</p>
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
              <p className="p">Nach dem Angebot starten die Maßnahmen oft am selben Tag – auch am Wochenende.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

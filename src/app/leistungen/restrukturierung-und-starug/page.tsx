import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Restrukturierung & StaRUG",
  description:
    "In der Krise zählt jeder Tag. Wir ordnen Verbindlichkeiten außergerichtlich neu, damit Ihr Betrieb weiterlaufen kann – und geben Geschäftsführern und Gesellschaftern einen rechtssicheren Rahmen.",
  alternates: { canonical: "/leistungen/restrukturierung-und-starug" },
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
              <span aria-hidden="true">/</span> <span>{"Restrukturierung & StaRUG"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Restrukturierung & StaRUG"}</p>{" "}
            <h1 className="h1">{"Sanierung, Stabilisierung & Restrukturierung"}</h1>{" "}
            <p className="lead">
              In der Krise zählt jeder Tag. Wir ordnen Verbindlichkeiten außergerichtlich neu, damit Ihr Betrieb
              weiterlaufen kann – und geben Geschäftsführern und Gesellschaftern einen rechtssicheren Rahmen.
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
            <p className="eyebrow">Ziele</p>
            <h2 className="h2">Fortführen statt aufgeben</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Außergerichtliche Sanierung</h3>
              <p className="p">Verbindlichkeiten neu ordnen, ohne Insolvenzverfahren.</p>
            </div>
            <div className="card">
              <h3 className="h3">StaRUG-Verfahren</h3>
              <p className="p">Den gesetzlichen Restrukturierungsrahmen gezielt nutzen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Rechtssicherheit</h3>
              <p className="p">Haftungsrisiken für Geschäftsführer und Gesellschafter begrenzen.</p>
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
              <p className="p">Anwälte, Wirtschaftsprüfer und Berater prüfen Ihre Lage vertraulich.</p>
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
              <p className="p">Nach Angebot und Zusage starten wir – meist noch am selben Tag.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Handeln Sie, bevor es zu spät ist." />{" "}
    </div>
  );
}

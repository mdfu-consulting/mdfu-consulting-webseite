import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Mantel- & Vorratsfirmen",
  description:
    "Eine Neugründung dauert oft zwei bis drei Monate. Unsere bereits eingetragenen Gesellschaften sind in wenigen Tagen einsatzbereit – mit beschränkter Haftung ab dem ersten Tag.",
  alternates: { canonical: "/leistungen/mantel-und-vorratsfirmen" },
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
              <span>{"Mantel- & Vorratsfirmen"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Mantel- & Vorratsfirmen"}</p>{" "}
            <h1 className="h1">Sofort startklar: GmbH, UG oder AG aus dem Vorrat</h1>{" "}
            <p className="lead">
              Eine Neugründung dauert oft zwei bis drei Monate. Unsere bereits eingetragenen Gesellschaften sind in
              wenigen Tagen einsatzbereit – mit beschränkter Haftung ab dem ersten Tag.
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
                  3–7
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Werktage bis zur Übergabe</span>
              </div>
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
                  ab 3.499 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>für eine Vorrats-UG</span>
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
            <p className="eyebrow">Ihre Vorteile</p>
            <h2 className="h2">Warum eine Vorratsgesellschaft?</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Keine Wartezeit</h3>
              <p className="p">Notar, Bankkonto und Handelsregister sind bereits erledigt.</p>
            </div>
            <div className="card">
              <h3 className="h3">Haftung beschränkt</h3>
              <p className="p">
                Die Gesellschaft ist eingetragen – Sie haften von Beginn an nur mit dem Gesellschaftsvermögen.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">Nummern vorhanden</h3>
              <p className="p">Handelsregisternummer und meist auch Steuernummer liegen schon vor.</p>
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
              <p className="p">Sie beschreiben in wenigen Minuten, was Sie brauchen.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Strategiegespräch</h3>
              <p className="p">Kostenlos und unverbindlich klären wir Rechtsform, Kosten und Zeitplan.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Übergabe</h3>
              <p className="p">Sie erhalten ein Angebot mit festem Datum, die Lieferung erfolgt in 3–7 Werktagen.</p>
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
              <h3 className="h3">Vorrats-UG</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">ab 3.499 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Die schlanke Lösung für den schnellen Start.
              </p>{" "}
              <ul className="check">
                <li>Eingetragene UG (haftungsbeschränkt)</li>
                <li>Notarielle Übertragung</li>
                <li>Lieferung in 3–7 Werktagen</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Vorrats-GmbH</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">ab 4.499 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Der Klassiker für den Mittelstand.
              </p>{" "}
              <ul className="check">
                <li>Eingetragene GmbH</li>
                <li>Notarielle Übertragung</li>
                <li>Lieferung in 3–7 Werktagen</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Vorrats-AG</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">ab 7.999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Für größere Vorhaben und Investoren.
              </p>{" "}
              <ul className="check">
                <li>Eingetragene AG</li>
                <li>Notarielle Übertragung</li>
                <li>Lieferung in 3–7 Werktagen</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2">Häufige Fragen</h2>
          </div>{" "}
          <div className="faq">
            <details>
              <summary>Welche Vorteile hat eine Vorratsgesellschaft gegenüber einer Neugründung?</summary>
              <p>
                Sie sparen Wochen bis Monate und haften von Anfang an nur beschränkt, weil die Gesellschaft bereits
                eingetragen ist.
              </p>
            </details>
            <details>
              <summary>Was ist der Unterschied zwischen Vorrats- und Mantelgesellschaft?</summary>
              <p>
                Eine Vorratsgesellschaft war nie geschäftlich aktiv; ein Mantel war früher tätig und ruht heute
                weitgehend.
              </p>
            </details>
            <details>
              <summary>Was ist eine Vorratsgesellschaft?</summary>
              <p>
                Eine im Voraus gegründete, eingetragene Gesellschaft ohne Geschäftstätigkeit, die Sie übernehmen und
                sofort nutzen können.
              </p>
            </details>
          </div>{" "}
          <Link
            className="more"
            href="/ueber-uns/faq"
            style={{ color: "#151743", fontWeight: "600", padding: "12px 0", alignSelf: "flex-start" }}
          >
            Alle Fragen ansehen
          </Link>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

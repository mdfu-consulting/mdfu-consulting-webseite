import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Umwandlung & Rechtsformänderung",
  description:
    "Verschmelzung, Formwechsel, Abspaltung oder Ausgliederung: Wir senken Haftungsrisiken und optimieren die Steuerlast – besonders für Einzelunternehmen, GbRs und Freiberufler.",
  alternates: { canonical: "/leistungen/umwandlung-und-rechtsformaenderung" },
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
              <span aria-hidden="true">/</span> <span>{"Umwandlung & Rechtsformänderung"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Umwandlung & Rechtsformänderung"}</p>{" "}
            <h1 className="h1">Die richtige Rechtsform für die nächste Phase</h1>{" "}
            <p className="lead">
              Verschmelzung, Formwechsel, Abspaltung oder Ausgliederung: Wir senken Haftungsrisiken und optimieren die
              Steuerlast – besonders für Einzelunternehmen, GbRs und Freiberufler.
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
                  2–100 Mio. €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Jahresumsatz unserer KMU-Mandanten</span>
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
            <p className="eyebrow">Wege</p>
            <h2 className="h2">Vier Arten der Umwandlung</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Verschmelzung</h3>
              <p className="p">Zwei Gesellschaften werden zu einer.</p>
            </div>
            <div className="card">
              <h3 className="h3">Formwechsel</h3>
              <p className="p">Zum Beispiel von der GbR zur GmbH.</p>
            </div>
            <div className="card">
              <h3 className="h3">Abspaltung</h3>
              <p className="p">Ein Teil des Vermögens geht auf eine neue Gesellschaft über.</p>
            </div>
            <div className="card">
              <h3 className="h3">Ausgliederung</h3>
              <p className="p">Ein Bereich wird in eine Tochter ausgelagert.</p>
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
                Wir prüfen Ihre Struktur vertraulich mit Anwälten, Wirtschaftsprüfern und Steuerberatern.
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
              <p className="p">Nach Angebot und Zusage beginnt die Umwandlung.</p>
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
                <span className="amt">5.000 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Leistungsumfang bitte ergänzen.
              </p>{" "}
              <ul className="check">
                <li>[Leistung]</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">7.500 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Leistungsumfang bitte ergänzen.
              </p>{" "}
              <ul className="check">
                <li>[Leistung]</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">10.000 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Leistungsumfang bitte ergänzen.
              </p>{" "}
              <ul className="check">
                <li>[Leistung]</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
          <p className="small" style={{ margin: "0" }}>
            Die Website nennt keinen Leistungsumfang für die Pakete.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Gründung & Erweiterung",
  description:
    "Ob GmbH, UG oder GbR, ob Neugründung, Umfirmierung oder Erweiterung: Steuerberater und Rechtsanwälte begleiten Sie vom ersten Gespräch bis zur Eintragung.",
  alternates: { canonical: "/leistungen/firmengruendung" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Steuerberatung</span>{" "}
              <span aria-hidden="true">/</span> <span>{"Gründung & Erweiterung"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Gründung & Erweiterung"}</p>{" "}
            <h1 className="h1">Firmengründung mit Steuerberater und Anwalt</h1>{" "}
            <p className="lead">
              Ob GmbH, UG oder GbR, ob Neugründung, Umfirmierung oder Erweiterung: Steuerberater und Rechtsanwälte
              begleiten Sie vom ersten Gespräch bis zur Eintragung.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <Link className="btn btn-l" href="/leistungen/sofortgruendung">
                Jetzt gründen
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
                  25.000 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Mindestkapital GmbH</span>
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
                  1 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Mindestkapital UG</span>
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
              <h3 className="h3">Fragebogen</h3>
              <p className="p">Ihr Vorhaben und Ihre Ausgangslage in wenigen Minuten.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Erstgespräch</h3>
              <p className="p">Unverbindlich klären wir Rechtsform, Steuern und Haftung.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Paket wählen</h3>
              <p className="p">Sie wählen Ihr Gründungspaket, wir starten die Umsetzung.</p>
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
                <span className="amt">ab 1.199 €</span>
                <span className="per">je nach Rechtsform</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Die schnelle Gründung.
              </p>{" "}
              <ul className="check">
                <li>Gesellschaftsvertrag</li>
                <li>Notartermin</li>
                <li>Handelsregister</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">auf Anfrage</span>
                <span className="per">je nach Rechtsform</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Mit steuerlicher Begleitung.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Steuerliche Erfassung</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">bis 2.399 €</span>
                <span className="per">je nach Rechtsform</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Rundum begleitet.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Anwaltliche Beratung</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
          <p className="small" style={{ margin: "0" }}>
            Preisspanne laut Website; genaue Paketinhalte bitte ergänzen.
          </p>{" "}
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
              <summary>Wie viel Kapital braucht eine GmbH?</summary>
              <p>
                Mindestens 25.000 € Stammkapital; die Hälfte muss vor der Anmeldung zum Handelsregister eingezahlt sein.
              </p>
            </details>
            <details>
              <summary>Wofür haftet die Geschäftsführung einer GmbH?</summary>
              <p>
                Unter anderem gegenüber Gläubigern, Behörden und Gesellschaftern – etwa bei verspäteter
                Insolvenzanmeldung oder nicht abgeführten Steuern.
              </p>
            </details>
            <details>
              <summary>Wie bringe ich das Startkapital auf?</summary>
              <p>
                Planen Sie Liquidität, Investitionen, Nebenkosten und eine Reserve ein; den Rest können Kredite decken.
              </p>
            </details>
            <details>
              <summary>Was muss ich vor der Gründung klären?</summary>
              <p>
                Geschäftsidee, eventuelle Erlaubnisse und die passende Rechtsform – vor allem mit Blick auf Steuern und
                Haftung.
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
      <Cta heading="Bereit für Ihre Gründung?" />{" "}
    </div>
  );
}

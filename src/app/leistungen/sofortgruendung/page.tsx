import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Sofortgründung",
  description:
    "Notar, Geschäftskonto, Rechtsanwalt und Steuerberater aus einer Hand. Die Gründung dauert rund 45 Minuten, oft ist Ihre Firma noch am selben Tag geschäftsfähig.",
  alternates: { canonical: "/leistungen/sofortgruendung" },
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
              <span>Sofortgründung</span>
            </nav>{" "}
            <p className="eyebrow">Sofortgründung</p>{" "}
            <h1 className="h1">Ihr Unternehmen – komplett online gegründet</h1>{" "}
            <p className="lead">
              Notar, Geschäftskonto, Rechtsanwalt und Steuerberater aus einer Hand. Die Gründung dauert rund 45 Minuten,
              oft ist Ihre Firma noch am selben Tag geschäftsfähig.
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
                  45 Min.
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Dauer der Gründung</span>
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
                  Tag 1
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>oft schon geschäftsfähig</span>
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
            <p className="eyebrow">Leistungen</p>
            <h2 className="h2">Alles für den Start – von überall</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Gründung</h3>
              <p className="p">GmbH, UG oder AG digital und rechtssicher gründen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Satzungsänderungen</h3>
              <p className="p">Änderungen an Satzung und Gesellschafterstruktur ohne Vor-Ort-Termin.</p>
            </div>
            <div className="card">
              <h3 className="h3">Handelsregister</h3>
              <p className="p">Anmeldungen und Eintragungen übernehmen wir für Sie.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"Konto & Steuern"}</h3>
              <p className="p">Geschäftskonto und steuerliche Erstberatung auf Wunsch inklusive.</p>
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
              <p className="p">Ihre Wünsche, Branche und Ausgangslage – in wenigen Minuten.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Strategiegespräch</h3>
              <p className="p">Kostenlos, persönlich oder per Video: Vorgehen, Kosten und Dauer.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">{"Paket wählen & starten"}</h3>
              <p className="p">Nach Ihrer Zustimmung zum Angebot geht es sofort los.</p>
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
                Die digitale Gründung.
              </p>{" "}
              <ul className="check">
                <li>Online-Notartermin</li>
                <li>Handelsregisteranmeldung</li>
                <li>Gesellschaftsvertrag</li>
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
                Gründung mit Konto und Beratung.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Geschäftskonto</li>
                <li>Steuerliche Erstberatung</li>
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
                Rundum-Paket mit Anwalt.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Anwaltliche Begleitung</li>
                <li>Individuelle Satzung</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
          <p className="small" style={{ margin: "0" }}>
            Preisspanne laut Website 1.199 € bis 2.399 €; die genauen Paketinhalte bitte ergänzen.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Heute gründen?" />{" "}
    </div>
  );
}

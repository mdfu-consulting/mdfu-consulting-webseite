import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Unternehmen verkaufen",
  description:
    "Wir bringen kleine und mittelständische Unternehmen mit verifizierten Käufern zusammen: Private Equity, Beteiligungsgesellschaften und Family Offices.",
  alternates: { canonical: "/unternehmen-verkaufen" },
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
              <span>Unternehmen verkaufen</span>
            </nav>{" "}
            <p className="eyebrow">Betriebsbörse</p>{" "}
            <h1 className="h1">Unternehmen verkaufen – diskret und rechtssicher</h1>{" "}
            <p className="lead">
              Wir bringen kleine und mittelständische Unternehmen mit verifizierten Käufern zusammen: Private Equity,
              Beteiligungsgesellschaften und Family Offices.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <a className="btn btn-l" href="#preise">
                Jetzt Unternehmen listen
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
              </a>
              <Link className="btn btn-lo" href="/kostenloses-erstgespraech">
                Kostenfreie Beratung
              </Link>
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
                  3.800+
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>potenzielle Käufer</span>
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
                  12 h
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>bis zur ersten Rückmeldung</span>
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
                  3 Min.
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>für Ihr Inserat</span>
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
            <h2 className="h2">Warum mit der MDFU verkaufen?</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Attraktiver Erlös</h3>
              <p className="p">Gesunde Unternehmen erzielen über unser Netzwerk einen fairen Verkaufspreis.</p>
            </div>
            <div className="card">
              <h3 className="h3">Verbindlichkeiten übertragbar</h3>
              <p className="p">Käufer können bestehende Verbindlichkeiten der GmbH übernehmen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Schnell und rechtssicher</h3>
              <p className="p">Anwälte und Steuerberater begleiten die Abwicklung.</p>
            </div>
            <div className="card">
              <h3 className="h3">Diskret und vernetzt</h3>
              <p className="p">Ihre Daten sehen nur geprüfte Interessenten.</p>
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
              <h3 className="h3">Inserat erstellen</h3>
              <p className="p">Formular ausfüllen – das dauert etwa drei Minuten.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Verifikation</h3>
              <p className="p">Wir prüfen Ihre Angaben und melden uns innerhalb von 12 Stunden.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">{"Gespräch & Veröffentlichung"}</h3>
              <p className="p">
                Nach einem kurzen Video-Call geht Ihr Inserat online; Anfragen geprüfter Käufer kommen per E-Mail.
              </p>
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
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Inserat in der Betriebsbörse.
              </p>{" "}
              <ul className="check">
                <li>Listing in der Börse</li>
                <li>Zugang zu 3.800+ Käufern</li>
                <li>Anfragen per E-Mail</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Advanced</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">499 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Mehr Sichtbarkeit für Ihr Angebot.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Basic</li>
                <li>Hervorgehobenes Inserat</li>
                <li>Persönliche Betreuung</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">999 €</span>
                <span className="per">einmalig</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Aktive Vermarktung durch unser Team.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Advanced</li>
                <li>Direkte Ansprache von Investoren</li>
                <li>Begleitung bis zum Abschluss</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
          </div>{" "}
          <p className="small" style={{ margin: "0" }}>
            Die Leistungsdetails der Pakete sind beispielhaft – bitte mit dem aktuellen Angebot abgleichen.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Sie denken über einen Verkauf nach?" />{" "}
    </div>
  );
}

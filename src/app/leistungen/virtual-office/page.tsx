import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Virtual Office",
  description:
    "Ladungsfähige Adresse, Post- und Telefonservice, Arbeitsplätze und Meetingräume – flexibel kombinierbar. München, Leipzig und Frankfurt folgen.",
  alternates: { canonical: "/leistungen/virtual-office" },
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
              <span aria-hidden="true">/</span> <span>Virtual Office</span>
            </nav>{" "}
            <p className="eyebrow">{"Virtual Office, Shared Office & Domizilierung"}</p>{" "}
            <h1 className="h1">Ihre Geschäftsadresse in Düsseldorf, Hannover oder Berlin</h1>{" "}
            <p className="lead">
              Ladungsfähige Adresse, Post- und Telefonservice, Arbeitsplätze und Meetingräume – flexibel kombinierbar.
              München, Leipzig und Frankfurt folgen.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <a className="btn btn-l" href="#preise">
                Jetzt Adresse sichern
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
                Kostenloses Erstgespräch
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
                  3
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Standorte</span>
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
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>bis zum Mietvertrag (DUS, HAN)</span>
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
            <h2 className="h2">Mehr als eine Adresse</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <h3 className="h3">Geschäftsadresse</h3>
              <p className="p">Ladungsfähig für Handelsregister und Behörden.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"Post & Telefon"}</h3>
              <p className="p">Postannahme, Weiterleitung und Telefonservice.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"Sekretariat & Concierge"}</h3>
              <p className="p">Unterstützung im Tagesgeschäft.</p>
            </div>
            <div className="card">
              <h3 className="h3">Netzwerk</h3>
              <p className="p">Vermittlung von Steuerberatern und Partnerkanzleien.</p>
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
              <h3 className="h3">Standort wählen</h3>
              <p className="p">Düsseldorf, Hannover oder Berlin.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Paket auswählen</h3>
              <p className="p">Von der reinen Adresse bis zum Serviced Office.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Vertrag unterzeichnen</h3>
              <p className="p">In Düsseldorf und Hannover in 12 Stunden, in Berlin in 48 Stunden.</p>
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
          <div className="grid">
            <div className="price">
              {" "}
              <h3 className="h3">Prime Business Address</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">99 €</span>
                <span className="per">pro Monat · 3 Monate Mindestlaufzeit</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Die ladungsfähige Adresse.
              </p>{" "}
              <ul className="check">
                <li>Geschäftsadresse</li>
                <li>Posteingang</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Virtual Office Light</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">199 €</span>
                <span className="per">pro Monat · 6 Monate</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Adresse plus Service.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Prime</li>
                <li>Postweiterleitung</li>
              </ul>{" "}
              <Link className="btn btn-o" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price hl">
              {" "}
              <h3 className="h3">Virtual Office Premium</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">239 €</span>
                <span className="per">pro Monat · 6 Monate</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Mit Telefonservice.
              </p>{" "}
              <ul className="check">
                <li>Alles aus Light</li>
                <li>Telefon- und Sekretariatsservice</li>
              </ul>{" "}
              <Link className="btn btn-l" href="/kostenloses-erstgespraech" style={{ marginTop: "auto" }}>
                Paket anfragen
              </Link>{" "}
            </div>
            <div className="price">
              {" "}
              <h3 className="h3">Superior Serviced Office</h3>{" "}
              <div className="stack" style={{ gap: "6px" }}>
                <span className="amt">899 €</span>
                <span className="per">pro Monat · 3 Monate</span>
              </div>{" "}
              <p className="small" style={{ margin: "0" }}>
                Ihr eigener Arbeitsplatz.
              </p>{" "}
              <ul className="check">
                <li>Arbeitsplatz im Shared Office</li>
                <li>Meetingräume</li>
                <li>Concierge-Service</li>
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

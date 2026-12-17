import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Karriere",
  description:
    "Werden Sie Teil eines dynamisch wachsenden Teams in Berlin – mit echter Verantwortung für Mandate und Kunden vom ersten Tag an.",
  alternates: { canonical: "/karriere" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Karriere</span>
            </nav>{" "}
            <p className="eyebrow">Karriere</p> <h1 className="h1">Ihre Karriere bei der MDFU</h1>{" "}
            <p className="lead">
              Werden Sie Teil eines dynamisch wachsenden Teams in Berlin – mit echter Verantwortung für Mandate und
              Kunden vom ersten Tag an.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <a className="btn btn-l" href="#stellen">
                Offene Stellen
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
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Arbeiten bei uns</p>
            <h2 className="h2">Was Sie erwartet</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Kleines Team, breites Wissen</h3>
              <p className="p">Kurze Wege und viel Austausch zwischen Steuern, Recht und Beratung.</p>
            </div>
            <div className="card">
              <h3 className="h3">Verantwortung</h3>
              <p className="p">Sie betreuen eigene Mandate und führen die Kundenkommunikation.</p>
            </div>
            <div className="card">
              <h3 className="h3">International</h3>
              <p className="p">
                Französisch, Spanisch, Russisch, Arabisch oder Chinesisch – Ihre Sprachen sind gefragt.
              </p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="stellen" className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Offene Stellen</p>
            <h2 className="h2">Aktuelle Ausschreibungen</h2>
          </div>{" "}
          <div className="faq" style={{ borderTop: "1px solid #e6e7ea" }}>
            {" "}
            <a
              href="#"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
                padding: "24px 0",
                borderBottom: "1px solid #e6e7ea",
                color: "#1e1e1e",
                textDecoration: "none",
              }}
            >
              <span className="h3">[Stellentitel]</span>
              <span className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Remote</span>
                <span className="tag-o">[Anstellungsart]</span>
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
              </span>
            </a>{" "}
          </div>{" "}
          <div className="card" style={{ maxWidth: "760px" }}>
            <h3 className="h3">So bewerben Sie sich</h3>
            <p className="p">
              Schicken Sie uns eine kurze E-Mail: Ihr fachlicher Hintergrund, Ihre Schwerpunkte und ein paar Sätze,
              warum Sie mit uns arbeiten möchten. Umfangreiche Unterlagen brauchen wir dafür nicht.
            </p>
            <a className="btn" href="mailto:kontakt@mdfu-consulting.de" style={{ alignSelf: "flex-start" }}>
              Jetzt bewerben
            </a>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

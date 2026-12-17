import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "In Deutschland Unternehmen gründen",
  description:
    "Die Rechtsform lässt sich später nur schwer ändern. Welche passt, hängt von Vorhaben, Gesellschaftern und Steuerzielen ab – wir empfehlen gemeinsam mit unseren Steuerberatern.",
  alternates: { canonical: "/leistungen/firmengruendungen/deutschland" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Firmengründungen</span>{" "}
              <span aria-hidden="true">/</span> <span>Gründen in Deutschland</span>
            </nav>{" "}
            <p className="eyebrow">Firmengründungen</p> <h1 className="h1">In Deutschland Unternehmen gründen</h1>{" "}
            <p className="lead">
              Die Rechtsform lässt sich später nur schwer ändern. Welche passt, hängt von Vorhaben, Gesellschaftern und
              Steuerzielen ab – wir empfehlen gemeinsam mit unseren Steuerberatern.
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
                  25.000 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>GmbH</span>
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
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>UG</span>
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
                  50.000 €
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>AG</span>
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
            <p className="eyebrow">Rechtsformen</p>
            <h2 className="h2">Rechtsformen in Deutschland</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">GmbH</h3>
              <p className="p">
                Mindestens 25.000 € Stammkapital, die Hälfte bei Gründung einzuzahlen. Die Haftung ist auf die Einlage
                beschränkt – die beliebteste Form.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">UG (haftungsbeschränkt)</h3>
              <p className="p">
                Schon ab 1 € Stammkapital. 25 % des Gewinns gehen in eine Rücklage, bis 25.000 € erreicht sind.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">AG</h3>
              <p className="p">
                Mindestens 50.000 € Grundkapital. Strengere Publizität, dafür leicht übertragbare Anteile.
              </p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Gut zu wissen</p>
            <h2 className="h2">So gehen wir vor</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Erstgespräch</h3>
              <p className="p">Kostenlos und unverbindlich.</p>
            </div>
            <div className="card">
              <h3 className="h3">Analyse</h3>
              <p className="p">Wir prüfen Ihre Situation.</p>
            </div>
            <div className="card">
              <h3 className="h3">Empfehlung</h3>
              <p className="p">Gemeinsam mit assoziierten Steuerberatern.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

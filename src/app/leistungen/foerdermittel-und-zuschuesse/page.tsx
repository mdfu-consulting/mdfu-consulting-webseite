import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Fördermittel & Zuschüsse",
  description:
    "Gemeinden, Länder, Bund und EU fördern Unternehmen mit Zuschüssen und zinsgünstigen Darlehen. Trotzdem beantragt nur ein kleiner Teil der Firmen Fördermittel – wir ändern das.",
  alternates: { canonical: "/leistungen/foerdermittel-und-zuschuesse" },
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
              <span aria-hidden="true">/</span> <span>{"Fördermittel & Zuschüsse"}</span>
            </nav>{" "}
            <p className="eyebrow">{"Fördermittel & Zuschüsse"}</p>{" "}
            <h1 className="h1">Fördergelder, die Ihnen zustehen</h1>{" "}
            <p className="lead">
              Gemeinden, Länder, Bund und EU fördern Unternehmen mit Zuschüssen und zinsgünstigen Darlehen. Trotzdem
              beantragt nur ein kleiner Teil der Firmen Fördermittel – wir ändern das.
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
                  ca. 15 %
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>der Firmen beantragten 2023 Fördermittel</span>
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
                  KfW
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Partner der Förderbank</span>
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
            <p className="eyebrow">Ihre Chancen</p>
            <h2 className="h2">Finanzielle Sicherheit durch Förderung</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Zuschüsse</h3>
              <p className="p">Nicht rückzahlbare Mittel für Investitionen, Personal und Beratung.</p>
            </div>
            <div className="card">
              <h3 className="h3">Günstige Darlehen</h3>
              <p className="p">Zinsgünstige Kredite sichern Ihre Liquidität.</p>
            </div>
            <div className="card">
              <h3 className="h3">Alle Ebenen</h3>
              <p className="p">Programme von Kommune, Land, Bund und EU im Blick.</p>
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
              <p className="p">Wir sammeln Informationen zu Ihrem Vorhaben und entwickeln eine Förderstrategie.</p>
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
              <p className="p">Nach Annahme des Angebots stellen wir die Anträge – oft noch am selben Tag.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

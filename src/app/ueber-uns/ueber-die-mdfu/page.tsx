import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Über die MDFU",
  description:
    "Bei wichtigen Entscheidungen zählt Erfahrung. Wir beraten bei Gründung, Kauf, Betrieb und Liquidation – gemeinsam mit zugelassenen Anwälten und Steuerberatern, von Berlin aus für die ganze DACH-Region.",
  alternates: { canonical: "/ueber-uns/ueber-die-mdfu" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Über uns</span>{" "}
              <span aria-hidden="true">/</span> <span>Über die MDFU</span>
            </nav>{" "}
            <p className="eyebrow">Über die MDFU</p> <h1 className="h1">Zuverlässigkeit, Transparenz und Diskretion</h1>{" "}
            <p className="lead">
              Bei wichtigen Entscheidungen zählt Erfahrung. Wir beraten bei Gründung, Kauf, Betrieb und Liquidation –
              gemeinsam mit zugelassenen Anwälten und Steuerberatern, von Berlin aus für die ganze DACH-Region.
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
                  350+
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Mandate</span>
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
                  219
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>Gründungen</span>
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
                  72
                </span>
                <span style={{ fontSize: "14px", color: "#c9cbe0" }}>{"M&A-Transaktionen"}</span>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap split" style={{ alignItems: "center" }}>
          {" "}
          <div className="stack-l">
            {" "}
            <div className="stack">
              <p className="eyebrow">Unsere Philosophie</p>
              <h2 className="h2">Vier Säulen, auf die Sie bauen können</h2>
            </div>{" "}
            <div className="grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {" "}
              <div className="step">
                <h3 className="h3">Expertenberatung</h3>
                <p className="p">Zugelassene Steuerberater und Rechtsanwälte an Ihrer Seite.</p>
              </div>{" "}
              <div className="step">
                <h3 className="h3">Erreichbarkeit</h3>
                <p className="p">Unser Support ist täglich von 9 bis 18 Uhr für Sie da.</p>
              </div>{" "}
              <div className="step">
                <h3 className="h3">Transparenz</h3>
                <p className="p">Klare Pakete und Preise, bevor es losgeht.</p>
              </div>{" "}
              <div className="step">
                <h3 className="h3">Erfahrung</h3>
                <p className="p">Hunderte Gründungen, Mandate und Transaktionen.</p>
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div
            data-picture-slot=""
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              background: "#eef0f6",
              color: "#5f646c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
            }}
          >
            Foto Büro Berlin
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="csr" className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Verantwortung</p>
            <h2 className="h2">Unser gesellschaftliches Engagement</h2>
            <p className="lead">Wir unterstützen Projekte, die uns am Herzen liegen – in Berlin und darüber hinaus.</p>
          </div>{" "}
          <div className="grid-3">
            {" "}
            <div className="card">
              <span className="tag-o">Soziales</span>
              <h3 className="h3">Straßenfeger e. V.</h3>
              <p className="p">Der Berliner Verein hilft seit 1994 Menschen in sozialer Not.</p>
            </div>{" "}
            <div className="card">
              <span className="tag-o">Natur</span>
              <h3 className="h3">Natur-Ranger Holger Stiehl</h3>
              <p className="p">Engagement für Naturschutz und Umweltbildung.</p>
            </div>{" "}
            <div className="card">
              <span className="tag-o">Bildung</span>
              <h3 className="h3">Ernst-Reuter-Gesellschaft</h3>
              <p className="p">Förderverein der Freien Universität Berlin.</p>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

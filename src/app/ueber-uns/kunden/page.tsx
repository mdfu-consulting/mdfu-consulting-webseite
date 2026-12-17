import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Unsere Kunden",
  description:
    "Vom Startup bis zum Family Office: Wir kennen die Anforderungen unserer Mandanten und richten unsere Beratung danach aus.",
  alternates: { canonical: "/ueber-uns/kunden" },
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
              <span aria-hidden="true">/</span> <span>Unsere Kunden</span>
            </nav>{" "}
            <p className="eyebrow">Unsere Kunden</p> <h1 className="h1">Spezialisiert auf die DACH-Region</h1>{" "}
            <p className="lead">
              Vom Startup bis zum Family Office: Wir kennen die Anforderungen unserer Mandanten und richten unsere
              Beratung danach aus.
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
        </div>{" "}
      </section>{" "}
      <section className="">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Kundengruppen</p>
            <h2 className="h2">Für wen wir arbeiten</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">{"Neugründungen & Startups"}</h3>
              <p className="p">Gründer, die schnell starten oder bestehende Aktivitäten absichern wollen.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"Familienunternehmen & Nachfolge"}</h3>
              <p className="p">Firmen ohne Nachfolger, die einen passenden Käufer suchen.</p>
            </div>
            <div className="card">
              <h3 className="h3">Firmen in Schieflage</h3>
              <p className="p">
                Geschäftsführer, die bei Liquidation oder Restrukturierung rechtssicher handeln wollen.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">{"Family Offices & Vermögensverwalter"}</h3>
              <p className="p">Gründung und Verwaltung von Projektgesellschaften.</p>
            </div>
            <div className="card">
              <h3 className="h3">Diskretionsbewusste Kunden</h3>
              <p className="p">Menschen, die aus guten Gründen Treuhandgeschäftsführer oder -gesellschafter suchen.</p>
            </div>
            <div className="card">
              <h3 className="h3">{"Rechtsanwälte & Treuhänder"}</h3>
              <p className="p">Partner, die die Diskretionswünsche ihrer Mandanten umsetzen.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap-s stack">
          {" "}
          <p className="small" style={{ margin: "0", textAlign: "center" }}>
            Bewertet und gelistet bei
          </p>{" "}
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
            {" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#ffffff",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Trustpilot
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#ffffff",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              ProvenExpert
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#ffffff",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Brainguide
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#ffffff",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              DIFU
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#ffffff",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Creditreform
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

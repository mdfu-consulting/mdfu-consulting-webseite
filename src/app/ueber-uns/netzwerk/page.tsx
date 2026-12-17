import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Netzwerk",
  description:
    "Unsere Partner ergänzen das Kernteam: Gründung, Restrukturierung, Insolvenz und Auslandsexpansion aus einer Hand – mit vergünstigten Konditionen und anwaltlicher Verschwiegenheit.",
  alternates: { canonical: "/ueber-uns/netzwerk" },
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
              <span aria-hidden="true">/</span> <span>Netzwerk</span>
            </nav>{" "}
            <p className="eyebrow">Netzwerk</p> <h1 className="h1">Unser Netzwerk</h1>{" "}
            <p className="lead">
              Unsere Partner ergänzen das Kernteam: Gründung, Restrukturierung, Insolvenz und Auslandsexpansion aus
              einer Hand – mit vergünstigten Konditionen und anwaltlicher Verschwiegenheit.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <a className="btn btn-l" href="#partner">
                Partner kennenlernen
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
      <section id="partner">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Partner</p>
            <h2 className="h2">Mit wem wir zusammenarbeiten</h2>
          </div>{" "}
          <div className="grid">
            <div className="card">
              <span className="tag-o">Steuerberatung</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo Beckhove
              </div>
              <h3 className="h3">Beckhove</h3>
              <p className="p">Gründungen, DBA und Fördermittel – seit über 30 Jahren.</p>
            </div>
            <div className="card">
              <span className="tag-o">Förderbank</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo KfW
              </div>
              <h3 className="h3">KfW</h3>
              <p className="p">Förderkredite und Zuschüsse – seit 1948.</p>
            </div>
            <div className="card">
              <span className="tag-o">Vermögensschutz</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo BENU
              </div>
              <h3 className="h3">BENU</h3>
              <p className="p">Immobilien und Stiftungen.</p>
            </div>
            <div className="card">
              <span className="tag-o">{"IT & Datenschutz"}</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo LUNIQ
              </div>
              <h3 className="h3">LUNIQ</h3>
              <p className="p">KI, Cyber-Security und DSGVO.</p>
            </div>
            <div className="card">
              <span className="tag-o">Recht</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo Kanzlei Sayed
              </div>
              <h3 className="h3">Kanzlei Sayed</h3>
              <p className="p">Unternehmens- und Vertragsrecht, Insolvenz.</p>
            </div>
            <div className="card">
              <span className="tag-o">Beratung</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo OR Consulting
              </div>
              <h3 className="h3">OR Consulting</h3>
              <p className="p">Von der Analyse bis zur Umsetzung.</p>
            </div>
            <div className="card">
              <span className="tag-o">Immobilien</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo Nising
              </div>
              <h3 className="h3">Nising</h3>
              <p className="p">Immobilienverwaltung – seit 1989.</p>
            </div>
            <div className="card">
              <span className="tag-o">Software</span>
              <div
                data-picture-slot="contain"
                style={{
                  width: "100%",
                  height: "64px",
                  background: "#fdfdfd",
                  border: "1px solid #eeeff1",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Logo DATEV
              </div>
              <h3 className="h3">DATEV</h3>
              <p className="p">Buchführung und Lohn – seit 1965.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Unser Team",
  description:
    "Fachleute für Gründung, Recht, Steuern und Buchhaltung – persönlich erreichbar und mit Erfahrung aus Hunderten Mandaten.",
  alternates: { canonical: "/ueber-uns/team" },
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
              <span aria-hidden="true">/</span> <span>Unser Team</span>
            </nav>{" "}
            <p className="eyebrow">Unser Team</p> <h1 className="h1">Lernen Sie unser Team kennen</h1>{" "}
            <p className="lead">
              Fachleute für Gründung, Recht, Steuern und Buchhaltung – persönlich erreichbar und mit Erfahrung aus
              Hunderten Mandaten.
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
      <section>
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Das MDFU-Team</p>
            <h2 className="h2">Ihre Ansprechpartner</h2>
          </div>{" "}
          <div className="grid">
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Martin Kanter
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Martin Kanter
              </h3>
              <span className="small">{"Firmengründung, Verkauf & Bewertung"}</span>
            </div>
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Franz Brennecke
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Franz Brennecke
              </h3>
              <span className="small">{"Firmengründung, Verschmelzung & Liquidation"}</span>
            </div>
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Jakob Lehrmann
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Jakob Lehrmann
              </h3>
              <span className="small">{"Buchhaltung & Rechnungswesen"}</span>
            </div>
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Udo Döhler
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Udo Döhler
              </h3>
              <span className="small">Key Account Manager</span>
            </div>
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Anna-Marina Baskinović
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Anna-Marina Baskinović
              </h3>
              <span className="small">{"Buchhaltung, Vertrags- & Rechnungswesen"}</span>
            </div>
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Sebastian Kampmann
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Sebastian Kampmann
              </h3>
              <span className="small">Kundenberatung</span>
            </div>
            <div className="stack" style={{ gap: "12px" }}>
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                Foto Pia Melchers
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Pia Melchers
              </h3>
              <span className="small">Kundenberatung</span>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Nehmen Sie jetzt Kontakt auf." />{" "}
    </div>
  );
}

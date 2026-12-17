import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen",
  description: "Unsere AGB für die jeweilige Mandantengruppe zum Download.",
  alternates: { canonical: "/rechtliches/agb" },
};

export default function Page() {
  return (
    <div className="mdfu">
      {" "}
      <section style={{ background: "#151743", color: "#ffffff" }}>
        {" "}
        <div className="wrap-s stack">
          {" "}
          <nav className="crumb" aria-label="Brotkrumen">
            <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Rechtliches</span>
          </nav>{" "}
          <h1 className="h1" style={{ fontSize: "48px" }}>
            Allgemeine Geschäftsbedingungen
          </h1>{" "}
          <p className="lead" style={{ color: "#e4e5f0", maxWidth: "720px" }}>
            Unsere AGB für die jeweilige Mandantengruppe zum Download.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap">
          <div className="prose">
            {" "}
            <div className="grid-3" style={{ width: "100%" }}>
              {" "}
              <a className="card" href="#">
                <span className="tag-o">.docx</span>
                <h3 className="h3">AGB für Endkunden</h3>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "8px",
                    alignItems: "center",
                    fontWeight: "600",
                    fontSize: "14px",
                    color: "#151743",
                  }}
                >
                  Herunterladen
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
              <a className="card" href="#">
                <span className="tag-o">.docx · 16.04.25</span>
                <h3 className="h3">AGB für Rechtsanwälte</h3>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "8px",
                    alignItems: "center",
                    fontWeight: "600",
                    fontSize: "14px",
                    color: "#151743",
                  }}
                >
                  Herunterladen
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
              <a className="card" href="#">
                <span className="tag-o">.docx · 16.04.25</span>
                <h3 className="h3">AGB für Steuerberater</h3>
                <span
                  style={{
                    display: "inline-flex",
                    gap: "8px",
                    alignItems: "center",
                    fontWeight: "600",
                    fontSize: "14px",
                    color: "#151743",
                  }}
                >
                  Herunterladen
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
            </div>
          </div>
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

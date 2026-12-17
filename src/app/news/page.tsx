import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "News",
  description: "Hintergründe, Praxistipps und Gesetzesänderungen – verständlich aufbereitet von unseren Experten.",
  alternates: { canonical: "/news" },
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
              <span aria-hidden="true">/</span> <span>News</span>
            </nav>{" "}
            <p className="eyebrow">News</p> <h1 className="h1">Aktuelles aus Steuern, Recht und Gründung</h1>{" "}
            <p className="lead">
              Hintergründe, Praxistipps und Gesetzesänderungen – verständlich aufbereitet von unseren Experten.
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
          <div className="row" aria-label="Kategorien">
            {" "}
            <a className="btn" href="#">
              Alle
            </a>
            <a className="btn btn-o" href="#">
              Steuern
            </a>
            <a className="btn btn-o" href="#">
              Vorratsgesellschaften
            </a>
            <a className="btn btn-o" href="#">
              Gesellschaftsrecht
            </a>{" "}
          </div>{" "}
          <div className="grid-3">
            <a className="card" href="#">
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Beitragsbild
              </div>
              <div className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Steuern</span>
                <span className="small">02.09.2025</span>
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Hong Kong, Dubai – die weltweite Jagd des Finanzamtes nach deutschen Influencern
              </h3>
              <p className="p">Wie deutsche Behörden Steuerpflichtige auch im Ausland verfolgen.</p>
              <span
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  gap: "8px",
                  alignItems: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#151743",
                }}
              >
                Weiterlesen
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
            </a>
            <a className="card" href="#">
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Beitragsbild
              </div>
              <div className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Vorratsgesellschaften</span>
                <span className="small">26.08.2025</span>
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Kaufen Sie keine Vorratsgesellschaft, außer…
              </h3>
              <p className="p">Wann sich der Kauf lohnt – und wann nicht.</p>
              <span
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  gap: "8px",
                  alignItems: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#151743",
                }}
              >
                Weiterlesen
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
            </a>
            <a className="card" href="#">
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Beitragsbild
              </div>
              <div className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Steuern</span>
                <span className="small">20.08.2025</span>
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Doppelbesteuerungsabkommen – was bedeutet das genau und was ist zu beachten?
              </h3>
              <p className="p">Die Grundlagen der DBA verständlich erklärt.</p>
              <span
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  gap: "8px",
                  alignItems: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#151743",
                }}
              >
                Weiterlesen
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
            </a>
            <a className="card" href="#">
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Beitragsbild
              </div>
              <div className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Vorratsgesellschaften</span>
                <span className="small">12.08.2025</span>
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Der Unterschied zwischen Mantel- und Vorratsgesellschaft – Was Sie wissen sollten
              </h3>
              <p className="p">Zwei Begriffe, die oft verwechselt werden.</p>
              <span
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  gap: "8px",
                  alignItems: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#151743",
                }}
              >
                Weiterlesen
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
            </a>
            <a className="card" href="#">
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Beitragsbild
              </div>
              <div className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Gesellschaftsrecht</span>
                <span className="small">04.08.2025</span>
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                Die vermögensverwaltende GmbH, die Aktien und das Trading – eine Geschichte voller Missverständnisse
              </h3>
              <p className="p">Was beim Handel über eine GmbH wirklich gilt.</p>
              <span
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  gap: "8px",
                  alignItems: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#151743",
                }}
              >
                Weiterlesen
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
            </a>
            <a className="card" href="#">
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "16 / 9",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                }}
              >
                Beitragsbild
              </div>
              <div className="row" style={{ gap: "12px" }}>
                <span className="tag-o">Steuern</span>
                <span className="small">21.07.2025</span>
              </div>
              <h3 className="h3" style={{ fontSize: "22px" }}>
                In welchem europäischen Land fallen die niedrigsten Steuern für Unternehmen an?
              </h3>
              <p className="p">Unternehmenssteuern in Europa im Vergleich.</p>
              <span
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  gap: "8px",
                  alignItems: "center",
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#151743",
                }}
              >
                Weiterlesen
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
            </a>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

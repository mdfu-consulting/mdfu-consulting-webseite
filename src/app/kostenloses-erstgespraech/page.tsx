import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Kostenloses Erstgespräch",
  description:
    "Sprechen Sie persönlich oder per Zoom direkt mit einem in Deutschland zugelassenen Steuerberater oder Rechtsanwalt – kostenlos, unverbindlich und ohne Verkaufsgespräch.",
  alternates: { canonical: "/kostenloses-erstgespraech" },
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Kostenloses Erstgespräch</span>
            </nav>{" "}
            <p className="eyebrow">Kostenloses Erstgespräch</p> <h1 className="h1">Machen Sie Ihren ersten Schritt</h1>{" "}
            <p className="lead">
              Sprechen Sie persönlich oder per Zoom direkt mit einem in Deutschland zugelassenen Steuerberater oder
              Rechtsanwalt – kostenlos, unverbindlich und ohne Verkaufsgespräch.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <a className="btn btn-l" href="#termin">
                Termin wählen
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
              <a className="btn btn-lo" href="tel:+493075437491">
                +49 30 75437491
              </a>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="termin">
        {" "}
        <div className="wrap split">
          {" "}
          <div className="stack-l">
            {" "}
            <div className="stack">
              <p className="eyebrow">Warum ein Erstgespräch?</p>
              <h2 className="h2">Gute Entscheidungen beginnen mit guter Beratung</h2>
            </div>{" "}
            <div className="stack-l">
              {" "}
              <div className="step">
                <span className="n">01</span>
                <h3 className="h3">Kein gefährliches Halbwissen</h3>
                <p className="p">Fehler bei der Gründung können teuer werden – bis hin zur Insolvenz.</p>
              </div>{" "}
              <div className="step">
                <span className="n">02</span>
                <h3 className="h3">Kostenlos und unverbindlich</h3>
                <p className="p">Sie gehen keinerlei Verpflichtung ein.</p>
              </div>{" "}
              <div className="step">
                <span className="n">03</span>
                <h3 className="h3">Fachliche Einschätzung</h3>
                <p className="p">Sie erhalten eine ehrliche Einschätzung und konkrete Hinweise.</p>
              </div>{" "}
            </div>{" "}
            <div className="stack" style={{ gap: "4px" }}>
              <a
                href="tel:+493075437491"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "26px",
                  letterSpacing: "-0.05em",
                  color: "#151743",
                  textDecoration: "none",
                  padding: "6px 0",
                }}
              >
                +49 30 75437491
              </a>
              <a href="mailto:kontakt@mdfu-consulting.de" style={{ padding: "6px 0" }}>
                kontakt@mdfu-consulting.de
              </a>
            </div>{" "}
          </div>{" "}
          <form className="card" aria-label="Termin anfragen" style={{ gap: "20px" }}>
            {" "}
            <h3 className="h3">Termin anfragen</h3>{" "}
            <label className="field">
              Name
              <input type="text" autoComplete="name" />
            </label>{" "}
            <label className="field">
              E-Mail
              <input type="email" autoComplete="email" />
            </label>{" "}
            <label className="field">
              Telefon
              <input type="tel" autoComplete="tel" />
            </label>{" "}
            <label className="field">
              Thema
              <select>
                <option>Firmengründung</option>
                <option>Betriebsbörse</option>
                <option>{"Unternehmens- & IT-Beratung"}</option>
                <option>Steuerberatung</option>
                <option>Rechtsberatung</option>
              </select>
            </label>{" "}
            <label className="field">
              Gesprächsart
              <select>
                <option>Video (Zoom)</option>
                <option>Persönlich in Berlin</option>
                <option>Telefon</option>
              </select>
            </label>{" "}
            <label className="field">
              Ihr Anliegen<textarea></textarea>
            </label>{" "}
            <button className="btn" type="button" style={{ justifyContent: "center" }}>
              Termin anfragen
            </button>{" "}
            <span className="small">Auf der Live-Seite wird hier das Buchungs-Widget eingebunden.</span>{" "}
          </form>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Lieber direkt sprechen?" />{" "}
    </div>
  );
}

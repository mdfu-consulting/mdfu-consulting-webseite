import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Antworten auf die wichtigsten Fragen rund um Gründung, Betriebsbörse, Steuern und Recht. Ihre Frage ist nicht dabei? Rufen Sie uns an.",
  alternates: { canonical: "/ueber-uns/faq" },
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
              <span aria-hidden="true">/</span> <span>FAQ</span>
            </nav>{" "}
            <p className="eyebrow">FAQ</p> <h1 className="h1">Häufig gestellte Fragen</h1>{" "}
            <p className="lead">
              Antworten auf die wichtigsten Fragen rund um Gründung, Betriebsbörse, Steuern und Recht. Ihre Frage ist
              nicht dabei? Rufen Sie uns an.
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
              Betriebsbörse
            </a>
            <a className="btn btn-o" href="#">
              {"Unternehmens- & IT-Beratung"}
            </a>
            <a className="btn btn-o" href="#">
              Steuerberatung
            </a>
            <a className="btn btn-o" href="#">
              Rechtsberatung
            </a>
            <a className="btn btn-o" href="#">
              Über uns
            </a>
            <a className="btn btn-o" href="#">
              Firmengründungen
            </a>{" "}
          </div>{" "}
          <div className="faq">
            <details>
              <summary>Wie viel Kapital muss bei einer GmbH eingesetzt werden?</summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Firmengründungen
                </span>
                <br />
                Mindestens 25.000 € Stammkapital; die Hälfte muss vor der Anmeldung zum Handelsregister eingezahlt sein.
              </p>
            </details>
            <details>
              <summary>Welche Haftungen können die GmbH-Geschäftsführung treffen?</summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Rechtsberatung
                </span>
                <br />
                Unter anderem gegenüber Gläubigern, Behörden und Gesellschaftern – etwa bei verspäteter
                Insolvenzanmeldung oder nicht abgeführten Steuern.
              </p>
            </details>
            <details>
              <summary>
                In welcher Höhe und wie kann am besten das Kapital für die Unternehmensgründung aufgebracht werden?
              </summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Steuerberatung
                </span>
                <br />
                Planen Sie Liquidität, Investitionen, Nebenkosten und eine Reserve ein und decken Sie den Rest über
                Fremdkapital.
              </p>
            </details>
            <details>
              <summary>Was muss ich vor einer Firmengründung beachten?</summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Firmengründungen
                </span>
                <br />
                Klären Sie Geschäftsidee, nötige Erlaubnisse und die passende Rechtsform – Steuern und Haftung spielen
                dabei die größte Rolle.
              </p>
            </details>
            <details>
              <summary>
                Welche Vorteile hat eine Vorratsgesellschaft gegenüber der Neugründung einer Gesellschaft?
              </summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Betriebsbörse
                </span>
                <br />
                Sie ist bereits eingetragen: Die Haftung ist von Anfang an beschränkt, Register- und oft auch
                Steuernummer liegen vor.
              </p>
            </details>
            <details>
              <summary>Vorratsgesellschaft oder Mantelgesellschaft: Was ist der Unterschied?</summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Betriebsbörse
                </span>
                <br />
                Eine Vorratsgesellschaft war nie aktiv; ein Mantel war früher geschäftlich tätig und ruht heute
                weitgehend.
              </p>
            </details>
            <details>
              <summary>Was ist eine Vorratsgesellschaft?</summary>
              <p>
                <span className="tag-o" style={{ display: "inline-block", marginBottom: "10px" }}>
                  Betriebsbörse
                </span>
                <br />
                Eine im Voraus gegründete, eingetragene Gesellschaft ohne bisherige Geschäftstätigkeit, die ein Käufer
                übernimmt und sofort nutzt.
              </p>
            </details>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Noch Fragen offen?" />{" "}
    </div>
  );
}

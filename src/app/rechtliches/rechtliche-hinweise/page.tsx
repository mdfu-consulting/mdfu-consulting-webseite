import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Rechtliche Hinweise",
  description: "Die MDFU ist Unternehmensberater und leistet selbst keine Rechts- oder Steuerberatung.",
  alternates: { canonical: "/rechtliches/rechtliche-hinweise" },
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
            Rechtliche Hinweise
          </h1>{" "}
          <p className="lead" style={{ color: "#e4e5f0", maxWidth: "720px" }}>
            Die MDFU ist Unternehmensberater und leistet selbst keine Rechts- oder Steuerberatung.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap">
          <div className="prose">
            <p>
              Die Inhalte dieser Website dienen der unverbindlichen Information und ersetzen keine individuelle Rechts-
              oder Steuerberatung. Rechts- und Steuerberatung erbringen ausschließlich zugelassene Partnerkanzleien.
            </p>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
          </div>
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

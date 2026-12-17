import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Hinweise zur Geldwäscheprävention",
  description: "Welche Sorgfaltspflichten nach dem Geldwäschegesetz für unsere Leistungen gelten.",
  alternates: { canonical: "/rechtliches/gwg" },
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
            Hinweise zur Geldwäscheprävention
          </h1>{" "}
          <p className="lead" style={{ color: "#e4e5f0", maxWidth: "720px" }}>
            Welche Sorgfaltspflichten nach dem Geldwäschegesetz für unsere Leistungen gelten.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap">
          <div className="prose">
            <h2>Unsere gesetzlichen Pflichten</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>Was das für Sie bedeutet</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>Barzahlung und Zahlungen in Kryptowährungen</h2>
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

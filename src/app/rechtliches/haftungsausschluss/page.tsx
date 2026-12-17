import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Haftungsausschluss",
  description: "In welchem Umfang wir für Inhalte, Links, Bilder und Produktinformationen haften.",
  alternates: { canonical: "/rechtliches/haftungsausschluss" },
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
            Haftungsausschluss
          </h1>{" "}
          <p className="lead" style={{ color: "#e4e5f0", maxWidth: "720px" }}>
            In welchem Umfang wir für Inhalte, Links, Bilder und Produktinformationen haften.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap">
          <div className="prose">
            <h2>Allgemeines</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>Haftung für Links</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>Bilder und Grafiken</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>Urheberrecht</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>Leistungs- und Produktinformationen</h2>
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

import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Angaben gemäß § 5 DDG.",
  alternates: { canonical: "/impressum" },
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
            Impressum
          </h1>{" "}
          <p className="lead" style={{ color: "#e4e5f0", maxWidth: "720px" }}>
            Angaben gemäß § 5 DDG.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap">
          <div className="prose">
            {" "}
            <dl className="dl">
              {" "}
              <dt>Anbieter</dt>
              <dd>MDFU Mitteldeutsche Gesellschaft für Unternehmens- und IT-Beratung mbH</dd> <dt>Anschrift</dt>
              <dd>Droysenstraße 5, 10629 Berlin</dd> <dt>Geschäftsführung</dt>
              <dd>Rossano L. Sousa</dd> <dt>Registergericht</dt>
              <dd>Amtsgericht Berlin, HRB 273127</dd> <dt>USt-IdNr.</dt>
              <dd>DE456236868</dd> <dt>Steuernummer</dt>
              <dd>27/437/50930</dd> <dt>Telefon</dt>
              <dd>
                <a href="tel:+493075437491">+49 30 75437491</a>
              </dd>{" "}
              <dt>Fax</dt>
              <dd>+49 30 75437498</dd> <dt>E-Mail</dt>
              <dd>
                <a href="mailto:kontakt@mdfu-consulting.de">kontakt@mdfu-consulting.de</a>
              </dd>{" "}
            </dl>
          </div>
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

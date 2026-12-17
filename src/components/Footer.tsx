import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="ft"
      style={{ background: "#151743", color: "#ffffff", fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em" }}
    >
      {" "}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "72px 32px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}
      >
        {" "}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
          {" "}
          <div style={{ flex: "1 1 300px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
            {" "}
            <img
              src="/logo-mdfu-weiss.png"
              alt="MDFU"
              width="134"
              height="40"
              style={{ width: "134px", height: "40px", alignSelf: "flex-start" }}
            />{" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {" "}
              <a
                href="tel:+493075437491"
                style={{
                  color: "#ffffff",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "26px",
                  letterSpacing: "-0.05em",
                  padding: "6px 0",
                }}
              >
                +49 30 75437491
              </a>{" "}
              <a href="mailto:kontakt@mdfu-consulting.de" style={{ color: "#ffffff", padding: "6px 0" }}>
                kontakt@mdfu-consulting.de
              </a>{" "}
              <span style={{ fontSize: "14px", color: "#c9cbe0", paddingTop: "6px" }}>
                Droysenstraße 5, 10629 Berlin · Support täglich 9–18 Uhr
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <nav aria-label="Leistungen" className="ft-col">
            {" "}
            <span className="ft-h">Leistungen</span>{" "}
            <Link href="/leistungen/geschaeftsfuehrer-suche">Geschäftsführer-Suche</Link>{" "}
            <Link href="/leistungen/gesellschafter-suche">Gesellschafter-Suche</Link>{" "}
            <Link href="/leistungen/mantel-und-vorratsfirmen">{"Mantel- & Vorratsfirmen"}</Link>{" "}
            <Link href="/leistungen/firmengruendung">Firmengründung</Link>{" "}
          </nav>{" "}
          <nav aria-label="Betriebsbörse" className="ft-col">
            {" "}
            <span className="ft-h">Betriebsbörse</span> <Link href="/unternehmensboerse">Unternehmen kaufen</Link>{" "}
            <Link href="/unternehmen-verkaufen">Unternehmen verkaufen</Link>{" "}
            <Link href="/leistungen/unternehmens-rating">Unternehmens-Rating</Link>{" "}
          </nav>{" "}
          <nav aria-label="Kunden" className="ft-col">
            {" "}
            <span className="ft-h">Kunden</span> <Link href="/ueber-uns/kunden">{"Neugründungen & Startups"}</Link>{" "}
            <Link href="/ueber-uns/kunden">Diskretionsbewusste Kunden</Link>{" "}
            <Link href="/ueber-uns/kunden">{"Rechtsanwälte & Treuhänder"}</Link>{" "}
          </nav>{" "}
          <nav aria-label="Mehr" className="ft-col">
            {" "}
            <span className="ft-h">Mehr</span> <Link href="/ueber-uns/faq">FAQ</Link> <Link href="/news">News</Link>{" "}
            <Link href="/karriere">Karriere</Link> <Link href="/kostenloses-erstgespraech">Kontakt</Link>{" "}
          </nav>{" "}
        </div>{" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <span style={{ fontSize: "14px", fontWeight: "600" }}>{"Bewertungen & Verzeichnisse"}</span>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px" }}>
            {" "}
            <div
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid #34376b",
                color: "#e4e5f0",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Trustpilot
            </div>{" "}
            <div
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid #34376b",
                color: "#e4e5f0",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              ProvenExpert
            </div>{" "}
            <div
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid #34376b",
                color: "#e4e5f0",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Brainguide
            </div>{" "}
            <div
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid #34376b",
                color: "#e4e5f0",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              DIFU
            </div>{" "}
            <div
              style={{
                width: "100%",
                height: "48px",
                border: "1px solid #34376b",
                color: "#e4e5f0",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Creditreform
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div
          style={{
            borderTop: "1px solid #34376b",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "13px",
            color: "#c9cbe0",
          }}
        >
          {" "}
          <span style={{ padding: "6px 0" }}>© 2026 MDFU GmbH</span>{" "}
          <nav aria-label="Rechtliches" style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {" "}
            <Link href="/datenschutz" style={{ padding: "6px 0" }}>
              Datenschutz
            </Link>{" "}
            <Link href="/impressum" style={{ padding: "6px 0" }}>
              Impressum
            </Link>{" "}
            <Link href="/rechtliches/haftungsausschluss" style={{ padding: "6px 0" }}>
              Haftungsausschluss
            </Link>{" "}
            <Link href="/rechtliches/gwg" style={{ padding: "6px 0" }}>
              GWG
            </Link>{" "}
            <Link href="/rechtliches/rechtliche-hinweise" style={{ padding: "6px 0" }}>
              Rechtliche Hinweise
            </Link>{" "}
            <Link href="/rechtliches/agb" style={{ padding: "6px 0" }}>
              AGB
            </Link>{" "}
          </nav>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}

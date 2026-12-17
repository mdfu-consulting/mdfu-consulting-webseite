import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import ListingCard from "@/components/ListingCard";
import { getListings } from "@/lib/listings";

export const metadata: Metadata = {
  title: { absolute: "MDFU Consulting – Gründung, Steuer- und Rechtsberatung" },
  description: "",
  alternates: { canonical: "/" },
};

export const revalidate = 60;

export default async function Page() {
  const listings = (await getListings()).slice(0, 3);
  return (
    <div
      style={{
        width: "100%",
        background: "#ffffff",
        color: "#1e1e1e",
        fontFamily: "'Inter', sans-serif",
        fontSize: "16px",
        lineHeight: "1.3",
        letterSpacing: "-0.02em",
      }}
    >
      {" "}
      <section id="top" style={{ background: "#151743", color: "#ffffff" }}>
        {" "}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "96px 32px",
            display: "flex",
            flexWrap: "wrap",
            gap: "64px",
            alignItems: "center",
          }}
        >
          {" "}
          <div style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
            {" "}
            <p
              style={{
                margin: "0",
                fontSize: "14px",
                fontWeight: "500",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#c9cbe0",
              }}
            >
              {"Gründungsexperten, Steuerberater & Rechtsanwälte helfen Ihnen"}
            </p>{" "}
            <h1
              style={{
                margin: "0",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: "400",
                fontSize: "60px",
                lineHeight: "1.1",
                letterSpacing: "-0.05em",
              }}
            >
              Gründen, Digitalisieren, Neustarten – mit uns kein Problem!
            </h1>{" "}
            <p style={{ margin: "0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.5", color: "#e4e5f0" }}>
              Die MDFU ist der starke Partner für Unternehmer und für alle, die eine Idee haben und sie umsetzen wollen
              – von der Gründung über die laufende Beratung bis zur Nachfolge.
            </p>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", paddingTop: "8px" }}>
              {" "}
              <Link
                href="/kostenloses-erstgespraech"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  height: "52px",
                  padding: "0 24px",
                  background: "#ffffff",
                  color: "#151743",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                Kostenloses Erstgespräch{" "}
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
              </Link>{" "}
              <Link
                href="/leistungen/sofortgruendung"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  height: "52px",
                  padding: "0 24px",
                  border: "1px solid #ffffff",
                  color: "#ffffff",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                Sofortgründung
              </Link>{" "}
            </div>{" "}
            <a
              href="#"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#ffffff",
                fontSize: "14px",
                padding: "12px 0",
                alignSelf: "flex-start",
              }}
            >
              {" "}
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              >
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>{" "}
              Unsere Bewertungen auf Trustpilot
            </a>{" "}
          </div>{" "}
          <div style={{ flex: "1 1 380px", minWidth: "0" }}>
            {" "}
            <div
              data-picture-slot=""
              style={{
                width: "100%",
                aspectRatio: "4 / 5",
                background: "#23265a",
                color: "#c9cbe0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
              }}
            >
              Hero-Bild
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section aria-label="Kunden" style={{ borderBottom: "1px solid #e6e7ea" }}>
        {" "}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "40px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {" "}
          <p style={{ margin: "0", fontSize: "14px", color: "#5f646c", textAlign: "center" }}>
            Unternehmen, die uns vertrauen
          </p>{" "}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "24px",
              alignItems: "center",
            }}
          >
            {" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#fdfdfd",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Kill the Dragon
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#fdfdfd",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Rimalan Capital
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#fdfdfd",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              First Financial
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#fdfdfd",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Pro Beton Stahl
            </div>{" "}
            <div
              data-picture-slot="contain"
              style={{
                width: "100%",
                height: "56px",
                background: "#fdfdfd",
                border: "1px solid #eeeff1",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              Mazaru
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="ueber">
        {" "}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "96px 32px",
            display: "flex",
            flexWrap: "wrap",
            gap: "64px",
            alignItems: "center",
          }}
        >
          {" "}
          <div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {" "}
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#151743",
                }}
              >
                Über die MDFU
              </p>{" "}
              <h2
                style={{
                  margin: "0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: "400",
                  fontSize: "40px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.05em",
                  color: "#151743",
                }}
              >
                Beratung aus einer Hand – unternehmerisch, steuerlich und rechtlich.
              </h2>{" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.5" }}>
                Gründungsexperten, Steuerberater und Rechtsanwälte arbeiten bei uns zusammen. So begleiten wir
                Unternehmer bei Gründung, Wachstum, Digitalisierung, Kauf und Verkauf von Gesellschaften – mit kurzen
                Wegen und einem festen Ansprechpartner.
              </p>{" "}
            </div>{" "}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "1px",
                background: "#e6e7ea",
                border: "1px solid #e6e7ea",
              }}
            >
              {" "}
              <div
                style={{ background: "#ffffff", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {" "}
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "48px",
                    lineHeight: "1",
                    letterSpacing: "-0.05em",
                    color: "#151743",
                  }}
                >
                  350+
                </span>{" "}
                <span style={{ fontSize: "14px", color: "#5f646c" }}>Mandanten</span>{" "}
              </div>{" "}
              <div
                style={{ background: "#ffffff", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {" "}
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "48px",
                    lineHeight: "1",
                    letterSpacing: "-0.05em",
                    color: "#151743",
                  }}
                >
                  219
                </span>{" "}
                <span style={{ fontSize: "14px", color: "#5f646c" }}>Gründungen</span>{" "}
              </div>{" "}
              <div
                style={{ background: "#ffffff", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {" "}
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "48px",
                    lineHeight: "1",
                    letterSpacing: "-0.05em",
                    color: "#151743",
                  }}
                >
                  72
                </span>{" "}
                <span style={{ fontSize: "14px", color: "#5f646c" }}>{"M&A-Transaktionen"}</span>{" "}
              </div>{" "}
              <div
                style={{ background: "#ffffff", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {" "}
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "48px",
                    lineHeight: "1",
                    letterSpacing: "-0.05em",
                    color: "#151743",
                  }}
                >
                  87
                </span>{" "}
                <span style={{ fontSize: "14px", color: "#5f646c" }}>verfügbare Gesellschaften</span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div style={{ flex: "1 1 420px", minWidth: "0" }}>
            {" "}
            <div
              data-picture-slot=""
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                background: "#eef0f6",
                color: "#5f646c",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
              }}
            >
              Foto Bürogebäude
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section
        id="leistungen"
        style={{ background: "#fdfdfd", borderTop: "1px solid #e6e7ea", borderBottom: "1px solid #e6e7ea" }}
      >
        {" "}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "96px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "48px",
          }}
        >
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
            {" "}
            <p
              style={{
                margin: "0",
                fontSize: "14px",
                fontWeight: "500",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#151743",
              }}
            >
              Leistungen
            </p>{" "}
            <h2
              style={{
                margin: "0",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: "400",
                fontSize: "40px",
                lineHeight: "1.2",
                letterSpacing: "-0.05em",
                color: "#151743",
              }}
            >
              Drei Disziplinen, ein Team.
            </h2>{" "}
          </div>{" "}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {" "}
            <article
              style={{
                background: "#ffffff",
                border: "1px solid #e6e7ea",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {" "}
              <svg
                aria-hidden="true"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#151743"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="12" />
                <path d="M8 20h8" />
                <path d="M12 16v4" />
              </svg>{" "}
              <h3
                style={{
                  margin: "0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: "400",
                  fontSize: "26px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.05em",
                  color: "#151743",
                }}
              >
                {"Unternehmens- & IT-Beratung"}
              </h3>{" "}
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "1px solid #eeeff1",
                }}
              >
                {" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/geschaeftsfuehrer-suche"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    Geschäftsführer-Suche
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/digitalisierungsberatung"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"KI- & Digitalisierungsberatung"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/it-security-auditing"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"IT-Security & Auditing"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/externer-datenschutzbeauftragter"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    Externer Datenschutzbeauftragter
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
              </ul>{" "}
            </article>{" "}
            <article
              style={{
                background: "#ffffff",
                border: "1px solid #e6e7ea",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {" "}
              <svg
                aria-hidden="true"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#151743"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="3" width="14" height="18" />
                <path d="M9 7h6" />
                <path d="M9 11h1M14 11h1M9 15h1M14 15h1" />
              </svg>{" "}
              <h3
                style={{
                  margin: "0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: "400",
                  fontSize: "26px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.05em",
                  color: "#151743",
                }}
              >
                Steuerberatung
              </h3>{" "}
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "1px solid #eeeff1",
                }}
              >
                {" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/foerdermittel-und-zuschuesse"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Fördermittel & Zuschüsse"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/firmengruendung"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Gründung & Erweiterung"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/unternehmens-rating"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    Unternehmens-Rating
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/wegzugsbesteuerung-dba"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Wegzugbesteuerung & DBA"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
              </ul>{" "}
            </article>{" "}
            <article
              style={{
                background: "#ffffff",
                border: "1px solid #e6e7ea",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "24px",
              }}
            >
              {" "}
              <svg
                aria-hidden="true"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#151743"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3v18" />
                <path d="M7 21h10" />
                <path d="M4 7h16" />
                <path d="M4 7l-2.5 6a3 3 0 0 0 5 0z" />
                <path d="M20 7l-2.5 6a3 3 0 0 0 5 0z" />
              </svg>{" "}
              <h3
                style={{
                  margin: "0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: "400",
                  fontSize: "26px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.05em",
                  color: "#151743",
                }}
              >
                Rechtsberatung
              </h3>{" "}
              <ul
                style={{
                  margin: "0",
                  padding: "0",
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "1px solid #eeeff1",
                }}
              >
                {" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/unternehmens-und-vertragsrecht"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Unternehmens- & Vertragsrecht"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/liquidation"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Liquidation & Insolvenz"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/restrukturierung-und-starug"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Restrukturierung & StaRUG"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
                <li style={{ borderBottom: "1px solid #eeeff1" }}>
                  <Link
                    href="/leistungen/umwandlung-und-rechtsformaenderung"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 0",
                      color: "#1e1e1e",
                      textDecoration: "none",
                    }}
                  >
                    {"Umwandlung & Rechtsformänderung"}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#151743"
                      strokeWidth="2"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>{" "}
              </ul>{" "}
            </article>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="boerse">
        {" "}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "96px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "48px",
          }}
        >
          {" "}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "24px",
            }}
          >
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
              {" "}
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "500",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#151743",
                }}
              >
                Unternehmensbörse
              </p>{" "}
              <h2
                style={{
                  margin: "0",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: "400",
                  fontSize: "40px",
                  lineHeight: "1.2",
                  letterSpacing: "-0.05em",
                  color: "#151743",
                }}
              >
                Aktuelle Angebote
              </h2>{" "}
            </div>{" "}
            <Link
              href="/unternehmensboerse"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                height: "48px",
                padding: "0 20px",
                border: "1px solid #151743",
                color: "#151743",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Zur Unternehmensbörse{" "}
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
            </Link>{" "}
          </div>{" "}
          <div className="grid-3">
            {listings.map((l) => (
              <ListingCard key={l.slug} listing={l} />
            ))}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

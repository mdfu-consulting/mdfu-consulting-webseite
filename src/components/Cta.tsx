import Link from "next/link";

/** Kontakt-Band vor dem Footer – auf fast jeder Seite. */
export default function Cta({ heading = "Lassen Sie uns über Ihr Vorhaben sprechen." }: { heading?: string }) {
  return (
    <section className="mdfu alt" style={{ fontFamily: "'Inter', sans-serif" }}>
      {" "}
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "48px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {" "}
        <div className="stack" style={{ flex: "1 1 520px", minWidth: "0" }}>
          {" "}
          <p className="eyebrow">Kostenloses Erstgespräch</p> <h2 className="h2">{heading}</h2>{" "}
          <p className="lead" style={{ maxWidth: "640px" }}>
            Sprechen Sie unverbindlich mit einem in Deutschland zugelassenen Steuerberater oder Rechtsanwalt –
            persönlich oder per Video.
          </p>{" "}
        </div>{" "}
        <div className="stack" style={{ flex: "0 1 340px", minWidth: "0" }}>
          {" "}
          <Link className="btn" href="/kostenloses-erstgespraech">
            Termin vereinbaren{" "}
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
          <a className="btn btn-o" href="tel:+493075437491">
            +49 30 75437491
          </a>{" "}
          <span className="small">Support täglich von 9 bis 18 Uhr</span>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}

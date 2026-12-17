import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mdfu">
      <section className="hero">
        <div className="wrap stack">
          <p className="eyebrow">Fehler 404</p>
          <h1 className="h1">Diese Seite gibt es nicht.</h1>
          <p className="lead">Vielleicht wurde sie verschoben. Über das Menü oder die Startseite finden Sie weiter.</p>
          <div className="row" style={{ paddingTop: 8 }}>
            <Link className="btn btn-l" href="/">
              Zur Startseite
            </Link>
            <Link className="btn btn-lo" href="/kostenloses-erstgespraech">
              Kostenloses Erstgespräch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import ListingCard from "@/components/ListingCard";
import BoerseFilter from "@/components/BoerseFilter";
import { getListings, type ListingFilters } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Unternehmen kaufen",
  description:
    "Unsere Börse bündelt Asset Deals, Beteiligungen und Mantelgesellschaften. Alle Angebote sind geprüft, die Details erhalten Sie nach einer Vertraulichkeitsvereinbarung.",
  alternates: { canonical: "/unternehmensboerse" },
};

export const revalidate = 60;

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const pick = (k: string) => (typeof sp[k] === "string" && sp[k] ? (sp[k] as string) : undefined);
  const filters: ListingFilters = {
    branche: pick("branche"),
    land: pick("land"),
    region: pick("region"),
    art: pick("art"),
  };
  const listings = await getListings(filters);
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
              <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Betriebsbörse</span>
            </nav>{" "}
            <p className="eyebrow">Betriebsbörse</p>{" "}
            <h1 className="h1">Unternehmen kaufen in Deutschland, Österreich und der Schweiz</h1>{" "}
            <p className="lead">
              Unsere Börse bündelt Asset Deals, Beteiligungen und Mantelgesellschaften. Alle Angebote sind geprüft, die
              Details erhalten Sie nach einer Vertraulichkeitsvereinbarung.
            </p>{" "}
            <div className="row" style={{ paddingTop: "8px" }}>
              <a className="btn btn-l" href="#angebote">
                Zu den Angeboten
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
              <Link className="btn btn-lo" href="/kostenloses-erstgespraech">
                Individualsuche
              </Link>
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id="angebote">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Aktuelle Angebote</p>
            <h2 className="h2">Finden Sie Ihr nächstes Unternehmen</h2>
          </div>{" "}
          <BoerseFilter filters={filters} />{" "}
          {listings.length > 0 ? (
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))" }}>
              {listings.map((l) => (
                <ListingCard key={l.slug} listing={l} />
              ))}
            </div>
          ) : (
            <p className="lead">
              Zu diesen Filtern gibt es gerade keine Angebote.{" "}
              <Link href="/unternehmensboerse">Filter zurücksetzen</Link>
            </p>
          )}{" "}
        </div>{" "}
      </section>{" "}
      <section className="alt">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Der Ablauf</p>
            <h2 className="h2">Vom Interesse zur Übernahme</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="step">
              <span className="n">SCHRITT 1</span>
              <h3 className="h3">{"Prüfung & NDA"}</h3>
              <p className="p">Wir prüfen Ihr Kaufinteresse und Sie unterzeichnen eine Vertraulichkeitsvereinbarung.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 2</span>
              <h3 className="h3">Due Diligence</h3>
              <p className="p">Sie erhalten die Unterlagen und prüfen das Unternehmen mit unseren Experten.</p>
            </div>
            <div className="step">
              <span className="n">SCHRITT 3</span>
              <h3 className="h3">Begleitete Übergabe</h3>
              <p className="p">Vertrag, Notar und Übergabe – wir begleiten bis zum Schluss.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className="">
        {" "}
        <div className="wrap stack-l">
          {" "}
          <div className="stack narrow">
            <p className="eyebrow">Nicht das Passende dabei?</p>
            <h2 className="h2">Mehr aus der Betriebsbörse</h2>
          </div>{" "}
          <div className="grid-3">
            <div className="card">
              <h3 className="h3">Individualsuche</h3>
              <p className="p">
                Wir suchen gezielt nach Unternehmen, die zu Ihren Kriterien passen – auch abseits der öffentlichen
                Inserate.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">Unternehmen verkaufen</h3>
              <p className="p">Sie möchten selbst verkaufen? Erstellen Sie in wenigen Minuten ein Inserat.</p>
            </div>
            <div className="card">
              <h3 className="h3">Unternehmens-Rating</h3>
              <p className="p">Lassen Sie den Wert eines Unternehmens vor dem Kauf neutral bewerten.</p>
            </div>
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <Cta heading="Bereit für den nächsten Schritt?" />{" "}
    </div>
  );
}

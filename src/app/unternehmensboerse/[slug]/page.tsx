import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import { getListing } from "@/lib/listings";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = await getListing(slug);
  if (!l) return { title: "Inserat nicht gefunden" };
  return { title: l.title, description: `${l.category} · ${l.location} · ${l.price_label}` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const l = await getListing(slug);
  if (!l) notFound();

  const facts: [string, string][] = [
    ["Branche", l.category],
    ["Standort", l.location],
    ["Land", l.country],
    ["Art", l.deal_type],
    ["Preis", l.price_label],
  ];

  return (
    <div className="mdfu">
      <section className="hero">
        <div className="wrap stack">
          <nav className="crumb" aria-label="Brotkrumen">
            <Link href="/">Start</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/unternehmensboerse">Betriebsbörse</Link> <span aria-hidden="true">/</span>{" "}
            <span>{l.title}</span>
          </nav>
          <p className="eyebrow">{l.category}</p>
          <h1 className="h1">{l.title}</h1>
          <p className="lead">{l.location}</p>
        </div>
      </section>
      <section>
        <div className="wrap split">
          <div className="stack-l">
            {l.image_url ? (
              <img
                src={l.image_url}
                alt=""
                style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div
                data-picture-slot=""
                style={{
                  width: "100%",
                  aspectRatio: "3 / 2",
                  background: "#eef0f6",
                  color: "#5f646c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                }}
              >
                Bild folgt
              </div>
            )}
            <p className="lead">
              {l.summary ??
                "Die vollständigen Unterlagen erhalten Sie nach Prüfung Ihres Interesses und Unterzeichnung einer Vertraulichkeitsvereinbarung."}
            </p>
          </div>
          <div className="card" style={{ gap: 20 }}>
            <h2 className="h3">Eckdaten</h2>
            <dl className="dl">
              {facts.map(([k, v]) => (
                <div key={k} style={{ display: "contents" }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href="/kostenloses-erstgespraech">
              Unterlagen anfragen
            </Link>
            <Link className="btn btn-o" href="/unternehmensboerse">
              Zurück zur Börse
            </Link>
          </div>
        </div>
      </section>
      <Cta heading="Interesse an diesem Unternehmen?" />
    </div>
  );
}

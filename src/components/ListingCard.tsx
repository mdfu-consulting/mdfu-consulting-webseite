import Link from "next/link";
import type { Listing } from "@/lib/listings";

const Arrow = () => (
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
);

/** Karte eines Inserats – Startseite und Unternehmensbörse */
export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link className="card" href={`/unternehmensboerse/${listing.slug}`}>
      {listing.image_url ? (
        <img
          src={listing.image_url}
          alt=""
          loading="lazy"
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
            fontSize: 13,
          }}
        >
          Bild folgt
        </div>
      )}
      <span className="tag">{listing.category}</span>
      <h3 className="h3">{listing.title}</h3>
      <span className="small">{listing.location}</span>
      <span className="small">{listing.price_label}</span>
      <span
        style={{
          marginTop: "auto",
          display: "inline-flex",
          gap: 8,
          alignItems: "center",
          fontWeight: 600,
          fontSize: 14,
          color: "#151743",
        }}
      >
        Details ansehen
        <Arrow />
      </span>
    </Link>
  );
}

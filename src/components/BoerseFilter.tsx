import Link from "next/link";
import { FILTER_OPTIONS, type ListingFilters } from "@/lib/listings";

const FIELDS: { name: keyof ListingFilters; label: string; all: string }[] = [
  { name: "branche", label: "Branche", all: "Alle Branchen" },
  { name: "land", label: "Land", all: "Alle Länder" },
  { name: "region", label: "Region", all: "Alle Regionen" },
  { name: "art", label: "Art der Beteiligung", all: "Alle" },
];

/** Filter der Unternehmensbörse – ein normales GET-Formular, funktioniert auch ohne JavaScript. */
export default function BoerseFilter({ filters }: { filters: ListingFilters }) {
  return (
    <form
      className="grid"
      aria-label="Angebote filtern"
      method="get"
      action="/unternehmensboerse#angebote"
      style={{ alignItems: "end" }}
    >
      {FIELDS.map((f) => (
        <label key={f.name} className="field">
          {f.label}
          <select name={f.name} defaultValue={filters[f.name] ?? ""}>
            <option value="">{f.all}</option>
            {FILTER_OPTIONS[f.name].map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
      ))}
      <div className="row">
        <button className="btn" type="submit">
          Filtern
        </button>
        <Link className="btn btn-o" href="/unternehmensboerse#angebote">
          Zurücksetzen
        </Link>
      </div>
    </form>
  );
}

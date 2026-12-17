import { supabase } from "./supabase";

export type Listing = {
  slug: string;
  title: string;
  category: string; // Branche, z. B. "IT & Software"
  location: string; // z. B. "Nähe Nürnberg, Bayern"
  country: "Deutschland" | "Österreich" | "Schweiz" | string;
  region: string | null;
  deal_type: "Asset Deal" | "Beteiligung" | "Mantelgesellschaft" | string;
  price_label: string; // z. B. "Preis auf Anfrage"
  image_url: string | null;
  summary: string | null;
  created_at?: string;
};

export type ListingFilters = { branche?: string; land?: string; region?: string; art?: string };

/** Beispiel-Inserate – werden angezeigt, solange Supabase nicht verbunden ist. */
export const SAMPLE_LISTINGS: Listing[] = [
  {
    slug: "baumaschinenverleih-nuernberg",
    title: "Baumaschinenverleih und Baustoffhandel seit 2001",
    category: "Bau & Handel",
    location: "Nähe Nürnberg, Bayern",
    country: "Deutschland",
    region: "Bayern",
    deal_type: "Asset Deal",
    price_label: "Preis auf Anfrage",
    image_url: null,
    summary: null,
  },
  {
    slug: "sap-beratung-baar",
    title: "SAP-Softwareberatung mit 12 Mitarbeitern",
    category: "IT & Software",
    location: "Baar, Schweiz",
    country: "Schweiz",
    region: "Zug",
    deal_type: "Beteiligung",
    price_label: "Preis auf Anfrage",
    image_url: null,
    summary: null,
  },
  {
    slug: "mantelgesellschaft-it-essen",
    title: "Mantelgesellschaft im IT-Bereich",
    category: "IT & Software",
    location: "Essen, Nordrhein-Westfalen",
    country: "Deutschland",
    region: "Nordrhein-Westfalen",
    deal_type: "Mantelgesellschaft",
    price_label: "Preis auf Anfrage",
    image_url: null,
    summary: null,
  },
  {
    slug: "schweizer-holding-obwalden",
    title: "Schweizer Holding AG, 1 Mio. CHF Aktienkapital",
    category: "Holding",
    location: "Obwalden, Schweiz",
    country: "Schweiz",
    region: "Obwalden",
    deal_type: "Mantelgesellschaft",
    price_label: "Preis auf Anfrage",
    image_url: null,
    summary: null,
  },
  {
    slug: "festzeltverleih-rosenheim",
    title: "Festzeltverleih und Getränkehandel GmbH seit über 20 Jahren",
    category: "Event & Gastronomie",
    location: "Nähe Rosenheim, Bayern",
    country: "Deutschland",
    region: "Bayern",
    deal_type: "Asset Deal",
    price_label: "Preis auf Anfrage",
    image_url: null,
    summary: null,
  },
];

function applyFilters(list: Listing[], f: ListingFilters) {
  return list.filter(
    (l) =>
      (!f.branche || l.category === f.branche) &&
      (!f.land || l.country === f.land) &&
      (!f.region || l.region === f.region) &&
      (!f.art || l.deal_type === f.art),
  );
}

const COLUMNS = "slug,title,category,location,country,region,deal_type,price_label,image_url,summary,created_at";

/** Freigegebene Inserate, neueste zuerst. */
export async function getListings(filters: ListingFilters = {}): Promise<Listing[]> {
  if (!supabase) return applyFilters(SAMPLE_LISTINGS, filters);
  let q = supabase.from("listings").select(COLUMNS).eq("published", true).order("created_at", { ascending: false });
  if (filters.branche) q = q.eq("category", filters.branche);
  if (filters.land) q = q.eq("country", filters.land);
  if (filters.region) q = q.eq("region", filters.region);
  if (filters.art) q = q.eq("deal_type", filters.art);
  const { data, error } = await q;
  if (error) {
    console.error("Supabase: Inserate konnten nicht geladen werden", error.message);
    return [];
  }
  return (data ?? []) as Listing[];
}

export async function getListing(slug: string): Promise<Listing | null> {
  if (!supabase) return SAMPLE_LISTINGS.find((l) => l.slug === slug) ?? null;
  const { data, error } = await supabase
    .from("listings")
    .select(COLUMNS)
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("Supabase: Inserat konnte nicht geladen werden", error.message);
    return null;
  }
  return (data as Listing) ?? null;
}

/** Auswahlwerte für die Filter */
export const FILTER_OPTIONS = {
  branche: ["Automobil", "Bau & Handel", "E-Commerce", "IT & Software", "Event & Gastronomie", "Holding"],
  land: ["Deutschland", "Österreich", "Schweiz"],
  region: ["Bayern", "Berlin", "Nordrhein-Westfalen", "Obwalden", "Zug", "Wien"],
  art: ["Asset Deal", "Beteiligung", "Mantelgesellschaft"],
};

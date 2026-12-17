import type { MetadataRoute } from "next";
import { getListings } from "@/lib/listings";
import routes from "./routes.json";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mdfu-consulting.de";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await getListings();
  return [
    ...(routes as string[]).map((r) => ({
      url: base + r,
      changeFrequency: "monthly" as const,
      priority: r === "/" ? 1 : 0.7,
    })),
    ...listings.map((l) => ({
      url: `${base}/unternehmensboerse/${l.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}

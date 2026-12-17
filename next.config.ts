import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseHost ? [{ protocol: "https", hostname: supabaseHost }] : [],
  },
  async redirects() {
    return [
      // Alte bzw. doppelte Adressen der bisherigen Website
      { source: "/unternehmen-kaufen", destination: "/unternehmensboerse", permanent: true },
    ];
  },
};

export default nextConfig;

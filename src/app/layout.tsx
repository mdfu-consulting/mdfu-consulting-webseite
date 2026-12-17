import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mdfu-consulting.de";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "MDFU Consulting", template: "%s – MDFU Consulting" },
  description:
    "Gründungsexperten, Steuerberater und Rechtsanwälte aus einer Hand: Firmengründung, Betriebsbörse, Steuer- und Rechtsberatung für die DACH-Region.",
  openGraph: { siteName: "MDFU Consulting", locale: "de_DE", type: "website" },
};

export const viewport: Viewport = { themeColor: "#151743" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a className="skip-link" href="#inhalt">
          Zum Inhalt springen
        </a>
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

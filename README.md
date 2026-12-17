# MDFU Consulting – Website

Website von [mdfu-consulting.de](https://www.mdfu-consulting.de), gebaut mit **Next.js** (App Router, TypeScript) und **Supabase** für die Unternehmensbörse. Gestaltung nach dem **MDFU Brand Kit** (Farben, DM Sans / Inter, eckige Kanten).

## Lokal starten

```bash
npm install
cp .env.example .env.local   # Supabase-Werte eintragen (optional)
npm run dev                  # http://localhost:3000
```

Ohne Supabase-Werte zeigt die Börse Beispiel-Inserate (`src/lib/listings.ts`).

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build (prüft auch TypeScript) |
| `npm run typecheck` | Nur Typprüfung |
| `npm run format` | Code mit Prettier formatieren |

## Veröffentlichen mit Vercel

1. Auf [vercel.com](https://vercel.com) **Add New › Project** wählen und dieses Repository importieren. Framework „Next.js“ wird automatisch erkannt.
2. Unter **Environment Variables** eintragen: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.
3. **Deploy**. Danach geht jeder Push auf `main` automatisch live; jeder Pull Request bekommt eine Vorschau-Adresse.
4. Domain: **Project › Settings › Domains** → `mdfu-consulting.de` und `www.mdfu-consulting.de` hinzufügen und die DNS-Einträge beim Domain-Anbieter wie angezeigt setzen.
5. Datenschutz: Region **Frankfurt (fra1)** unter *Settings › Functions* wählen und den Auftragsverarbeitungsvertrag (DPA) abschließen.

## Supabase einrichten

1. Projekt in der Region **Frankfurt (eu-central-1)** anlegen.
2. Im **SQL Editor** nacheinander ausführen:
   - `supabase/migrations/20261217000000_listings.sql` – Tabelle `listings`, Zugriffsregeln, Bild-Bucket
   - `supabase/seed.sql` – optional, die Beispiel-Inserate
3. **Project Settings › API**: URL und `anon`-Key in Vercel bzw. `.env.local` eintragen.

Inserate pflegen: vorerst im **Table Editor** von Supabase (`published = true` macht ein Inserat sichtbar). Bilder in den Bucket `listing-images` hochladen und die öffentliche URL in `image_url` eintragen – Format 3:2. Änderungen erscheinen nach spätestens 60 Sekunden auf der Website.

## Aufbau

```
src/
  app/                  Seiten – jede Adresse ist ein Ordner mit page.tsx
    page.tsx            Startseite
    unternehmensboerse/ Börse (lädt aus Supabase) und [slug]/ Detailseite
    leistungen/…        Leistungsseiten
    ueber-uns/…         Über uns, Team, Netzwerk, Kunden, FAQ
    rechtliches/…       AGB, GWG, Haftungsausschluss, Rechtliche Hinweise
  components/           Header (Dropdowns + Handy-Menü), Footer, Cta, ListingCard, BoerseFilter
  lib/                  navigation.ts (Menü), listings.ts (Börsen-Daten), supabase.ts
  styles/               tokens.css (Brand Kit), mdfu.css (Seitenbausteine), header.css, footer.css
public/                 Logos
supabase/               SQL für Tabelle und Beispieldaten
```

Die Adressen entsprechen der bisherigen Website, damit Google-Rankings und Links erhalten bleiben.

## Noch offen

- Rechtstexte (Datenschutz, Haftungsausschluss, GWG, Rechtliche Hinweise) enthalten gelb markierte Platzhalter – Originaltexte einfügen.
- AGB-Downloads, Bilder (Hero, Team, Partner-Logos, News) und Siegel im Footer ergänzen.
- Formular „Kostenloses Erstgespräch“ ist noch ohne Funktion (Buchungs-Widget oder Supabase-Anbindung).
- Englische Version (`/en`).
- Admin-Bereich für Inserate mit Supabase-Login.

# Hinweise für Claude und Mitwirkende

Website der MDFU (Next.js App Router, TypeScript, Supabase). Sprache der Inhalte: Deutsch (Sie-Form).

## Regeln

- **Design**: Nur Farben, Schriften und Abstände aus dem MDFU Brand Kit (`src/styles/tokens.css`). Markenfarbe `#151743`, Text `#1e1e1e`, Ecken immer eckig (Radius 0). Überschriften DM Sans 400 mit `letter-spacing: -0.05em`, Fließtext Inter.
- **Bausteine wiederverwenden**: Klassen aus `src/styles/mdfu.css` (`.hero`, `.wrap`, `.card`, `.grid`, `.grid-3`, `.step`, `.price`, `.faq`, `.btn`, `.btn-o`, `.btn-l`, `.btn-lo` …) statt neuer Stile.
- **Navigation** nur in `src/lib/navigation.ts` ändern – Desktop-Dropdowns und Handy-Menü lesen beide daraus.
- **Logos**: dunkel `public/logo-mdfu.svg`; auf dunklem Grund (Footer) immer `public/logo-mdfu-weiss.png`.
- **Adressen** der Seiten nicht ändern (SEO). Neue Seite = neuer Ordner unter `src/app/` mit `page.tsx` und `metadata`, zusätzlich in `src/app/routes.json` für die Sitemap.
- **Börse**: Daten nur über `src/lib/listings.ts` lesen. Neue Spalten zuerst als Migration in `supabase/migrations/` anlegen. Row Level Security nie abschalten.
- **Bildplätze** sind `div`s mit `data-picture-slot` – beim Ersetzen durch ein Bild Seitenverhältnis beibehalten.
- Barrierefreiheit: echte `<button>`/`<a>`, `aria-label` an Icon-Buttons, Kontrast ≥ 4.5:1.
- Vor jedem Commit `npm run build` ausführen; Änderungen per Pull Request, nicht direkt auf `main`.

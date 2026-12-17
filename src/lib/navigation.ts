export type NavItem = { label: string; desc: string; href: string };
export type NavMenu = {
  key: "boerse" | "beratung" | "steuer" | "recht" | "ueber";
  label: string;
  items: NavItem[];
  extraTitle?: string;
  extra?: NavItem[];
};

/** Hauptnavigation – Desktop-Dropdowns und Handy-Menü nutzen dieselben Daten. */
export const MENUS: NavMenu[] = [
  {
    key: "boerse",
    label: "Betriebsbörse",
    items: [
      { label: "Unternehmen kaufen", desc: "Firmen, Beteiligungen und Mäntel in DACH", href: "/unternehmensboerse" },
      { label: "Unternehmen verkaufen", desc: "Diskret an geprüfte Käufer verkaufen", href: "/unternehmen-verkaufen" },
      {
        label: "Mantel- & Vorratsfirmen",
        desc: "Sofort einsatzbereite GmbH, UG und AG",
        href: "/leistungen/mantel-und-vorratsfirmen",
      },
      { label: "Sofortgründung", desc: "Online gründen, oft am selben Tag", href: "/leistungen/sofortgruendung" },
      { label: "Unternehmens-Rating", desc: "Was ist Ihr Unternehmen wert?", href: "/leistungen/unternehmens-rating" },
    ],
  },
  {
    key: "beratung",
    label: "Unternehmens- & IT-Beratung",
    items: [
      {
        label: "Geschäftsführer-Suche",
        desc: "Interims- und Treuhandgeschäftsführer",
        href: "/leistungen/geschaeftsfuehrer-suche",
      },
      {
        label: "Gesellschafter-Suche",
        desc: "Treuhänderische Gesellschafter",
        href: "/leistungen/gesellschafter-suche",
      },
      {
        label: "KI- & Digitalisierungsberatung",
        desc: "KI-Tools, Prozesse, Online-Präsenz",
        href: "/leistungen/digitalisierungsberatung",
      },
      {
        label: "IT-Security & Auditing",
        desc: "Schwachstellen finden und schließen",
        href: "/leistungen/it-security-auditing",
      },
      {
        label: "Externer Datenschutzbeauftragter",
        desc: "DSGVO-konform ab 139 € im Monat",
        href: "/leistungen/externer-datenschutzbeauftragter",
      },
      { label: "Virtual Office", desc: "Geschäftsadresse und Büroservice", href: "/leistungen/virtual-office" },
    ],
  },
  {
    key: "steuer",
    label: "Steuerberatung",
    items: [
      { label: "Gründung & Erweiterung", desc: "GmbH, UG, GbR mit Steuerberater", href: "/leistungen/firmengruendung" },
      {
        label: "Fördermittel & Zuschüsse",
        desc: "Zuschüsse und günstige Darlehen",
        href: "/leistungen/foerdermittel-und-zuschuesse",
      },
      {
        label: "Wegzugsbesteuerung & DBA",
        desc: "Steuern beim Umzug ins Ausland",
        href: "/leistungen/wegzugsbesteuerung-dba",
      },
      { label: "Gründung Holding", desc: "Steuerlich optimierte Strukturen", href: "/leistungen/gruendung-holding" },
      { label: "Gründung Stiftung", desc: "Vermögen und Lebenswerk sichern", href: "/leistungen/grundung-stiftung" },
      {
        label: "Unternehmens-Rating",
        desc: "Bewertung durch Wirtschaftsprüfer",
        href: "/leistungen/unternehmens-rating",
      },
    ],
    extraTitle: "Firmengründungen",
    extra: [
      { label: "Gründen in Deutschland", desc: "GmbH, UG oder AG", href: "/leistungen/firmengruendungen/deutschland" },
      {
        label: "Gründen in Österreich",
        desc: "GmbH, FlexKapG oder AG",
        href: "/leistungen/firmengruendungen/firmengruendungen-oesterreich",
      },
      {
        label: "Gründen in der Schweiz",
        desc: "GmbH oder AG",
        href: "/leistungen/firmengruendungen/firmengruendungen-schweiz",
      },
    ],
  },
  {
    key: "recht",
    label: "Rechtsberatung",
    items: [
      {
        label: "Unternehmens- & Vertragsrecht",
        desc: "Verträge, AGB, Gesellschaftsrecht",
        href: "/leistungen/unternehmens-und-vertragsrecht",
      },
      {
        label: "Restrukturierung & StaRUG",
        desc: "Sanieren statt Insolvenz",
        href: "/leistungen/restrukturierung-und-starug",
      },
      {
        label: "Liquidation & Insolvenz",
        desc: "Geordnet und haftungssicher beenden",
        href: "/leistungen/liquidation",
      },
      {
        label: "Umwandlung & Rechtsformänderung",
        desc: "Formwechsel, Verschmelzung, Spaltung",
        href: "/leistungen/umwandlung-und-rechtsformaenderung",
      },
    ],
  },
  {
    key: "ueber",
    label: "Über uns",
    items: [
      { label: "Über die MDFU", desc: "Werte, Zahlen und Engagement", href: "/ueber-uns/ueber-die-mdfu" },
      { label: "Unser Team", desc: "Die Menschen hinter der MDFU", href: "/ueber-uns/team" },
      { label: "Netzwerk", desc: "Partner in Steuern, Recht und IT", href: "/ueber-uns/netzwerk" },
      { label: "Unsere Kunden", desc: "Für wen wir arbeiten", href: "/ueber-uns/kunden" },
      { label: "News", desc: "Aktuelles aus Steuern und Recht", href: "/news" },
      { label: "FAQ", desc: "Häufig gestellte Fragen", href: "/ueber-uns/faq" },
      { label: "Karriere", desc: "Arbeiten bei der MDFU", href: "/karriere" },
    ],
  },
];

/** Welcher Hauptpunkt ist für die aktuelle Adresse aktiv? */
export function activeMenu(pathname: string): NavMenu["key"] | null {
  for (const m of MENUS) {
    const all = [...m.items, ...(m.extra ?? [])];
    if (all.some((i) => i.href === pathname || pathname.startsWith(i.href + "/"))) return m.key;
  }
  return null;
}

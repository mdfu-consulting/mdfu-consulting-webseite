"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MENUS, activeMenu, type NavMenu } from "@/lib/navigation";

const Chevron = ({ size = 14 }: { size?: number }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const active = activeMenu(pathname);
  const [open, setOpen] = useState<NavMenu["key"] | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSec, setMobileSec] = useState<NavMenu["key"] | null>(null);

  // Beim Seitenwechsel alle Menüs schließen
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  // Escape schließt die Menüs
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className="mdfu"
      style={{ position: "relative", zIndex: 50, background: "#ffffff", borderBottom: "1px solid #e6e7ea" }}
      onMouseLeave={() => setOpen(null)}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "16px 32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Link
          href="/"
          style={{ display: "flex", alignItems: "center", flex: "0 0 auto", width: 121, height: 44 }}
          aria-label="MDFU Consulting Startseite"
        >
          <img
            src="/logo-mdfu.svg"
            alt="MDFU"
            width={121}
            height={36}
            style={{ width: 121, height: 36, display: "block" }}
          />
        </Link>

        <nav className="hdr-desk" aria-label="Hauptnavigation" style={{ display: "flex", flexWrap: "nowrap", gap: 12 }}>
          {MENUS.map((m) => {
            const isOpen = open === m.key;
            const cls = "hdr-nav-btn" + (isOpen ? " is-open" : "") + (active === m.key ? " is-active" : "");
            return (
              <div key={m.key} style={{ position: "relative" }}>
                <button
                  type="button"
                  className={cls}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : m.key)}
                  onMouseEnter={() => setOpen(m.key)}
                >
                  {m.label}
                  <Chevron />
                </button>
                {isOpen && (
                  <div className="hdr-dd">
                    <div className="hdr-col">
                      {m.items.map((it) => (
                        <Link key={it.href + it.label} className="hdr-item" href={it.href}>
                          <span className="hdr-item-label">{it.label}</span>
                          <span className="hdr-item-desc">{it.desc}</span>
                        </Link>
                      ))}
                    </div>
                    {m.extra && (
                      <div className="hdr-col">
                        <span className="hdr-col-title">{m.extraTitle}</span>
                        {m.extra.map((ex) => (
                          <Link key={ex.href} className="hdr-item" href={ex.href}>
                            <span className="hdr-item-label">{ex.label}</span>
                            <span className="hdr-item-desc">{ex.desc}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hdr-desk" style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", gap: 4, fontSize: 14, fontWeight: 500 }}>
            <Link
              href="/"
              style={{ color: "#151743", textDecoration: "none", padding: "12px 4px" }}
              aria-current="true"
            >
              DE
            </Link>
            <span aria-hidden="true" style={{ padding: "12px 0", color: "#818891" }}>
              /
            </span>
            <span title="Englische Version folgt" style={{ color: "#818891", padding: "12px 4px" }}>
              EN
            </span>
          </div>
          <Link
            href="/kostenloses-erstgespraech"
            style={{
              display: "inline-flex",
              alignItems: "center",
              height: 44,
              padding: "0 16px",
              border: "1px solid #151743",
              color: "#151743",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Erstgespräch
          </Link>
          <Link
            href="/leistungen/sofortgruendung"
            style={{
              display: "inline-flex",
              alignItems: "center",
              height: 44,
              padding: "0 16px",
              background: "#151743",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            Sofortgründung
          </Link>
        </div>

        <button
          type="button"
          className="hdr-burger"
          aria-label={mobile ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? (
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobile && (
        <div id="mobile-menu" className="hdr-mob" style={{ borderTop: "1px solid #e6e7ea", background: "#ffffff" }}>
          <nav aria-label="Hauptnavigation mobil" style={{ padding: "8px 20px 0" }}>
            {MENUS.map((m) => {
              const isOpen = mobileSec === m.key;
              return (
                <div key={m.key} className="hdr-mob-sec">
                  <button
                    type="button"
                    className={"hdr-mob-btn" + (isOpen ? " is-open" : "")}
                    aria-expanded={isOpen}
                    onClick={() => setMobileSec(isOpen ? null : m.key)}
                  >
                    {m.label}
                    <Chevron size={18} />
                  </button>
                  {isOpen && (
                    <div className="hdr-mob-list">
                      {m.items.map((it) => (
                        <Link key={it.href + it.label} href={it.href}>
                          {it.label}
                        </Link>
                      ))}
                      {m.extra && (
                        <>
                          <span className="hdr-mob-sub">{m.extraTitle}</span>
                          {m.extra.map((ex) => (
                            <Link key={ex.href} href={ex.href}>
                              {ex.label}
                            </Link>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div style={{ padding: "24px 20px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
            <Link
              href="/kostenloses-erstgespraech"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 52,
                background: "#151743",
                color: "#ffffff",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Kostenloses Erstgespräch
            </Link>
            <Link
              href="/leistungen/sofortgruendung"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 52,
                border: "1px solid #151743",
                color: "#151743",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Sofortgründung
            </Link>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                paddingTop: 8,
                fontSize: 14,
              }}
            >
              <a href="tel:+493075437491" style={{ color: "#151743", padding: "12px 0" }}>
                +49 30 75437491
              </a>
              <div style={{ display: "flex", gap: 4, fontWeight: 500 }}>
                <Link
                  href="/"
                  style={{ color: "#151743", textDecoration: "none", padding: "12px 6px" }}
                  aria-current="true"
                >
                  DE
                </Link>
                <span aria-hidden="true" style={{ padding: "12px 0", color: "#818891" }}>
                  /
                </span>
                <span title="Englische Version folgt" style={{ color: "#818891", padding: "12px 6px" }}>
                  EN
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Wie wir mit Ihren personenbezogenen Daten umgehen.",
  alternates: { canonical: "/datenschutz" },
};

export default function Page() {
  return (
    <div className="mdfu">
      {" "}
      <section style={{ background: "#151743", color: "#ffffff" }}>
        {" "}
        <div className="wrap-s stack">
          {" "}
          <nav className="crumb" aria-label="Brotkrumen">
            <Link href="/">Start</Link> <span aria-hidden="true">/</span> <span>Rechtliches</span>
          </nav>{" "}
          <h1 className="h1" style={{ fontSize: "48px" }}>
            Datenschutzerklärung
          </h1>{" "}
          <p className="lead" style={{ color: "#e4e5f0", maxWidth: "720px" }}>
            Wie wir mit Ihren personenbezogenen Daten umgehen.
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className="wrap">
          <div className="prose">
            <h2>A. Wer ist verantwortlich und wer ist unsere Datenschutzbeauftragte?</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>B. Welche Daten verarbeiten wir zu welchen Zwecken, wie lange und auf welcher Rechtsgrundlage?</h2>
            <h3>1. Logfiles</h3>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h3>2. Cookies</h3>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h3>3. Kontaktformular und E-Mails</h3>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h3>4. Social-Media-Hyperlinks</h3>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h3>5. Chatbot/Livechat</h3>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h3>6. Direktmarketing</h3>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>C. Sind Sie verpflichtet, uns Ihre Daten bereitzustellen?</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>D. An wen geben wir Ihre Daten weiter?</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>E. Wie sichern wir Ihre Daten?</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>F. Welche Rechte stehen Ihnen zu?</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>G. Wo können Sie sich beschweren?</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
            <h2>H. Datenschutz bei Minderjährigen</h2>
            <p>
              <span className="fill">[Text aus der bestehenden Seite einfügen]</span>
            </p>
          </div>
        </div>{" "}
      </section>{" "}
      <Cta />{" "}
    </div>
  );
}

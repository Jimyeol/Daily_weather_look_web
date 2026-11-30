import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

const faqItems = [
  {
    question: "Weather for my current location doesn't load.",
    answer:
      "Check your internet connection, your device's location services and the app's location permission. If location is not allowed or can't be found for a moment, you can still search for a place.",
  },
  {
    question: "How do I change the language or °C/°F?",
    answer:
      "The app follows your phone's language. To change it, open the Me tab > Language & units, where you can also choose Celsius or Fahrenheit.",
  },
  {
    question: "Where does the forecast come from?",
    answer:
      "Inside South Korea the forecast comes from the Korea Meteorological Administration. Everywhere else it comes from Open-Meteo, shown in local time. Fine dust and weather warnings are available in Korea only.",
  },
  {
    question: "The widget doesn't update right away.",
    answer:
      "Widgets may not refresh immediately because of iOS or Android system policies. Open the app once to load the latest weather and give it a moment.",
  },
  {
    question: "I don't get weather notifications.",
    answer:
      "Check that notifications are on in the app and allowed in your device settings. Battery saving, battery optimisation, network conditions and system notification settings can delay or limit them.",
  },
  {
    question: "Place search shows something unexpected.",
    answer:
      "Try adding the region or country to the place name. If results still look wrong, email us the search words and we'll take a look.",
  },
] as const;

export const metadata: Metadata = {
  title: `Support | ${siteConfig.appNameGlobal}`,
  description: `${siteConfig.appNameGlobal} support: contact email and answers about location, language, widgets and notifications.`,
  alternates: { languages: { ko: "/support", en: "/support/en" } },
};

export default function SupportEnPage() {
  return (
    <main className="document-shell" lang="en">
      <p>
        <Link href="/" className="text-link">
          Home
        </Link>
        {" · "}
        <Link href="/support" className="text-link" hrefLang="ko">
          한국어
        </Link>
      </p>
      <h1>{siteConfig.appNameGlobal} Support</h1>
      <p>
        If something isn&apos;t working or you have a question about{" "}
        {siteConfig.appNameGlobal}, contact us below. We help on both iOS and
        Android.
      </p>
      <section>
        <h2>Contact</h2>
        <div className="summary-card">
          <dl>
            <div>
              <dt>Email</dt>
              <dd>{siteConfig.contactEmail}</dd>
            </div>
            <div>
              <dt>Send a message</dt>
              <dd>
                <a
                  className="text-link"
                  href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
                    `${siteConfig.appNameGlobal} support`,
                  )}`}
                >
                  Email us
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ul className="document-list">
          <li>Include your device model, OS version (iOS or Android), app version and what happened so we can help faster.</li>
          <li>We usually reply within 2–3 business days. We can answer in English or Korean.</li>
        </ul>
      </section>
      <section>
        <h2>Frequently asked questions</h2>
        <div className="summary-grid">
          {faqItems.map((item) => (
            <article key={item.question} className="summary-card">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>Policies</h2>
        <div className="summary-grid">
          <article className="summary-card">
            <h3>Privacy Policy</h3>
            <p>What information is processed, why, and which outside services are used.</p>
            <p>
              <Link className="text-link" href="/privacy/en">
                Read the Privacy Policy
              </Link>
            </p>
          </article>
          <article className="summary-card">
            <h3>Terms of Use</h3>
            <p>Conditions of use, limits of responsibility and points to note.</p>
            <p>
              <Link className="text-link" href="/terms/en">
                Read the Terms of Use
              </Link>
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Use | ${siteConfig.appNameGlobal}`,
  description: `${siteConfig.appNameGlobal} (${siteConfig.appNameKo}) terms of use`,
  alternates: { languages: { ko: "/terms", en: "/terms/en" } },
};

export default function TermsEnPage() {
  return (
    <main className="document-shell" lang="en">
      <p>
        <Link href="/" className="text-link">
          Home
        </Link>
        {" · "}
        <Link href="/terms" className="text-link" hrefLang="ko">
          한국어
        </Link>
      </p>
      <h1>Terms of Use</h1>
      <p>
        These terms set out the conditions, limits of responsibility and points
        to note for using {siteConfig.appNameGlobal} ({siteConfig.appNameKo}).
        This English text is a translation; if it differs from the Korean
        version, the Korean version applies.
      </p>
      <section>
        <h2>1. Purpose</h2>
        <p>The service gives reference information to help you choose clothes from weather data.</p>
      </section>
      <section>
        <h2>2. What the service offers</h2>
        <ul className="document-list">
          <li>Weather for your current location or a place you search</li>
          <li>Outfit recommendations based on feels-like temperature, rain and the forecast</li>
          <li>Trip weather and packing lists, widgets, place search, colour match and other features</li>
        </ul>
      </section>
      <section>
        <h2>3. Please note</h2>
        <ul className="document-list">
          <li>Recommendations are for reference; how warm or cold you feel depends on you and your surroundings.</li>
          <li>Depending on outside data providers and your network, some information may be delayed or less accurate.</li>
          <li>You manage your device permissions and settings; some features are limited if you deny permissions.</li>
        </ul>
      </section>
      <section>
        <h2>4. Limits of responsibility</h2>
        <p>
          We work to reduce service problems, but to the extent the law allows,
          our responsibility for losses caused by errors at outside data
          providers, network failures or device differences may be limited.
        </p>
      </section>
      <section>
        <h2>5. Changes</h2>
        <p>
          Changes to these terms are posted on the website or in the app, and
          important changes are announced with their effective date.
        </p>
      </section>
      <section>
        <h2>6. Contact</h2>
        <div className="summary-card">
          <dl>
            <div>
              <dt>Effective date</dt>
              <dd>{siteConfig.termsEffectiveDate}</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>{siteConfig.contactEmail}</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}

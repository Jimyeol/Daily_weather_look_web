import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.appNameGlobal}`,
  description: `${siteConfig.appNameGlobal} (${siteConfig.appNameKo}) privacy policy`,
  alternates: { languages: { ko: "/privacy", en: "/privacy/en" } },
};

const services = [
  {
    name: "Google Firebase Analytics",
    use: "Usage statistics with identifiers and approximate location",
    href: "https://firebase.google.com/support/privacy",
  },
  {
    name: "Google Firebase Crashlytics",
    use: "Stability analysis with installation identifiers, errors, sessions and diagnostics",
    href: "https://firebase.google.com/support/privacy",
  },
  {
    name: "Google Firebase Remote Config",
    use: "Update notices, announcements and app settings, with an installation identifier",
    href: "https://firebase.google.com/support/privacy",
  },
  {
    name: "GitHub (GitHub Releases)",
    use: "Downloading the garment recognition model if you agree (no photos or personal data are sent; only network information such as your IP address)",
    href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
  },
  {
    name: "Open-Meteo",
    use: "Weather outside Korea, UV and past weather (including the day a weather photo was taken) from coordinates; place search from your search words and the app language",
    href: "https://open-meteo.com/en/terms#privacy",
  },
  {
    name: "Kakao Local",
    use: "Address and place search in Korea from your search words; coordinate conversion for fine dust stations in Korea",
    href: "https://www.kakao.com/policy/privacy?lang=en",
  },
  {
    name: "Korea Meteorological Administration (data.go.kr)",
    use: "Weather in Korea from a forecast grid and time",
    href: "https://www.data.go.kr/tcs/dss/selectApiDataDetailView.do?publicDataPk=15084084",
  },
  {
    name: "Korea Environment Corporation AirKorea (data.go.kr)",
    use: "Nearby stations, real-time fine dust and air quality forecasts in Korea from converted (TM) coordinates",
    href: "https://www.data.go.kr/data/15073861/openapi.do",
  },
] as const;

export default function PrivacyEnPage() {
  return (
    <main className="document-shell" lang="en">
      <p>
        <Link href="/" className="text-link">
          Home
        </Link>
        {" · "}
        <Link href="/privacy" className="text-link" hrefLang="ko">
          한국어
        </Link>
      </p>
      <h1>Privacy Policy</h1>
      <p>
        {siteConfig.appNameGlobal} ({siteConfig.appNameKo}) processes the
        information below to show weather for your location, recommend outfits,
        keep your photo wardrobe and weather photos, plan trips and share trip weather, show home
        screen widgets, search places, send weather notifications, and analyse
        usage and errors. Ads and AdMob are currently turned off in the app.
        This English text is a translation; if it differs from the Korean
        version, the Korean version applies.
      </p>

      <section>
        <h2>Summary</h2>
        <div className="summary-grid">
          <article className="summary-card">
            <h3>Location</h3>
            <dl>
              <div>
                <dt>What</dt>
                <dd>Coordinates of your current location or a place you chose</dd>
              </div>
              <div>
                <dt>Why</dt>
                <dd>Weather, air quality and UV, address lookup, widget updates</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>
                  Your device; KMA, AirKorea, Open-Meteo, Kakao Local and your
                  operating system&apos;s geocoding
                </dd>
              </div>
            </dl>
          </article>
          <article className="summary-card">
            <h3>Searches and settings</h3>
            <dl>
              <div>
                <dt>What</dt>
                <dd>
                  Saved places, recent places, wardrobe, sensitivity, widget,
                  notification and language settings, outing survey answers,
                  trip drafts and packing ticks
                </dd>
              </div>
              <div>
                <dt>Why</dt>
                <dd>Personal recommendations and keeping your screens as you left them</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Your device only</dd>
              </div>
            </dl>
          </article>
          <article className="summary-card">
            <h3>Clothing photos</h3>
            <dl>
              <div>
                <dt>What</dt>
                <dd>
                  Photos you take or pick, garment type, colour, pattern and
                  name, saved outfits and outfit calendar
                </dd>
              </div>
              <div>
                <dt>Why</dt>
                <dd>Background removal, garment recognition, outfits from your own clothes</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Your device only (photos never leave your device)</dd>
              </div>
            </dl>
          </article>
          <article className="summary-card">
            <h3>Weather photos</h3>
            <dl>
              <div>
                <dt>What</dt>
                <dd>
                  Photos you take or pick from your library, the date and place they
                  were taken, that day&apos;s weather and how your outfit felt
                </dd>
              </div>
              <div>
                <dt>Why</dt>
                <dd>Weather album, finding that day&apos;s weather, showing photos again in similar weather, sharing</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>
                  Your device. Only the date and coordinates go to Open-Meteo and
                  your OS geocoding to find the weather and area name (photos are
                  not sent)
                </dd>
              </div>
            </dl>
          </article>
          <article className="summary-card">
            <h3>Errors and statistics</h3>
            <dl>
              <div>
                <dt>What</dt>
                <dd>Usage and device information, installation identifiers, approximate location, error logs</dd>
              </div>
              <div>
                <dt>Why</dt>
                <dd>Improving quality and fixing errors</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Google Firebase</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section>
        <h2>1. Information we process</h2>
        <h3>1) Location</h3>
        <p>
          If you allow location access, the app uses the coordinates of where
          you are; if you search for a place or pick a saved place, it uses
          that place&apos;s coordinates. In South Korea, the forecast comes from
          the Korea Meteorological Administration (KMA) using a forecast grid
          converted from the coordinates. Outside South Korea, and for trips
          abroad, latitude and longitude rounded to four decimals are sent to
          Open-Meteo to get the forecast in local time. UV and past
          temperatures also come from Open-Meteo. For fine dust in Korea, the
          coordinates are sent to Kakao Local&apos;s coordinate conversion API and
          the converted (TM) coordinates to AirKorea to find the nearest
          station. Place names may be resolved by your operating system&apos;s
          geocoding service. On Android, background location is needed only if
          you turn on automatic widget updates for your current location.
        </p>
        <h3>2) Information you enter or choose</h3>
        <ul className="document-list">
          <li>Up to 5 saved places: name, tag (home, work…), coordinates, address, visiting times, order</li>
          <li>Up to 5 recently chosen search results, the last searched place and the last weather location</li>
          <li>Your wardrobe choices and custom items with their names, categories and temperature ranges</li>
          <li>Outfit gender, cold/heat sensitivity and its strength</li>
          <li>Widget style, language and temperature unit, and other personal settings</li>
          <li>Notification types and times, outing survey answers (activities, preferred times, cold/heat limits, fine dust and rain limits, dog size…)</li>
          <li>Trip drafts (origin, destination, dates, trip type) and packing list ticks and custom items</li>
        </ul>
        <p>
          Weather notifications are local notifications scheduled on your
          device; no server or push token is used. Notification settings and
          survey answers stay on your device. Statistics only record whether a
          survey was completed, how many questions were skipped and which
          notification types are on, never the answers.
        </p>
        <p>
          When you search for a place, your search words are sent to Kakao
          Local (places in Korea) and, for places outside Korea or for trips
          inside your own country when you live outside Korea, to Open-Meteo
          geocoding together with the app language and, where relevant, a
          country code. Your GPS coordinates are not added to search requests.
          If Kakao search is unavailable, your operating system&apos;s geocoding
          service may be used.
        </p>
        <h3>3) Clothing photos and garment recognition</h3>
        <p>
          In the wardrobe, camera and photo access is requested only when you add
          a garment.
          Background removal runs on your device (Apple Vision on iOS, ML Kit
          on-device processing through Google Play services on Android), and
          garment type, colour and pattern recognition also run on your device.
          Photos, recognition results, names, saved outfits and the outfit
          calendar are kept only in your device storage and are never sent to
          us or to any outside service.
        </p>
        <p>
          The garment type model (about 40 MB, a trained data file) is not
          bundled with the app. It is downloaded once over HTTPS from GitHub
          Releases only if you agree; no photos or personal data are sent, but
          GitHub receives network information such as your IP address. The file
          is checked with SHA-256 before use. The download address may be
          changed through Firebase Remote Config. You can decline and still use
          the wardrobe by choosing garment types yourself.
        </p>
        <h3>4) Weather photos</h3>
        <p>
          For weather photos, access is requested only when you take a weather
          photo or pick one from your library. Saved photos, with the date,
          that day&apos;s weather, the area name, the style and your answer about
          how the outfit felt, are kept in your device storage; photos are not
          sent to us or to any outside service. A saved photo file may still
          contain the date and location that were in the original. Weather
          photo files are left out of Android&apos;s automatic cloud backup; on
          iPhone they may be included in device backups you have turned on,
          such as iCloud Backup.
        </p>
        <p>
          For a photo picked from your library, the app reads the date and
          location written in the file on your device. If there is no
          location, the place you were viewing in the app is used, and you can
          also choose the date and place yourself. To find that day&apos;s weather,
          the date and the latitude and longitude rounded to two decimals
          (about 1 km) are sent to Open-Meteo. To show the area name, the
          coordinates written in the photo are passed to your operating
          system&apos;s geocoding service. The photo itself is not sent.
        </p>
        <p>
          When you share a weather photo, a new image with the weather on it is
          made on your device and handed to your operating system&apos;s share
          sheet. The coordinates are not written into that image file. What can
          be seen in it (you, the date, the weather, the area name) is then
          handled under the policies of the app and people you share it with.
          Statistics only record usage such as whether the camera or the
          library was used and which style was chosen, never the photo, when or
          where it was taken, or its weather.
        </p>
        <h3>5) Sharing trip weather</h3>
        <p>
          When you share trip weather, the weather card image or text is made
          on your device, saved in the app&apos;s temporary folder and handed to
          your operating system&apos;s share sheet. You choose where it goes; it is
          not sent to us. Saving the picture to your photo library asks for
          photo add permission only at that moment. What you share (destination,
          dates, weather) is then handled under the policies of the app and
          people you share it with.
        </p>
        <h3>6) Information collected automatically</h3>
        <ul className="document-list">
          <li>
            Firebase Analytics: app opens, screen views, sessions and other
            usage; app, device and OS information; app instance identifier and
            approximate location derived from your IP address
          </li>
          <li>
            Firebase Crashlytics: error details, stack traces, app state at the
            time of the error, device and OS information, Crashlytics
            installation UUID and Firebase installation ID, with recent usage
            from Analytics
          </li>
          <li>
            Firebase Remote Config: Firebase installation ID and app and device
            information, to receive update notices, announcements and settings
          </li>
          <li>Network information such as your IP address, sent to each service the app calls</li>
        </ul>
        <p>
          Statistics and error data may be linked to app instance, installation
          or device identifiers. On Android the advertising ID may be collected
          depending on your OS settings; on iOS the IDFV is collected and IDFA
          access follows your tracking permission. Turning ads off does not stop
          identifier collection by the statistics and crash SDKs.
        </p>
      </section>

      <section>
        <h2>2. Purposes</h2>
        <ul className="document-list">
          <li>Place search and weather, air quality and UV for your location or chosen places</li>
          <li>Scheduling weather notifications (tomorrow&apos;s outfit, season changes, rain, running)</li>
          <li>Recommending times for walks, runs, hikes and other activities</li>
          <li>Temperature-based outfit recommendations and widgets</li>
          <li>Organising clothing photos, recognising garments and building outfits from your own clothes</li>
          <li>Keeping weather photos, finding that day&apos;s weather, showing them again in similar weather and sharing them</li>
          <li>Trip weather by day, packing lists and sharing trip weather</li>
          <li>Showing update notices and announcements</li>
          <li>Keeping your settings and personalising recommendations</li>
          <li>Improving performance, analysing errors and keeping the app stable</li>
        </ul>
      </section>

      <section>
        <h2>3. Storage and retention</h2>
        <ul className="document-list">
          <li>
            Saved and recent places, settings, wardrobe data and photos, saved
            outfits, weather photos with their date, weather and area name, trip drafts, packing ticks and the downloaded model are
            stored on your device. Widget data is also kept in the widget&apos;s
            shared storage, and weather results are cached for quick and
            offline display.
          </li>
          <li>There is no sign-up, account system or server database for users.</li>
          <li>
            Local data stays until you change or delete it or clear the app&apos;s
            data. Caches are refreshed or replaced within limits.
          </li>
          <li>
            Search words, coordinates, statistics, error data and request logs
            sent outside are kept under each provider&apos;s policy. Open-Meteo says
            it deletes API request logs, which may include coordinates, after 90
            days. Firebase Crashlytics keeps crash records and related
            identifiers for 90 days before deletion begins; Analytics retention
            follows its settings and policy. Deleting the app does not delete
            information already sent to outside services.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Outside services</h2>
        <div className="document-table-wrap">
          <table className="document-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Purpose</th>
                <th>Policy</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.name}>
                  <td>{service.name}</td>
                  <td>{service.use}</td>
                  <td>
                    <a className="text-link" href={service.href} target="_blank" rel="noreferrer">
                      Link
                    </a>
                  </td>
                </tr>
              ))}
              <tr>
                <td>Operating system geocoding (Apple, Google)</td>
                <td>Address and place names from search words or coordinates (including where a weather photo was taken)</td>
                <td>
                  <a className="text-link" href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">
                    Apple
                  </a>
                  {" · "}
                  <a className="text-link" href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                    Google
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>5. Your choices</h2>
        <ul className="document-list">
          <li>Change or withdraw location, camera and photo permissions in your device settings at any time; you can also use place search instead of your location.</li>
          <li>Edit or delete saved places, recent searches, custom wardrobe items, clothing photos, saved outfits, calendar records and trip data in the app. Weather photos can be deleted in the weather album.</li>
          <li>You can decline the garment recognition model download.</li>
          <li>Manage advertising identifiers in your OS settings. Uninstalling the app or clearing its data removes local data; backups and widget storage follow your OS.</li>
          <li>
            The app has no switch to turn off statistics and error collection
            or to delete SDK data already sent. Deleting local items or
            withdrawing permissions does not delete information already sent
            outside.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Users outside Korea (EU, UK and elsewhere)</h2>
        <ul className="document-list">
          <li>
            Legal bases: location and camera/photo processing rely on your
            consent (the permissions you grant) and on providing the features
            you ask for. Statistics and error analysis rely on our legitimate
            interest in keeping the app stable and improving it. Local settings
            are stored on your device to provide the features.
          </li>
          <li>
            International transfers: the developer is based in the Republic of
            Korea, and the outside services listed above (Google Firebase,
            Open-Meteo, Kakao, GitHub, your OS provider) may process
            information outside your country. Each provider handles it under
            its own policy and applicable safeguards such as standard
            contractual clauses.
          </li>
          <li>
            Your rights: depending on the law where you live, you may ask to
            access, correct, delete, restrict, object to or port your
            information, and withdraw consent at any time (for example by
            turning off location or photo permissions). We do not keep accounts
            or a user database, so we hold no information that identifies you
            directly; for requests about Firebase SDK data, include your app
            instance details and we will help. You may also complain to the
            data protection authority in your country.
          </li>
        </ul>
      </section>

      <section>
        <h2>7. More information</h2>
        <div className="summary-card">
          <dl>
            <div>
              <dt>App</dt>
              <dd>
                {siteConfig.appNameGlobal} ({siteConfig.appNameKo})
              </dd>
            </div>
            <div>
              <dt>Children</dt>
              <dd>
                The app is not directed at children under 14 in Korea, or under
                the age that needs parental consent where you live.
              </dd>
            </div>
            <div>
              <dt>Effective date</dt>
              <dd>{siteConfig.privacyEffectiveDate}</dd>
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

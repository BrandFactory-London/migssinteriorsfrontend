import Script from "next/script";

import { googleTagIds, gtagInitScript } from "@/lib/google-tag";

/**
 * The Google tag (gtag.js): Google Analytics 4 and the Google Ads tag, on one
 * script load.
 *
 * `next/script` rather than `@next/third-parties/google`: the latter wraps the
 * same two tags but pulls in a dependency we would otherwise not have, and its
 * `GoogleAnalytics` component offers nothing we need here.
 *
 * One gtag.js load serves every destination: the script is fetched for the
 * first configured ID and each further ID gets its own `gtag('config', ...)`
 * (see `src/lib/google-tag.ts`). Loading the snippet a second time for Ads
 * would duplicate the library and double-count page views.
 *
 * `afterInteractive` keeps the request off the critical path; the tag is
 * measurement, so it must not compete with the page's own fonts and images for
 * bandwidth during first paint. It still fires on the first page view.
 *
 * Client-side route changes need no `useEffect` here: GA4's enhanced
 * measurement counts `page_view` from browser history events, which is how the
 * App Router navigates. Should enhanced measurement ever be switched off in the
 * GA property, in-app navigations would stop being counted and this component
 * would need to send them itself.
 *
 * The Google Ads tag (TKT-128) only puts the account's tag on the site; it
 * records no conversion by itself.
 */
export function GoogleAnalytics() {
  const tagIds = googleTagIds();

  // No IDs in local development or in a preview without the variables, so
  // neither pollutes the client's reporting.
  if (tagIds.length === 0) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${tagIds[0]}`}
        strategy="afterInteractive"
      />
      {/* `id` is required on an inline Script: Next uses it to guarantee the
          snippet runs once across route changes. */}
      <Script id="google-analytics-init" strategy="afterInteractive">
        {gtagInitScript(tagIds)}
      </Script>
    </>
  );
}

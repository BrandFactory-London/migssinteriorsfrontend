/**
 * The Google tag IDs the site configures, in load order: GA4 first, then the
 * Google Ads tag (TKT-128). Unset IDs are left out, so local development and
 * unconfigured previews send nothing.
 */
export function googleTagIds(
  env: Record<string, string | undefined> = {
    NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    NEXT_PUBLIC_GOOGLE_ADS_ID: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  },
): string[] {
  return [env.NEXT_PUBLIC_GA_MEASUREMENT_ID, env.NEXT_PUBLIC_GOOGLE_ADS_ID]
    .map((id) => id?.trim())
    .filter((id): id is string => Boolean(id));
}

/**
 * The inline gtag bootstrap: one dataLayer, one `gtag('js')`, then a
 * `gtag('config', ...)` per ID. gtag.js itself is loaded once, for the first
 * ID, and serves every configured destination.
 */
export function gtagInitScript(ids: string[]): string {
  return [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js', new Date());",
    ...ids.map((id) => `gtag('config', '${id}');`),
  ].join("\n");
}

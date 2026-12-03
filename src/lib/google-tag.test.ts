import { describe, expect, it } from "vitest";

import { googleTagIds, gtagInitScript } from "./google-tag";

describe("googleTagIds", () => {
  it("returns GA4 then Google Ads when both are set", () => {
    expect(
      googleTagIds({
        NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-TEST123",
        NEXT_PUBLIC_GOOGLE_ADS_ID: "AW-18310850203",
      }),
    ).toEqual(["G-TEST123", "AW-18310850203"]);
  });

  it("returns only the Ads ID when GA4 is unset", () => {
    expect(
      googleTagIds({ NEXT_PUBLIC_GOOGLE_ADS_ID: "AW-18310850203" }),
    ).toEqual(["AW-18310850203"]);
  });

  it("drops empty and whitespace-only values", () => {
    expect(
      googleTagIds({
        NEXT_PUBLIC_GA_MEASUREMENT_ID: "",
        NEXT_PUBLIC_GOOGLE_ADS_ID: "  ",
      }),
    ).toEqual([]);
  });
});

describe("gtagInitScript", () => {
  it("configures every ID once, after a single gtag('js')", () => {
    const script = gtagInitScript(["G-TEST123", "AW-18310850203"]);
    expect(script.match(/gtag\('js'/g)).toHaveLength(1);
    expect(script).toContain("gtag('config', 'G-TEST123');");
    expect(script).toContain("gtag('config', 'AW-18310850203');");
  });
});

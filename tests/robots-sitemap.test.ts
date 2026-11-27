// SEO-01 / D-10: robots and sitemap list the ten launch routes.
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { atlantis } from "@/content/atlantis";
import { echo } from "@/content/echo";
import { facturo } from "@/content/facturo";
import { robot } from "@/content/robot";
import { sections, site } from "@/content/site";

describe("sitemap", () => {
  const entries = sitemap();

  it("lists exactly the ten launch URLs in source order", () => {
    const expected = [
      ...sections.map((s) => s.route),
      facturo.route,
      atlantis.route,
      robot.route,
      echo.route,
    ].map((r) => `${site.origin}${r}`);
    expect(entries).toHaveLength(10);
    expect(entries.map((e) => e.url)).toEqual(expected);
  });

  it("never lists the 404", () => {
    for (const e of entries) {
      expect(e.url).not.toMatch(/404|not-found/);
    }
  });

  it("stamps every entry with the build date", () => {
    for (const e of entries) {
      expect(e.lastModified).toBeInstanceOf(Date);
      expect(Number.isNaN((e.lastModified as Date).getTime())).toBe(false);
    }
  });
});

describe("robots", () => {
  it("allows all and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/", disallow: "/games/" },
      sitemap: "https://yahya-hallani.dev/sitemap.xml",
    });
  });
});

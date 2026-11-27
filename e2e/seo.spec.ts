// SEO-01 / SEO-02: per-route head metadata and Person and WebSite JSON-LD in the built HTML.
import { test, expect } from "@playwright/test";
import { atlantis } from "../content/atlantis";
import { atlantisBuild } from "../content/generated/atlantis-build";
import { robotModel } from "../content/generated/robot-model";
import { echo } from "../content/echo";
import { facturo } from "../content/facturo";
import { proofGate } from "../content/proof-gate";
import { robot } from "../content/robot";
import { atlantisPlayable, robotViewerOn } from "../lib/proof/gate";
import { sections, site } from "../content/site";

const CARD = `${site.origin}/share-card.png`;

const PAGES = [
  ...sections.map((s) => ({
    route: s.route,
    title: s.title,
    description: s.description,
  })),
  {
    route: facturo.route,
    title: facturo.metaTitle,
    description: facturo.metaDescription,
  },
  {
    route: atlantis.route,
    title: atlantis.metaTitle,
    description: atlantisPlayable(proofGate, atlantisBuild)
      ? atlantis.metaDescription
      : atlantis.metaDescriptionFallback,
  },
  {
    route: robot.route,
    title: robot.metaTitle,
    description: robotViewerOn(proofGate, robotModel)
      ? robot.metaDescription
      : robot.metaDescriptionStill,
  },
  {
    route: echo.route,
    title: echo.metaTitle,
    description: echo.metaDescription,
  },
];

const content = (selector: string) => `head ${selector}`;

for (const { route, title, description } of PAGES) {
  test(`head metadata for ${route}`, async ({ page }) => {
    await page.goto(route);
    const url = `${site.origin}${route}`;
    const head = (sel: string) => page.locator(content(sel));

    await expect(page).toHaveTitle(title);
    await expect(head('meta[name="description"]')).toHaveAttribute(
      "content",
      description,
    );
    await expect(head("link[rel=canonical]")).toHaveAttribute("href", url);
    await expect(head('meta[property="og:url"]')).toHaveAttribute(
      "content",
      url,
    );
    await expect(head('meta[property="og:image"]')).toHaveAttribute(
      "content",
      CARD,
    );
    await expect(head('meta[property="og:image:width"]')).toHaveAttribute(
      "content",
      "1200",
    );
    await expect(head('meta[property="og:image:height"]')).toHaveAttribute(
      "content",
      "630",
    );
    await expect(head('meta[property="og:image:alt"]')).toHaveAttribute(
      "content",
      site.shareCardAlt,
    );
    await expect(head('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );

    const ld = head('script[type="application/ld+json"]');
    await expect(ld).toHaveCount(2);
    const raws = await ld.allTextContents();
    expect(raws.map((r) => JSON.parse(r)["@type"])).toEqual([
      "Person",
      "WebSite",
    ]);
    expect(raws.join("")).not.toMatch(/telephone|address|email/);
  });
}

test("404 carries the card and Person data but no canonical", async ({
  page,
}) => {
  await page.goto("/this-page-does-not-exist/");
  await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute(
    "content",
    CARD,
  );
  await expect(
    page.locator('head script[type="application/ld+json"]'),
  ).toHaveCount(2);
  await expect(page.locator("head link[rel=canonical]")).toHaveCount(0);
});

const SEVEN_URLS = PAGES.map((p) => `${site.origin}${p.route}`);

test("robots.txt allows all and points to the sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain("Allow: /");
  expect(body).toContain(`Sitemap: ${site.origin}/sitemap.xml`);
});

test("sitemap.xml lists exactly the seven page URLs and no 404", async ({
  request,
}) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const locs = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  expect(locs).toEqual(SEVEN_URLS);
  expect(locs.some((l) => /404|not-found|does-not-exist/.test(l))).toBe(false);
});

for (const { route } of PAGES) {
  test(`${route} carries no robots meta`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });
}

test("404 robots meta is noindex", async ({ page }) => {
  await page.goto("/this-page-does-not-exist/");
  const robots = await page
    .locator('meta[name="robots"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute("content") ?? ""));
  expect(robots.length).toBeGreaterThan(0);
  expect(robots.every((c) => c.includes("noindex"))).toBe(true);
});

import { describe, expect, it } from "vitest";
import { atlantis } from "@/content/atlantis";
import { echo } from "@/content/echo";
import { robot } from "@/content/robot";
import { facturo } from "@/content/facturo";
import { sections, site } from "@/content/site";
import {
  SHARE_IMAGE,
  deepDiveMetadata,
  notFoundMetadata,
  pageMetadata,
  rootMetadata,
  verificationFromEnv,
} from "@/lib/metadata";
import { sectionBySlug } from "@/lib/sections";

describe("rootMetadata", () => {
  it("sets the canonical origin", () => {
    expect(rootMetadata.metadataBase).toBeInstanceOf(URL);
    expect(String(rootMetadata.metadataBase)).toBe(
      "https://yahya-hallani.dev/",
    );
  });

  it("is indexable after launch (D-10)", () => {
    expect(rootMetadata.robots).toBeUndefined();
  });

  it("carries the share card on openGraph and twitter", () => {
    expect(rootMetadata.openGraph).toMatchObject({
      type: "website",
      siteName: "Yahya Hallani",
      url: "/",
      images: [SHARE_IMAGE],
    });
    expect(rootMetadata.twitter).toEqual({
      card: "summary_large_image",
      images: [SHARE_IMAGE],
    });
  });
});

describe("homepage title", () => {
  it("names the person and the role", () => {
    expect(pageMetadata("index").title).toBe(
      "Yahya Hallani, Software Engineering Student at McGill",
    );
    expect(rootMetadata.title).toBe(pageMetadata("index").title);
  });
});

describe("verificationFromEnv", () => {
  it("renders nothing when no token is set", () => {
    expect(verificationFromEnv({})).toBeUndefined();
    expect(verificationFromEnv({ NEXT_PUBLIC_GSC_VERIFICATION: " " })).toBe(
      undefined,
    );
    expect(rootMetadata.verification).toBeUndefined();
  });

  it("maps the Google and Bing tokens", () => {
    expect(
      verificationFromEnv({
        NEXT_PUBLIC_GSC_VERIFICATION: "abc",
        NEXT_PUBLIC_BING_VERIFICATION: "def",
      }),
    ).toEqual({ google: "abc", other: { "msvalidate.01": "def" } });
  });
});

describe("SHARE_IMAGE", () => {
  it("is a 1200x630 card with alt text", () => {
    expect(SHARE_IMAGE).toEqual({
      url: "/share-card.png",
      width: 1200,
      height: 630,
      alt: site.shareCardAlt,
    });
  });
});

describe("pageMetadata", () => {
  it("builds title, description, canonical and openGraph", () => {
    const s = sectionBySlug("achievements");
    expect(pageMetadata("achievements")).toEqual({
      title: s.title,
      description: s.description,
      alternates: { canonical: "/achievements/" },
      openGraph: {
        type: "website",
        siteName: "Yahya Hallani",
        images: [SHARE_IMAGE],
        title: s.title,
        description: s.description,
        url: "/achievements/",
      },
    });
  });

  it("uses the root canonical for the index", () => {
    expect(pageMetadata("index").alternates).toEqual({ canonical: "/" });
  });

  it.each(sections.map((s) => [s.slug, s] as const))(
    "%s keeps the card in its own openGraph",
    (slug, s) => {
      const og = pageMetadata(slug).openGraph;
      expect(og).toMatchObject({
        type: "website",
        siteName: "Yahya Hallani",
        images: [SHARE_IMAGE],
        title: s.title,
        description: s.description,
        url: s.route,
      });
    },
  );
});

describe("deepDiveMetadata", () => {
  it("builds the Facturo title and canonical", () => {
    const m = deepDiveMetadata(facturo);
    expect(m.title).toBe(facturo.metaTitle);
    expect(m.alternates).toEqual({ canonical: "/projects/facturo/" });
  });

  it("builds the Atlantis title and canonical", () => {
    const m = deepDiveMetadata(atlantis);
    expect(m.title).toBe("Atlantis, Yahya Hallani");
    expect(m.alternates).toEqual({ canonical: "/projects/atlantis/" });
  });

  it("builds the Robot title and canonical", () => {
    const m = deepDiveMetadata(robot);
    expect(m.title).toBe("Robot firmware, Yahya Hallani");
    expect(m.alternates).toEqual({ canonical: "/projects/robot/" });
  });

  it("builds the ECHØ title, canonical and og:url", () => {
    const m = deepDiveMetadata(echo);
    expect(m.title).toBe("ECHØ, Yahya Hallani");
    expect(m.alternates).toEqual({ canonical: "/projects/echo/" });
    expect(m.openGraph).toMatchObject({
      url: "/projects/echo/",
      images: [SHARE_IMAGE],
    });
  });

  it("keeps the card and og:url", () => {
    expect(deepDiveMetadata(facturo).openGraph).toMatchObject({
      url: "/projects/facturo/",
      images: [SHARE_IMAGE],
    });
  });
});

describe("notFoundMetadata", () => {
  it("is noindex,follow with no canonical and still has the card", () => {
    const m = notFoundMetadata();
    expect(m.title).toBe("Page not found, Yahya Hallani");
    expect(m.robots).toEqual({ index: false, follow: true });
    expect(m.alternates).toBeUndefined();
    expect(m.openGraph).toMatchObject({ images: [SHARE_IMAGE] });
  });
});

describe("description length", () => {
  const MIN = 50;
  const MAX = 160;
  // Accepted deviation (Yahya, 2026-11-12, D-09 / UI-SPEC Surface 4): the Achievements
  // description is 184 characters and ships unchanged; search snippets may truncate it.
  const OVER_MAX_EXCEPTIONS = new Set(["achievements"]);

  it.each(sections.map((s) => [s.slug, s.description] as const))(
    "keeps the %s description between 50 and 160 characters",
    (slug, description) => {
      expect(description.length).toBeGreaterThanOrEqual(MIN);
      if (!OVER_MAX_EXCEPTIONS.has(slug)) {
        expect(description.length).toBeLessThanOrEqual(MAX);
      }
    },
  );

  it("keeps the Facturo description between 50 and 160 characters", () => {
    expect(facturo.metaDescription.length).toBeGreaterThanOrEqual(MIN);
    expect(facturo.metaDescription.length).toBeLessThanOrEqual(MAX);
  });

  it("keeps the ECHØ description between 50 and 160 characters", () => {
    expect(echo.metaDescription.length).toBeGreaterThanOrEqual(MIN);
    expect(echo.metaDescription.length).toBeLessThanOrEqual(MAX);
  });

  it("keeps both Robot descriptions between 50 and 160 characters", () => {
    for (const d of [robot.metaDescription, robot.metaDescriptionStill]) {
      expect(d.length).toBeGreaterThanOrEqual(MIN);
      expect(d.length).toBeLessThanOrEqual(MAX);
    }
  });

  it("keeps both Atlantis descriptions between 50 and 160 characters", () => {
    for (const d of [
      atlantis.metaDescription,
      atlantis.metaDescriptionFallback,
    ]) {
      expect(d.length).toBeGreaterThanOrEqual(MIN);
      expect(d.length).toBeLessThanOrEqual(MAX);
    }
  });

  it("keeps the Achievements exception to 200 characters at most", () => {
    const { description } = sectionBySlug("achievements");
    expect(description.length).toBeLessThanOrEqual(200);
  });
});

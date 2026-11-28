// CONT-09 / D-11: only verified facts ship
import { describe, expect, it } from "vitest";
import { about } from "@/content/about";
import { achievements } from "@/content/achievements";
import { experience } from "@/content/experience";
import { echo } from "@/content/echo";
import { facturo } from "@/content/facturo";
import { indexPage } from "@/content/index";
import { notFound } from "@/content/not-found";
import { projects } from "@/content/projects";
import { atlantis } from "@/content/atlantis";
import { robot } from "@/content/robot";
import { sayHi } from "@/content/say-hi";
import { sections, site } from "@/content/site";

const ALL_CONTENT = {
  site,
  sections,
  indexPage,
  achievements,
  projects,
  experience,
  about,
  sayHi,
  facturo,
  atlantis,
  robot,
  echo,
  notFound,
};

const FORBIDDEN: ReadonlyArray<readonly [string, RegExp]> = [
  ["a 'top 1' claim", /top 1/i],
  ["an em dash", /—/],
  ["a contest platform", /platform/i],
  ["a line count", /lines of code|\bLOC\b/i],
  ["a phone number", /\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/],
];

const SAFE_HREF = /^(https:\/\/|mailto:|\/)/;

describe("fact guards", () => {
  for (const [name, content] of Object.entries(ALL_CONTENT)) {
    const text = JSON.stringify(content);
    for (const [label, pattern] of FORBIDDEN) {
      it(`${name} contains no ${label}`, () => {
        expect(text).not.toMatch(pattern);
      });
    }
  }
});

describe("experience dates", () => {
  it("shows a range, never 'since', for ended roles", () => {
    const ended = experience.work.filter((w) => w.ended);
    expect(ended.length).toBeGreaterThan(0);
    for (const row of ended) {
      expect(row.date).toMatch(/ to /);
      expect(row.date).not.toMatch(/since/i);
    }
  });

  it("starts every ongoing role with 'Since'", () => {
    for (const row of experience.work.filter((w) => !w.ended)) {
      expect(row.date.startsWith("Since")).toBe(true);
    }
  });

  it("lists five work rows, newest first", () => {
    expect(experience.work).toHaveLength(5);
    expect(experience.work[0].date).toBe("Since Nov 2026");
    expect(experience.work[0].organisation).toMatch(/^MAME/);
    expect(experience.work[4].date).toBe("Since 2025");
    expect(experience.work[4].role).toBe("Freelance developer");
  });
});

describe("achievements", () => {
  it("leads with the CCC perfect score", () => {
    expect(achievements.lines[0]).toMatchObject({
      rank: "75/75",
      result: "Canadian Computing Competition, perfect score",
      detail: "2026",
      href: null,
      accentRank: true,
    });
  });

  it("lists six lines, the CodeJam 16 People First award last, linked to its Devpost with the team photo", () => {
    expect(achievements.lines).toHaveLength(6);
    expect(achievements.lines[5]).toMatchObject({
      rank: "1st",
      result: "McGill CodeJam 16, People First category",
      href: "https://devpost.com/software/codejam16",
      accentRank: false,
      cursorTag: "See the Devpost",
      preview: {
        kind: "photo",
        photo: "codejam-16-team",
        alt: "The team with two CodeJam organizers in front of the ECHØ slide at McGill CodeJam 16",
        caption: [
          "4 Braincells with two CodeJam organizers",
          "Devpost, devpost.com",
        ],
      },
    });
  });

  it("accents exactly one rank", () => {
    expect(achievements.lines.filter((l) => l.accentRank)).toHaveLength(1);
  });
});

describe("links", () => {
  const allHrefs: readonly (string | null)[] = [
    ...achievements.lines.map((l) => l.href),
    ...projects.rows.map((r) => r.link?.href ?? null),
    ...sayHi.lines.map((l) => l.href),
    sayHi.address.href,
  ];
  const hrefs = allHrefs.filter((h): h is string => h !== null);

  it("has links to check", () => {
    expect(hrefs.length).toBeGreaterThan(0);
  });

  it.each(hrefs)("%s uses https, mailto or a root path", (href) => {
    expect(href).toMatch(SAFE_HREF);
  });
});

describe("projects", () => {
  it("lists five rows, MAME first, ECHØ last, numbered 02.2 to 02.6", () => {
    expect(projects.rows).toHaveLength(5);
    expect(projects.rows[0].name).toBe("MAME Tool Rental");
    expect(projects.rows[4].name).toBe("ECHØ");
    expect(projects.rows.map((r) => r.number)).toEqual([
      "02.2",
      "02.3",
      "02.4",
      "02.5",
      "02.6",
    ]);
  });
});

describe("phase 6 content", () => {
  it("has exactly 10 walkthrough frames in order", () => {
    const names = projects.flagship.walkthrough.frames.map((f) => f.frame);
    expect(names).toEqual([
      "facturo-01-accueil",
      "facturo-02-historique",
      "facturo-03-nouvelle-facture",
      "facturo-04-paiements",
      "facturo-05-parametres",
      "facturo-06-palette",
      "facturo-07-accueil-sombre",
      "facturo-08-menu-reduit",
      "facturo-09-mobile",
      "facturo-10-clients",
    ]);
    expect(projects.flagship.imageAlt).toBe(
      projects.flagship.walkthrough.frames[0].alt,
    );
  });

  it("gives every achievement a preview, text only for 75/75", () => {
    for (const line of achievements.lines) {
      expect(line.preview).toBeDefined();
    }
    const text = achievements.lines.filter((l) => l.preview.kind === "text");
    expect(text.map((l) => l.rank)).toEqual(["75/75"]);
  });

  it("puts marks on exactly the 7 listed rows", () => {
    const marks = [
      ...experience.work.map((w) => w.mark),
      ...experience.involvement.map((i) => i.mark),
    ];
    expect(marks.filter((m) => m !== null)).toEqual([
      "mame",
      "mercor",
      "facturo",
      "crc",
      "mcgill-robotics",
      "gdg",
      "icpc",
    ]);
    expect(experience.work[4].mark).toBeNull();
  });

  it("has one copy line and it is the mailto", () => {
    const copying = sayHi.lines.filter((l) => l.copies);
    expect(copying).toHaveLength(1);
    expect(copying[0].href.startsWith("mailto:")).toBe(true);
  });

  it("keeps the Facturo deep dive complete and free of unverified claims", () => {
    expect(facturo.meta.every((m) => m.length > 0)).toBe(true);
    expect(facturo.sections.length).toBe(3);
    expect(facturo.links.items.length).toBeGreaterThan(0);
    const text = JSON.stringify(facturo);
    expect(text).not.toMatch(/in production/i);
    expect(text).not.toMatch(/users/i);
    for (const item of facturo.links.items) {
      expect(item.href).toMatch(SAFE_HREF);
    }
  });
});

describe("ECHØ copy guard", () => {
  const echoRow = projects.rows.find((r) => r.name === "ECHØ");
  const award = achievements.lines[5];
  const scopes: Readonly<Record<string, string>> = {
    "content/echo": JSON.stringify(echo),
    "the Projects row": JSON.stringify(echoRow),
    "the Achievements line": JSON.stringify(award),
  };
  // Numbers and claims the team repo does not back (see the plan's Sources table).
  const BANNED: ReadonlyArray<readonly [string, RegExp]> = [
    ["202 sessions", /\b202\b/],
    ["a 3 m range", /\b3 m /],
    ["45%", /45%/],
    ["22%", /22%/],
    ["66%", /66%/],
    ["70%", /70%/],
    ["71%", /71%/],
    ["100 live trials", /100 (live )?trials/],
    ["the volume and GPU-cap lessons", /200%|10 W|9x slower/],
    ["77%", /77%/],
    ["40 hours", /40 hours/],
    ["stroke", /stroke/i],
    ["eczema", /eczema/i],
    ["Chrome", /chrome/i],
    ["an unapproved URL", /http/i],
    ["an em dash", /—/],
  ];
  // The live-trial figure (48 of 50 = 96%) is allowed on the ECHØ page only.
  const ECHO_PAGE_ONLY: ReadonlyArray<readonly [string, RegExp]> = [
    ["48 of 50", /48 of 50/],
    ["96", /96/],
  ];
  // The three approved external links are the only URLs allowed.
  const APPROVED_URLS = [
    "https://echo-codejam16.vercel.app",
    "https://github.com/I-ala-Wilson/codejam16",
    "https://devpost.com/software/codejam16",
  ];
  const withoutApproved = (text: string): string =>
    APPROVED_URLS.reduce((t, u) => t.split(u).join(""), text);

  for (const [scope, text] of Object.entries(scopes)) {
    for (const [label, pattern] of BANNED) {
      it(`${scope} has no ${label}`, () => {
        expect(withoutApproved(text)).not.toMatch(pattern);
      });
    }
  }

  for (const scope of ["the Projects row", "the Achievements line"]) {
    for (const [label, pattern] of ECHO_PAGE_ONLY) {
      it(`${scope} has no ${label}`, () => {
        expect(scopes[scope]).not.toMatch(pattern);
      });
    }
  }

  it("gives the live-trial figure once, as 48 of 50 and 96%, with no 45% or 70% claim", () => {
    const part = echo.sections.find((s) => s.id === "part");
    expect(part).toBeDefined();
    const text = JSON.stringify(part);
    expect(text).toContain("it got 48 of 50 live trials right, 96%.");
    expect(JSON.stringify(echo).match(/96/g)).toHaveLength(1);
    expect(JSON.stringify(echo).match(/48 of 50/g)).toHaveLength(1);
    expect(text).toContain("rolled it back");
    expect(text).not.toMatch(/45%|22%|70%/);
  });

  it("states the training time and the test laptop as Yahya corrected them", () => {
    const text = JSON.stringify(echo);
    expect(text).toContain("Training the model took about 5 hours.");
    expect(text).toContain("On my laptop, calibrated to it,");
    // the old claims: a 3 minute retrain per new laptop, and the demo MacBook Pro as the test laptop
    expect(text).not.toMatch(/3 minutes|retrain of|MacBook/);
  });

  it("keeps four sections, three with figures, and the dropped sentences off the page", () => {
    expect(echo.sections.map((s) => s.id)).toEqual([
      "how",
      "apps",
      "part",
      "team",
    ]);
    const figured = echo.sections.filter((s) => "figure" in s);
    expect(figured.map((s) => s.id)).toEqual(["how", "apps", "team"]);
    const text = JSON.stringify(echo);
    expect(text).not.toMatch(/PyTorch|epochs|Next: more data/);
    expect(text).toContain("In one live test it caught 14 of 15 scratches.");
    expect(text).not.toMatch(/our live tests/);
  });

  it("links to the three approved external pages, then back to Projects", () => {
    expect(echo.links.items).toEqual([
      {
        label: "Live demo",
        href: "https://echo-codejam16.vercel.app",
        source: "Vercel",
        external: true,
      },
      {
        label: "Code",
        href: "https://github.com/I-ala-Wilson/codejam16",
        source: "GitHub, teammate's repo",
        external: true,
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/codejam16",
        source: "devpost.com",
        external: true,
      },
      {
        label: "Back to Projects",
        href: "/projects/",
        source: null,
        external: false,
      },
    ]);
  });

  it("opens the row in the same tab with no external link", () => {
    expect(echoRow?.link).toBeNull();
    expect(echoRow?.dive).toEqual({
      label: "How it works",
      href: "/projects/echo/",
    });
    expect(echoRow?.diveCursorTag).toBe("Read about ECHØ");
  });
});

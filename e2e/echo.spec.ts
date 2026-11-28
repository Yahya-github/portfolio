// ECHØ deep dive media: three spectrograms and the team photo, no overflow, no layout shift.
import { test, expect, type Page } from "@playwright/test";
import { echo } from "../content/echo";

const ROUTE = "/projects/echo/";
const VIEWPORTS = [
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 320, height: 568 },
] as const;

async function scrollThrough(page: Page): Promise<void> {
  // lazy images only load near the viewport
  await page.evaluate(async () => {
    const step = Math.max(200, window.innerHeight / 2);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
}

test("the ECHØ page has four ruled sections and Links", async ({ page }) => {
  await page.goto(ROUTE);
  await expect(page.locator("main h2")).toHaveText([
    "How it works",
    "Three apps, one sonar",
    "My part",
    "Team",
    "Links",
  ]);
  await expect(page.locator("#dd-camera")).toHaveCount(0);
  await expect(page.locator("main")).toContainText(
    "In one live test it caught 14 of 15 scratches.",
  );
  await expect(page.locator("main")).toContainText(
    "it got 48 of 50 live trials right, 96%.",
  );
  await expect(page.locator("main")).not.toContainText("200%");
});

test("the Care, Lock and Habit pictures animate by default and the pause button swaps them to posters", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(ROUTE);
  const imgs = page.locator("main figure img[data-gif]");
  await expect(imgs).toHaveCount(3);
  const sources = async (): Promise<string[]> =>
    imgs.evaluateAll((els) =>
      els.map((el) => (el as HTMLImageElement).currentSrc),
    );
  const button = page.locator("main figure button");
  await button.scrollIntoViewIfNeeded();
  await expect(button).toHaveText("Pause animations");
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await expect
    .poll(async () => (await sources()).every((u) => u.endsWith(".gif")))
    .toBe(true);
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(button).toHaveText("Play animations");
  await expect
    .poll(async () =>
      (await sources()).every((u) => u.endsWith("-poster-480.webp")),
    )
    .toBe(true);
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await expect
    .poll(async () => (await sources()).every((u) => u.endsWith(".gif")))
    .toBe(true);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });

  test("posters show, the button starts as Play and plays the GIFs on request", async ({
    page,
  }) => {
    await page.goto(ROUTE);
    const imgs = page.locator("main figure img[data-gif]");
    const sources = async (): Promise<string[]> =>
      imgs.evaluateAll((els) =>
        els.map((el) => (el as HTMLImageElement).currentSrc),
      );
    const button = page.locator("main figure button");
    await button.scrollIntoViewIfNeeded();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect
      .poll(async () =>
        (await sources()).every((u) => u.endsWith("-poster-480.webp")),
      )
      .toBe(true);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await expect
      .poll(async () => (await sources()).every((u) => u.endsWith(".gif")))
      .toBe(true);
  });
});

for (const vp of VIEWPORTS) {
  test.describe(`${vp.width}x${vp.height}`, () => {
    test.use({ viewport: vp });

    test("figures, alt text, captions and sizes", async ({ page }) => {
      await page.goto(ROUTE);
      const figures = page.locator("main figure");
      await expect(figures).toHaveCount(3);
      const imgs = page.locator("main figure img");
      await expect(imgs).toHaveCount(7);
      for (const img of await imgs.all()) {
        expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(10);
        await expect(img).toHaveAttribute("loading", "lazy");
        await expect(img).toHaveAttribute("width", /^\d+$/);
        await expect(img).toHaveAttribute("height", /^\d+$/);
      }
      await expect(figures.nth(0).locator("figcaption")).toHaveText(
        echo.sections[0].figure.caption,
      );
      await expect(figures.nth(0).locator("li > span")).toHaveText([
        "Push",
        "Wave",
        "Undo",
      ]);
      await expect(figures.nth(1).locator("li > span")).toHaveText([
        "Care",
        "Lock",
        "Habit",
      ]);
      await expect(figures.nth(1).locator("figcaption")).toHaveText(
        "Care, Lock and Habit, animated from our pitch site.",
      );
      await expect(figures.nth(2).locator("figcaption")).toHaveText(
        "4 Braincells at McGill CodeJam 16, with two organizers.",
      );
      await expect(figures.nth(2).locator("img")).toHaveAttribute(
        "alt",
        "The team with two CodeJam organizers in front of the ECHØ slide at McGill CodeJam 16",
      );
    });

    test("images load, stay inside the page and cause no layout shift", async ({
      page,
    }) => {
      await page.goto(ROUTE);
      const before = await page.evaluate(
        () => document.documentElement.scrollHeight,
      );
      await scrollThrough(page);
      const result = await page.evaluate(() => ({
        broken: [...document.querySelectorAll("main figure img")].filter(
          (i) =>
            !(i as HTMLImageElement).complete ||
            (i as HTMLImageElement).naturalWidth === 0,
        ).length,
        outside: [...document.querySelectorAll("main figure img")].filter(
          (i) =>
            i.getBoundingClientRect().right >
            document.documentElement.clientWidth + 1,
        ).length,
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
        after: document.documentElement.scrollHeight,
      }));
      expect(result.broken).toBe(0);
      expect(result.outside).toBe(0);
      expect(result.scroll).toBeLessThanOrEqual(result.client);
      expect(result.after).toBe(before);
    });
  });
}

for (const [index, name] of [
  [0, "spectrograms"],
  [1, "app pictures"],
] as const) {
  test(`the three ${name} sit side by side on desktop and stack on a phone`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(ROUTE);
    const imgs = page.locator("main figure").nth(index).locator("img");
    await expect(imgs).toHaveCount(3);
    const boxes = await Promise.all(
      (await imgs.all()).map((i) => i.boundingBox()),
    );
    const ys = boxes.map((b) => Math.round(b?.y ?? -1));
    expect(new Set(ys).size).toBe(1);
    await page.setViewportSize({ width: 390, height: 844 });
    const phone = await Promise.all(
      (await imgs.all()).map((i) => i.boundingBox()),
    );
    for (const [i, b] of phone.entries()) {
      if (!b) throw new Error("no bounding box");
      const prev = phone[i - 1];
      if (prev) expect(b.y).toBeGreaterThan(prev.y + prev.height - 1);
    }
  });
}

test("the figures add only the pause button, so the links keep their order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(ROUTE);
  const mainLinks = await page
    .locator("main a")
    .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  expect(mainLinks).toEqual([
    "https://echo-codejam16.vercel.app",
    "https://github.com/I-ala-Wilson/codejam16",
    "https://devpost.com/software/codejam16",
    "/projects/",
  ]);
  // the figures add no tab stops of their own; the one control is the pause button
  await expect(page.locator("main figure [tabindex]")).toHaveCount(0);
  await expect(page.locator("main figure a")).toHaveCount(0);
  await expect(page.locator("main figure button")).toHaveCount(1);
});

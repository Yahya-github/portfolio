// Project logos on the Projects page: mono at rest, colour on hover or tap (reuses the OrgMark mechanism).
import { expect, test, type Locator, type Page } from "@playwright/test";
import { open } from "./helpers/pager";

const ROOT = "#page-projects";
const LEAD = `${ROOT} [data-dive-source="/projects/facturo/"]`;
const ROWS = `${ROOT} ol > li`;
const GREY = "rgb(142, 142, 142)";
/** Per project container: the pictogram and its accent, or the org mark kept for MAME and CRC problems. */
const EXPECTED = [
  { glyph: "facturo", accent: "rgb(232, 197, 71)" },
  { mark: "mame" },
  { glyph: "atlantis", accent: "rgb(95, 168, 240)" },
  { mark: "crc" },
  { glyph: "robot", accent: "rgb(242, 104, 92)" },
  { glyph: "echo", accent: "rgb(192, 142, 242)" },
] as const;

const opacityOf = (l: Locator) =>
  l.evaluate((el) => getComputedStyle(el).opacity);
const fillOf = (l: Locator) => l.evaluate((el) => getComputedStyle(el).fill);

/** The six project containers: the flagship lead, then the five rows. */
const containers = (page: Page): Locator => page.locator(`${LEAD}, ${ROWS}`);

/** Hover target: the flagship is hovered on its name, clear of the walkthrough. */
const hoverTarget = (item: Locator, i: number): Locator =>
  i === 0 ? item.locator("h2, h3").first() : item;

test.describe("project logos on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test.beforeEach(async ({ page }) => {
    await open(page, "/projects/", { width: 1440, height: 900 });
  });

  test("each project has the right logo: a grey pictogram, or the org mark for MAME and CRC problems", async ({
    page,
  }) => {
    const items = containers(page);
    await expect(items).toHaveCount(6);
    for (const [i, want] of EXPECTED.entries()) {
      const item = items.nth(i);
      await expect(item).toHaveAttribute("data-tap-colour", "");
      if ("glyph" in want) {
        const glyph = item.locator("svg[data-glyph]");
        await expect(glyph).toHaveCount(1);
        await expect(glyph).toHaveAttribute("data-glyph", want.glyph);
        await expect(glyph).toHaveAttribute("aria-hidden", "true");
        await expect(item.locator("[data-mark]")).toHaveCount(0);
        expect(await fillOf(glyph.locator("path"))).toBe(GREY);
      } else {
        const mark = item.locator("[data-mark]");
        await expect(mark).toHaveCount(1);
        await expect(mark).toHaveAttribute("data-mark", want.mark);
        await expect(item.locator("svg[data-glyph]")).toHaveCount(0);
        const mono = mark.locator("img").first();
        await expect
          .poll(() =>
            mono.evaluate(
              (e: HTMLImageElement) => e.complete && e.naturalWidth,
            ),
          )
          .toBeGreaterThan(0);
        expect(
          await mono.evaluate((e: HTMLImageElement) => e.currentSrc),
        ).toContain("-mono");
        expect(await opacityOf(mark.locator("img").nth(1))).toBe("0");
      }
    }
  });

  test("hovering a project fills its pictogram with its accent, or reveals the org mark's colour", async ({
    page,
  }) => {
    const items = containers(page);
    for (const [i, want] of EXPECTED.entries()) {
      const item = items.nth(i);
      await hoverTarget(item, i).hover();
      if ("glyph" in want) {
        const path = item.locator("svg[data-glyph] path");
        await expect.poll(() => fillOf(path)).toBe(want.accent);
        await page.mouse.move(2, 2);
        await expect.poll(() => fillOf(path)).toBe(GREY);
      } else {
        const mark = item.locator("[data-mark]");
        await expect
          .poll(() => opacityOf(mark.locator("img").nth(1)))
          .toBe("1");
        expect(await opacityOf(mark.locator("img").first())).toBe("1");
        await page.mouse.move(2, 2);
        await expect
          .poll(() => opacityOf(mark.locator("img").nth(1)))
          .toBe("0");
      }
    }
  });

  test("every row head stays on one line", async ({ page }) => {
    const heads = page.locator(`${ROWS} > div:first-child`);
    for (let i = 0; i < (await heads.count()); i++) {
      const height = await heads
        .nth(i)
        .evaluate((el) => el.getBoundingClientRect().height);
      expect(height).toBeLessThan(40);
    }
  });
});

for (const vp of [
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
]) {
  test.describe(`row heads at ${vp.width}x${vp.height}`, () => {
    test.use({ viewport: vp });

    test("name, mark and links share one line and stay inside the column", async ({
      page,
    }) => {
      await open(page, "/projects/", vp);
      const rows = page.locator(ROWS);
      for (let i = 0; i < (await rows.count()); i++) {
        const row = rows.nth(i);
        const result = await row.evaluate((li) => {
          const head = li.firstElementChild as HTMLElement;
          const box = head.getBoundingClientRect();
          const kids = [...head.children].map((c) => c.getBoundingClientRect());
          return {
            height: box.height,
            right: Math.max(...kids.map((k) => k.right)),
            headRight: box.right,
            tops: new Set(kids.map((k) => Math.round(k.top + k.height / 2))),
          };
        });
        expect(result.height, `row ${i} head wraps`).toBeLessThan(40);
        expect(result.right).toBeLessThanOrEqual(result.headRight + 1);
      }
    });
  });
}

test.describe("project logos on touch", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });

  test("a tap colours a project and a second tap releases it", async ({
    page,
  }) => {
    await page.goto("/projects/");
    await expect(page.locator('main#content[data-phase="idle"]')).toHaveCount(
      1,
    );
    const items = containers(page);
    await expect(items).toHaveCount(6);
    for (const i of [0, 1, 2, 4, 5]) {
      const item = items.nth(i);
      const target =
        i === 0 ? item.locator("h2, h3").first() : item.locator("p").first();
      await target.scrollIntoViewIfNeeded();
      const glyph = item.locator("svg[data-glyph] path");
      await target.tap();
      await expect(item).toHaveAttribute("data-colour", "");
      if (await glyph.count()) {
        await expect
          .poll(() => fillOf(glyph))
          .toBe("glyph" in EXPECTED[i] ? EXPECTED[i].accent : "");
      }
      await target.tap();
      await expect(item).not.toHaveAttribute("data-colour", "");
      if (await glyph.count())
        await expect.poll(() => fillOf(glyph)).toBe(GREY);
    }
  });
});

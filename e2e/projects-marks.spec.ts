// Project logos on the Projects page: mono at rest, colour on hover or tap (reuses the OrgMark mechanism).
import { expect, test, type Locator, type Page } from "@playwright/test";
import { open } from "./helpers/pager";

const ROOT = "#page-projects";
const LEAD = `${ROOT} [data-dive-source="/projects/facturo/"]`;
const ROWS = `${ROOT} ol > li`;
const EXPECTED = ["facturo", "mame", "atlantis", "crc", "crc", "echo"];

const opacityOf = (l: Locator) =>
  l.evaluate((el) => getComputedStyle(el).opacity);

/** The six project containers: the flagship lead, then the five rows. */
const containers = (page: Page): Locator => page.locator(`${LEAD}, ${ROWS}`);

test.describe("project logos on desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test.beforeEach(async ({ page }) => {
    await open(page, "/projects/", { width: 1440, height: 900 });
  });

  test("every project has its logo with a mono and a colour layer", async ({
    page,
  }) => {
    const items = containers(page);
    await expect(items).toHaveCount(6);
    for (const [i, name] of EXPECTED.entries()) {
      const item = items.nth(i);
      await expect(item).toHaveAttribute("data-tap-colour", "");
      const mark = item.locator("[data-mark]");
      await expect(mark).toHaveCount(1);
      await expect(mark).toHaveAttribute("data-mark", name);
      await expect(mark).toHaveAttribute("aria-hidden", "true");
      const mono = mark.locator("img").first();
      await expect
        .poll(() =>
          mono.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth),
        )
        .toBeGreaterThan(0);
      expect(
        await mono.evaluate((e: HTMLImageElement) => e.currentSrc),
      ).toContain("-mono");
      expect(await opacityOf(mark.locator("img").nth(1))).toBe("0");
    }
  });

  test("hovering a project turns its colour layer opaque while the mono layer stays", async ({
    page,
  }) => {
    const items = containers(page);
    for (let i = 0; i < 6; i++) {
      const item = items.nth(i);
      const mark = item.locator("[data-mark]");
      // the flagship is hovered on its name, clear of the walkthrough
      await (i === 0 ? item.locator("h2, h3").first() : item).hover();
      await expect.poll(() => opacityOf(mark.locator("img").nth(1))).toBe("1");
      expect(await opacityOf(mark.locator("img").first())).toBe("1");
      await page.mouse.move(2, 2);
      await expect.poll(() => opacityOf(mark.locator("img").nth(1))).toBe("0");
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
    for (const i of [0, 1, 4, 5]) {
      const item = items.nth(i);
      const target =
        i === 0 ? item.locator("h2, h3").first() : item.locator("p").first();
      await target.scrollIntoViewIfNeeded();
      await target.tap();
      await expect(item).toHaveAttribute("data-colour", "");
      await target.tap();
      await expect(item).not.toHaveAttribute("data-colour", "");
    }
  });
});

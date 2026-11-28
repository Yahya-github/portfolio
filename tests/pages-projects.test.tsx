import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PageLevelProvider } from "@/components/pages/PageLevel";
import { ProjectsPage } from "@/components/pages/ProjectsPage";
import { projects } from "@/content/projects";

afterEach(cleanup);

function renderPage(headingLevel: 1 | 2 = 1, isCurrent = true) {
  return render(
    <PageLevelProvider level={headingLevel}>
      <ProjectsPage isCurrent={isCurrent} />
    </PageLevelProvider>,
  );
}

describe("ProjectsPage", () => {
  it("renders the visually hidden title and the Facturo lead", () => {
    const { container } = renderPage();
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveAttribute("id", "title-projects");
    expect(h1).toHaveAccessibleName(projects.title);
    expect(
      screen.getByRole("heading", { level: 2, name: projects.flagship.name }),
    ).toBeInTheDocument();
    for (const line of projects.flagship.lines) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }
    expect(container.firstElementChild).toHaveClass("grid");
  });

  it("renders ten frames, only frame 1 grey loaded eagerly", () => {
    const { container } = renderPage(1, true);
    const frames = container.querySelectorAll("[data-frame]");
    expect(frames).toHaveLength(10);
    frames.forEach((fr, i) => {
      const grey = fr.querySelector('img[data-twin="grey"]');
      const colour = fr.querySelector('img[data-twin="colour"]');
      expect(colour).toHaveAttribute("alt", "");
      expect(colour).toHaveAttribute("data-src");
      expect(colour).toHaveAttribute("data-defer");
      expect(colour).not.toHaveAttribute("src");
      if (i === 0) {
        expect(grey).toHaveAttribute("src");
        expect(grey).toHaveAttribute("loading", "eager");
        expect(grey).toHaveAttribute("alt", expect.stringMatching(/Facturo/));
      } else {
        expect(grey).not.toHaveAttribute("src");
        expect(grey).toHaveAttribute("data-src");
        expect(grey).toHaveAttribute("data-defer");
        expect(fr).toHaveAttribute("aria-hidden", "true");
      }
    });
  });

  it("exposes the walkthrough group, three named controls and the counter", () => {
    const { container } = renderPage();
    const group = container.querySelector("[data-walk]");
    expect(group).toHaveAttribute("role", "group");
    expect(group).toHaveAttribute("aria-roledescription", "walkthrough");
    expect(group).toHaveAttribute("tabindex", "0");
    const c = projects.flagship.walkthrough.controls;
    const buttons = container.querySelectorAll("button");
    expect(buttons).toHaveLength(3);
    expect(
      Array.from(buttons).map((b) => b.getAttribute("aria-label")),
    ).toEqual([c.pauseName, c.previousName, c.nextName]);
    expect(container.querySelector("[data-walk-counter]")).toHaveTextContent(
      "01 / 10, Home",
    );
  });

  it("loads lazily when not current and shifts heading levels down", () => {
    const { container } = renderPage(2, false);
    expect(
      container.querySelector('[data-frame="0"] img[data-twin="grey"]'),
    ).toHaveAttribute("loading", "lazy");
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    expect(screen.getByRole("heading", { level: 2 })).toHaveAttribute(
      "id",
      "title-projects",
    );
    expect(
      screen.getByRole("heading", { level: 3, name: projects.flagship.name }),
    ).toBeInTheDocument();
  });

  it("renders five rows with number, sub-level name and three lines", () => {
    const { container } = renderPage();
    const items = container.querySelectorAll("ol > li");
    expect(items).toHaveLength(5);
    items.forEach((li, i) => {
      const row = projects.rows[i];
      const scope = within(li as HTMLElement);
      expect(scope.getByText(row.number)).toBeInTheDocument();
      expect(
        scope.getByRole("heading", { level: 2, name: row.name }),
      ).toBeInTheDocument();
      const ps = li.querySelectorAll("p");
      expect(ps).toHaveLength(3);
      ps.forEach((p, j) => expect(p).toHaveTextContent(row.lines[j]));
      expect(ps[1].className).toMatch(/mid/);
    });
    expect(items[0]).toHaveTextContent("02.2");
    expect(items[4]).toHaveTextContent("02.6");
  });

  it("links rows with an external link in a new tab and the rest unlinked", () => {
    const { container } = renderPage();
    const items = container.querySelectorAll("ol > li");
    const labels: string[] = [];
    items.forEach((li, i) => {
      const row = projects.rows[i];
      const links = li.querySelectorAll('a[target="_blank"]');
      if (row.link === null) {
        expect(links).toHaveLength(0);
        return;
      }
      expect(links).toHaveLength(1);
      expect(links[0]).toHaveAttribute("href", row.link.href);
      expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
      labels.push(links[0].textContent ?? "");
    });
    expect(labels).toEqual(["Live site", "Code", "Team site"]);
    expect(within(items[2] as HTMLElement).queryByRole("link")).toBeNull(); // CRC problems
  });

  it("links Atlantis, Robot firmware and ECHØ to their routes in the same tab, before the external link", () => {
    const { container } = renderPage();
    const items = container.querySelectorAll("ol > li");
    const cases: [number, string, string, string][] = [
      [1, "Play", "/projects/atlantis/", "Code"],
      [3, "3D model", "/projects/robot/", "Team site"],
    ];
    for (const [idx, label, href, ext] of cases) {
      const links = items[idx].querySelectorAll("a");
      expect(links).toHaveLength(2);
      expect(links[0]).toHaveTextContent(label);
      expect(links[0]).toHaveAttribute("href", href);
      expect(links[0]).not.toHaveAttribute("target");
      expect(links[0]).not.toHaveAttribute("rel");
      expect(links[1]).toHaveTextContent(ext);
      expect(links[1]).toHaveAttribute("target", "_blank");
    }
    expect(items[1].querySelector("a")).toHaveAttribute(
      "data-cursor-tag",
      "Play Atlantis",
    );
    expect(items[3].querySelector("a")).toHaveAttribute(
      "data-cursor-tag",
      "Rotate the robot",
    );
    const echoLinks = items[4].querySelectorAll("a");
    expect(echoLinks).toHaveLength(1);
    expect(echoLinks[0]).toHaveTextContent("How it works");
    expect(echoLinks[0]).toHaveAttribute("href", "/projects/echo/");
    expect(echoLinks[0]).not.toHaveAttribute("target");
    expect(echoLinks[0]).not.toHaveAttribute("rel");
    expect(echoLinks[0]).toHaveAttribute("data-cursor-tag", "Read about ECHØ");
    for (const idx of [0, 2]) {
      expect(projects.rows[idx].dive).toBeNull();
      expect(items[idx].querySelector('a:not([target="_blank"])')).toBeNull();
    }
  });

  it("links the Facturo deep dive once", () => {
    renderPage();
    const link = screen.getByRole("link", { name: "Read the deep dive" });
    expect(link).toHaveAttribute("href", "/projects/facturo/");
    expect(screen.getAllByRole("link")).toHaveLength(7);
  });

  it("gives the MAME row its mark, trigger and preview", () => {
    const { container } = renderPage();
    const items = container.querySelectorAll("ol > li");
    const mame = items[0] as HTMLElement;
    expect(mame).toHaveAttribute("data-preview-item");
    expect(mame).toHaveAttribute("data-tap-colour");
    expect(mame.querySelectorAll('[data-mark="mame"]')).toHaveLength(1);
    const live = within(mame).getByRole("link", { name: "Live site" });
    expect(live).toHaveAttribute("data-preview-trigger");
    expect(live).toHaveAttribute("target", "_blank");
    expect(live).toHaveAttribute("rel", "noopener noreferrer");
    expect(live).toHaveAttribute("data-cursor-tag", "Live site");
    const img = mame.querySelector("[data-preview] img");
    expect(img).toHaveAttribute("alt", projects.rows[0].preview?.alt);
    for (let i = 1; i < items.length; i++) {
      expect(items[i].querySelector("[data-preview]")).toBeNull();
    }
  });

  it("gives the flagship, Atlantis, Robot firmware and ECHØ a pictogram, and MAME and CRC problems an org mark", () => {
    const { container } = renderPage();
    const lead = container.querySelector(
      "[data-dive-source='/projects/facturo/']",
    );
    expect(lead).toHaveAttribute("data-tap-colour");
    expect(lead?.querySelector("[data-mark]")).toBeNull();
    expect(
      lead?.querySelector("svg[data-glyph]")?.getAttribute("data-glyph"),
    ).toBe("facturo");
    const items = [...container.querySelectorAll("ol > li")];
    expect(
      items.map(
        (li) =>
          li.querySelector("svg[data-glyph]")?.getAttribute("data-glyph") ??
          null,
      ),
    ).toEqual([null, "atlantis", null, "robot", "echo"]);
    expect(
      items.map(
        (li) =>
          li.querySelector("[data-mark]")?.getAttribute("data-mark") ?? null,
      ),
    ).toEqual(["mame", null, "crc", null, null]);
    expect(projects.rows.map((r) => [r.mark, r.glyph])).toEqual([
      ["mame", null],
      [null, "atlantis"],
      ["crc", null],
      [null, "robot"],
      [null, "echo"],
    ]);
    for (const el of [lead, ...items]) {
      expect(el).toHaveAttribute("data-tap-colour");
      expect(el?.querySelectorAll("svg[data-glyph], [data-mark]")).toHaveLength(
        1,
      );
    }
    for (const svg of container.querySelectorAll("svg[data-glyph]")) {
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg.querySelector("path")?.getAttribute("fill-rule")).toBe(
        "evenodd",
      );
      expect(svg.getAttribute("viewBox")).toMatch(/^\d+ \d+ \d+ \d+$/);
    }
    for (const mark of container.querySelectorAll("[data-mark]")) {
      expect(mark).toHaveAttribute("aria-hidden", "true");
      const imgs = [...mark.querySelectorAll("img")];
      expect(imgs).toHaveLength(2);
      expect(imgs[0].getAttribute("src")).toMatch(/-mono/);
      expect(imgs[1].getAttribute("src")).not.toMatch(/-mono/);
      for (const img of imgs) expect(img).toHaveAttribute("alt", "");
    }
  });

  it("names all six projects and keeps three lines per row", () => {
    const { container } = renderPage();
    for (const r of projects.rows) {
      expect(screen.getByRole("heading", { name: r.name })).toBeInTheDocument();
    }
    container.querySelectorAll("ol > li").forEach((li) => {
      expect(li.querySelectorAll(":scope > p")).toHaveLength(3);
    });
  });
});

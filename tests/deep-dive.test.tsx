import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DeepDiveFooter } from "@/components/deep-dive/DeepDiveFooter";
import { EchoDeepDive } from "@/components/deep-dive/EchoDeepDive";
import { FacturoDeepDive } from "@/components/deep-dive/FacturoDeepDive";
import { echo } from "@/content/echo";
import { facturo } from "@/content/facturo";
import { site } from "@/content/site";

afterEach(cleanup);

describe("FacturoDeepDive", () => {
  it("renders one h1 and the four section headings in order", () => {
    render(<FacturoDeepDive />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Facturo" }),
    ).toBeInTheDocument();
    const h2s = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(h2s).toEqual(["Problem", "What I built", "Result", "Links"]);
  });

  it("renders five images with alts from content", () => {
    render(<FacturoDeepDive />);
    const imgs = screen.getAllByRole("img");
    expect(imgs).toHaveLength(5);
    const alts = facturo.sections.flatMap((s) => s.images.map((i) => i.alt));
    expect(imgs.map((i) => i.getAttribute("alt")).sort()).toEqual(
      [...alts].sort(),
    );
  });

  it("opens the demo repo safely in a new tab", () => {
    render(<FacturoDeepDive />);
    const link = screen.getByRole("link", { name: "Demo repo" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("EchoDeepDive", () => {
  it("renders one h1 and the ruled sections in order", () => {
    render(<EchoDeepDive />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "ECHØ" }),
    ).toBeInTheDocument();
    const h2s = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(h2s).toEqual([
      "How it works",
      "Three apps, one sonar",
      "My part",
      "Team",
      "Links",
    ]);
  });

  it("has four ruled sections plus Links, with the camera and numbers text inside the first three", () => {
    const { container } = render(<EchoDeepDive />);
    expect(echo.sections).toHaveLength(4);
    const how = container.querySelector('section[aria-labelledby="dd-how"]');
    expect(how?.textContent).toContain(
      "No camera, no extra hardware and no audio kept: only gesture events leave the laptop.",
    );
    const apps = container.querySelector('section[aria-labelledby="dd-apps"]');
    expect(apps?.textContent).toContain(
      "In one live test it caught 14 of 15 scratches.",
    );
    const part = container.querySelector('section[aria-labelledby="dd-part"]');
    expect(part?.textContent).toContain("over 70% of gestures");
    expect(part?.querySelector("figure")).toBeNull();
    for (const id of ["camera", "model", "agents", "numbers", "learned"]) {
      expect(container.querySelector(`#dd-${id}`)).toBeNull();
    }
  });

  it("shows spectrograms, app pictures and the team photo in three figures, each with alt and a caption", () => {
    const { container } = render(<EchoDeepDive />);
    const figures = [...container.querySelectorAll("figure")];
    expect(figures).toHaveLength(3);
    const [spectra, apps, team] = figures;

    const specImgs = [...spectra.querySelectorAll("img")];
    expect(specImgs).toHaveLength(3);
    expect(specImgs.map((i) => i.getAttribute("alt"))).toEqual([
      expect.stringMatching(/^Spectrogram of a push:/),
      expect.stringMatching(/^Spectrogram of a wave:/),
      expect.stringMatching(/^Spectrogram of an undo:/),
    ]);
    expect(
      [...spectra.querySelectorAll("li > span")].map((l) => l.textContent),
    ).toEqual(["Push", "Wave", "Undo"]);
    expect(spectra.querySelectorAll("figcaption")).toHaveLength(1);
    expect(spectra.querySelector("figcaption")?.textContent).toBe(
      "Push, wave and undo, from my own recordings. Each picture is the echo around the 20 kHz tone. Above the line the hand is moving toward the laptop, below it the hand is moving away.",
    );

    const appImgs = [...apps.querySelectorAll("img")];
    expect(appImgs.map((i) => i.getAttribute("alt"))).toEqual([
      expect.stringMatching(
        /^Black and white dithered picture of a person lying in a bed/,
      ),
      expect.stringMatching(
        /^Black and white dithered picture of a screen with an UNLOCKED label/,
      ),
      expect.stringMatching(
        /^Black and white dithered picture of two crossed arms/,
      ),
    ]);
    expect(
      [...apps.querySelectorAll("li > span")].map((l) => l.textContent),
    ).toEqual(["Care", "Lock", "Habit"]);
    expect(apps.querySelectorAll("figcaption")).toHaveLength(1);
    expect(apps.querySelector("figcaption")?.textContent).toBe(
      "Care, Lock and Habit, from our pitch site.",
    );
    expect(apps.closest("section")?.getAttribute("aria-labelledby")).toBe(
      "dd-apps",
    );

    const teamImgs = [...team.querySelectorAll("img")];
    expect(teamImgs).toHaveLength(1);
    expect(teamImgs[0]).toHaveAttribute(
      "alt",
      "The team with two CodeJam organizers in front of the ECHØ slide at McGill CodeJam 16",
    );
    expect(team.querySelector("figcaption")?.textContent).toBe(
      "4 Braincells at McGill CodeJam 16, with two organizers.",
    );
    expect(team.closest("section")?.getAttribute("aria-labelledby")).toBe(
      "dd-team",
    );

    for (const img of container.querySelectorAll("img")) {
      expect(img.getAttribute("alt")?.length).toBeGreaterThan(10);
      expect(img).toHaveAttribute("loading", "lazy");
      expect(Number(img.getAttribute("width"))).toBeGreaterThan(0);
      expect(Number(img.getAttribute("height"))).toBeGreaterThan(0);
    }
  });

  it("has seven images, one pictogram, three safe external links and Back", () => {
    const { container } = render(<EchoDeepDive />);
    expect(screen.queryAllByRole("img")).toHaveLength(7);
    expect(container.querySelectorAll('[data-mark="echo"]')).toHaveLength(1);
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual([
      "Live demo",
      "Code",
      "Devpost",
      "Back to Projects",
    ]);
    const external = links.slice(0, 3);
    expect(external.map((l) => l.getAttribute("href"))).toEqual([
      "https://echo-codejam16.vercel.app",
      "https://github.com/I-ala-Wilson/codejam16",
      "https://devpost.com/software/codejam16",
    ]);
    for (const l of external) {
      expect(l).toHaveAttribute("target", "_blank");
      expect(l).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(links[3]).toHaveAttribute("href", "/projects/");
    expect(links[3]).not.toHaveAttribute("target");
  });
});

describe("DeepDiveFooter", () => {
  it("has only a Back to Projects link and no pager chrome", () => {
    const { container } = render(
      <DeepDiveFooter project="facturo" backLabel="Back to Projects" />,
    );
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveTextContent("Back to Projects");
    expect(links[0]).toHaveAttribute("href", "/projects/");
    expect(container.querySelector("footer")).toHaveAttribute(
      "data-dive",
      "facturo",
    );
    expect(container.querySelector("[data-pager]")).toBeNull();
    expect(container.querySelector("[data-hint]")).toBeNull();
    expect(container.querySelector("[data-motion-toggle]")).toBeNull();
  });

  it("renders one motion toggle when motion is on", () => {
    const { container } = render(
      <DeepDiveFooter project="robot" backLabel="Back to Projects" motion />,
    );
    const buttons = container.querySelectorAll("button[data-motion-toggle]");
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveTextContent(site.motion.pause);
    expect(buttons[0]).toHaveTextContent(site.motion.play);
  });
});

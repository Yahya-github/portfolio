import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DeepDiveFooter } from "@/components/deep-dive/DeepDiveFooter";
import { EchoDeepDive } from "@/components/deep-dive/EchoDeepDive";
import { FacturoDeepDive } from "@/components/deep-dive/FacturoDeepDive";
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
      "No camera",
      "Three apps on top",
      "The model",
      "My part",
      "Built with AI agents",
      "Honest numbers",
      "What I learned the hard way",
      "Team",
      "Links",
    ]);
  });

  it("has no images, one pictogram, three safe external links and Back", () => {
    const { container } = render(<EchoDeepDive />);
    expect(screen.queryAllByRole("img")).toHaveLength(0);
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

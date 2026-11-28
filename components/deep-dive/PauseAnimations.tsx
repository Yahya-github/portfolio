"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./deep-dive.module.css";

const REDUCED = "(prefers-reduced-motion: reduce)";

interface PauseAnimationsProps {
  readonly pause: string;
  readonly play: string;
}

/** Points every animated picture in the figure at its poster (paused) or its GIF (playing). */
function apply(figure: Element | null | undefined, paused: boolean): void {
  if (!figure) return;
  for (const img of figure.querySelectorAll<HTMLImageElement>(
    "img[data-gif]",
  )) {
    const source = img.parentElement?.querySelector("source");
    // Paused: the poster source always matches. Playing: it never does, so the GIF fallback shows.
    if (source) source.media = paused ? "all" : "not all";
    img.src = (paused ? img.dataset.poster : img.dataset.gif) ?? img.src;
  }
}

const noSubscribe = (): (() => void) => () => undefined;

function subscribeReduced(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Pause animations (WCAG 2.2.2): the GIFs loop for longer than 5 s. Under reduced motion the
 * posters already show, so the button starts as Play. Without JavaScript the button stays
 * hidden and the GIFs simply play.
 */
export function PauseAnimations({ pause, play }: PauseAnimationsProps) {
  const ready = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const [chosen, setChosen] = useState<boolean | null>(null);
  const paused = chosen ?? reduced;
  const button = useRef<HTMLButtonElement>(null);

  const toggle = (): void => {
    const next = !paused;
    apply(button.current?.closest("figure"), next);
    setChosen(next);
  };

  return (
    <p className={styles.figControl}>
      <button
        ref={button}
        type="button"
        hidden={!ready}
        aria-pressed={paused}
        className={`t-label ${styles.figToggle}`}
        onClick={toggle}
      >
        {paused ? play : pause}
      </button>
    </p>
  );
}

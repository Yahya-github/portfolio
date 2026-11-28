import type { CSSProperties } from "react";
import {
  PROJECT_BOUNDS,
  PROJECT_PATHS,
} from "@/components/deep-dive/ProjectMark";
import type { DiveProject } from "@/content/types";
import styles from "./project-glyph.module.css";

/** Width over height of a "x y w h" bounds string. */
function aspectOf(bounds: string): number {
  const [, , w, h] = bounds.split(" ").map(Number);
  return w / h;
}

/**
 * Decorative project pictogram for the Projects page: the same flat shape as the project
 * page, grey at rest and in the project accent on hover or tap (CSS only, no script).
 */
export function ProjectGlyph({ project }: { readonly project: DiveProject }) {
  const bounds = PROJECT_BOUNDS[project];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-glyph={project}
      className={styles.glyph}
      viewBox={bounds}
      style={{ aspectRatio: aspectOf(bounds) } as CSSProperties}
    >
      <path d={PROJECT_PATHS[project]} fillRule="evenodd" />
    </svg>
  );
}

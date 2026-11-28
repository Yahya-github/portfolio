import type { CSSProperties } from "react";
import { Photo } from "@/components/media/Photo";
import { echo } from "@/content/echo";
import type { EchoFigure, EchoImage, EchoSection } from "@/content/types";
import { displayFitStyle } from "@/lib/display-fit";
import { media } from "@/lib/media/manifest";
import { PauseAnimations } from "./PauseAnimations";
import { ProjectMark } from "./ProjectMark";
import styles from "./deep-dive.module.css";

const ROW_SIZES = "(max-width: 820px) 100vw, 28vw";
const WIDE_SIZES = "(max-width: 820px) 100vw, 45vw";

/** An animated GIF as <picture>: reduced motion gets the poster, everyone else the GIF (the <img> fallback). */
function AnimatedImage({ image }: { readonly image: EchoImage }) {
  const gif = media[image.media][0];
  const poster = image.poster ? media[image.poster][0] : null;
  if (!poster) return null;
  return (
    <picture>
      <source
        media="(prefers-reduced-motion: reduce)"
        srcSet={poster.src}
        type="image/webp"
      />
      <img
        className={styles.figImg}
        src={gif.src}
        data-gif={gif.src}
        data-poster={poster.src}
        width={gif.width}
        height={gif.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

/** One <figure>: the images share a single <figcaption>; labels are real text, never baked in. */
function Figure({ figure }: { readonly figure: EchoFigure }) {
  const isRow = figure.layout === "row";
  return (
    <figure className={isRow ? styles.figRow : styles.figWide}>
      <ul className={isRow ? styles.figImages : styles.figSingle}>
        {figure.images.map((img) => (
          <li key={img.media}>
            {img.poster ? (
              <AnimatedImage image={img} />
            ) : (
              <Photo
                sources={media[img.media]}
                alt={img.alt}
                sizes={isRow ? ROW_SIZES : WIDE_SIZES}
                eager={false}
                className={styles.figImg}
              />
            )}
            {img.label ? (
              <span className={`t-label c-dim ${styles.figLabel}`}>
                {img.label}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
      <figcaption className={`t-body c-dim measure ${styles.figCaption}`}>
        {figure.caption}
      </figcaption>
      {figure.pause ? (
        <PauseAnimations pause={figure.pause.pause} play={figure.pause.play} />
      ) : null}
    </figure>
  );
}

const SECTIONS: readonly EchoSection[] = echo.sections;

/** ECHØ deep dive body: the Facturo layout with ruled sections and typed figures. */
export function EchoDeepDive() {
  return (
    <article
      className={`grid dive-surface-echo ${styles.hasMark} ${styles.body}`}
    >
      <ProjectMark project="echo" />
      <h1 tabIndex={-1} className={`t-display ${styles.title}`}>
        <span
          style={displayFitStyle(echo.title) as CSSProperties}
          className={`dive-title-echo ${styles.titleWord}`}
        >
          {echo.title}
        </span>
      </h1>
      <p className={`t-body measure ${styles.lead}`}>{echo.lead}</p>
      <ul className={`t-label c-dim ${styles.meta}`}>
        {echo.meta.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      {SECTIONS.map((s) => (
        <section
          key={s.id}
          aria-labelledby={`dd-${s.id}`}
          className={styles.section}
        >
          <h2 id={`dd-${s.id}`} className={`t-heading ${styles.h2}`}>
            {s.heading}
          </h2>
          <div className={styles.text}>
            {s.paragraphs.map((p, i) => (
              <p key={p} className={`t-body measure${i > 0 ? " c-dim" : ""}`}>
                {p}
              </p>
            ))}
          </div>
          {s.figure ? <Figure figure={s.figure} /> : null}
        </section>
      ))}
      <section aria-labelledby="dd-links" className={styles.section}>
        <h2 id="dd-links" className={`t-heading ${styles.h2}`}>
          {echo.links.heading}
        </h2>
        <ul className={styles.links}>
          {echo.links.items.map((item) => (
            <li key={item.href}>
              <a
                className={`t-heading ulink ${styles.link}`}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </a>
              {item.source ? (
                <span className={`t-label c-dim ${styles.source}`}>
                  {item.source}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

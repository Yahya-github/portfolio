import type { CSSProperties } from "react";
import { echo } from "@/content/echo";
import { displayFitStyle } from "@/lib/display-fit";
import { ProjectMark } from "./ProjectMark";
import styles from "./deep-dive.module.css";

/** ECHØ deep dive body: the Facturo layout with text-only ruled sections. */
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
      {echo.sections.map((s) => (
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

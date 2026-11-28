import type { Metadata } from "next";
import { DeepDiveFooter } from "@/components/deep-dive/DeepDiveFooter";
import { EchoDeepDive } from "@/components/deep-dive/EchoDeepDive";
import { StandaloneClient } from "@/components/deep-dive/StandaloneClient";
import styles from "@/components/deep-dive/deep-dive.module.css";
import { Header } from "@/components/frame/Header";
import { SkipLink } from "@/components/frame/SkipLink";
import { LetterNav } from "@/components/letters/LetterNav";
import { echo } from "@/content/echo";
import { deepDiveMetadata } from "@/lib/metadata";

export const metadata: Metadata = deepDiveMetadata(echo);

/** Standalone vertical page outside the pager shell (D-01). The document scrolls. */
export default function Page() {
  return (
    <>
      <SkipLink />
      <Header current="projects" label={echo.headerLabel} />
      <LetterNav current="projects" currentMarker="true" />
      <main id="content" tabIndex={-1} data-dive="echo" className={styles.main}>
        <EchoDeepDive />
      </main>
      <DeepDiveFooter project="echo" backLabel={echo.backLabel} />
      <StandaloneClient />
    </>
  );
}

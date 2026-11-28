---
phase: quick-261127-ld8
plan: 01
status: complete (Showdown AI row removed on the user's decision; layout fits)
completed: 2026-11-27
commits: [710660b, e309909, 17a8d3e, b6c0fb1, 346c7e8, 16ed610, 6327bcc, 842b78a]
---

# Quick 261127-ld8: McGill CodeJam 16 award and ECHØ project page

All three tasks are done on `content/codejam-award`, nothing pushed. The sixth-row overflow was resolved by the user's decision to remove the Showdown AI row ("Remove showdown AI"), so Projects again has five rows and fits. Visual baselines were refreshed in the CI Playwright image.

## Commits

| Task | Hash | Message |
|------|------|---------|
| 1 | 710660b | feat(quick-261127-ld8): accent and pictogram for the ECHØ page |
| 2 | e309909 | feat(quick-261127-ld8): ECHØ deep dive, Projects row and CodeJam 16 award |
| 3 | 17a8d3e | test(quick-261127-ld8): e2e coverage for the ECHØ page and sixth rows |
| follow-up | b6c0fb1 | feat(quick-261127-ld8): drop the Showdown AI row so ECHØ closes Projects |
| follow-up | 346c7e8 | test(quick-261127-ld8): Projects expects five rows ending with ECHØ |
| follow-up | 16ed610 | chore(quick-261127-ld8): refresh visual baselines for Projects, Achievements and ECHØ |
| follow-up | 6327bcc | feat(quick-261127-ld8): ECHØ pitch figure and three external links |
| follow-up | 842b78a | test(quick-261127-ld8): ECHØ copy guard and links expect the pitch figure and three external links |

## What shipped

- Accent `--color-accent-echo: #c08ef2` (about oklch(73% 0.15 306), 7.87:1), scoped to `[data-dive="echo"]`. The header and rail stay green.
- Pictogram `ECHO_PATH` with an `arcBand()` helper, exactly as D-C. Final coordinates (no adjustment was needed):
  - screen `M60 60H340V276H60Z`
  - E `M100 120H168V144H126V158H160V182H126V196H168V220H100Z`
  - arcs centred (172,170), radii [44,60] [84,100] [124,140], +/-38deg
  - deck `M24 296H376L352 340H48Z`
- Review image: `/tmp/claude-1000/-home-atlas-dev-mine-portfolio/1ddba5a1-43ec-47ca-820a-40c724da497c/scratchpad/echo-mark.png` (SVG next to it as `echo-mark.svg`). It reads cleanly: a blocky E and three arcs on a violet screen with a separate deck.
- Measured Display width of "ECHØ": 1.75em (wdth 75, 700, -0.05em; the same script gave 2.36 for Facturo and 4.53 for Achievements, which match the existing table). Added to `lib/display-fit.ts`.
- `DIVE_ROUTES`, the `dive-title/surface-echo` view-transition names and `DiveProject`/`MarkProject` now include echo.
- `/projects/echo/`: `content/echo.ts`, `EchoDeepDive` (reuses `deep-dive.module.css`, no new CSS, no photos), the route page and a sitemap entry (ten routes). It has nine ruled sections plus Links: Live demo, Code and Devpost (external, `target=_blank`, `rel="noopener noreferrer"`) and Back to Projects.
- Projects row 02.6 ECHØ (same-tab "How it works" link, cursor tag "Read about ECHØ"). Achievements sixth line: 1st, McGill CodeJam 16, People First category, text preview, no link.

## Pitch-figure and links decisions (user)

- The about 45% (unseen people), 96% (100 live trials) and about 22% (Habit on unseen people) claims are removed everywhere. The user chose the pitch figure instead. No other file carried them (no Projects or Achievements text did).
- Final "Honest numbers" text in `content/echo.ts`:
  1. "On our presenter's laptop, after a few minutes of recordings made on it, the model gets over 70% of gestures."
  2. "In our live tests, Habit caught 14 of 15 scratches."
  3. "Telling push from pull is still hard, and gestures from new people are harder to read than ours. Next: more data, better accuracy for new users and more hand signs for Care."
- Links section, in order, each one `DeepDiveLink` (source label in brackets): Live demo https://echo-codejam16.vercel.app (Vercel), Code https://github.com/I-ala-Wilson/codejam16 (GitHub, teammate's repo), Devpost https://devpost.com/software/codejam16 (devpost.com), then Back to Projects. All three returned HTTP 200 per the coordinator. No link was added to the Projects row (layout risk).
- Copy guard now bans "45%", "96", "22%", "48 of 50", "202" (word boundary), "3 m ", "66%", "71%", "77%", "40 hours", stroke, eczema, Chrome, em dashes, and any "http" other than the three approved URLs. The Honest numbers test requires "over 70%". The "70%" ban was dropped because the pitch figure is now on the page.
- Specs: `tests/deep-dive.test.tsx` expects the three external links with https and rel noopener noreferrer; `e2e/routes.spec.ts` has an echo-specific check for exactly those three and the generic deep-dive external-link check applies to echo again. csp and proof-isolation specs do not enumerate links and are unchanged.
- Tests after this change: pnpm test 65 files, 983 passed; typecheck, lint, format:check clean; build ok; Chromium e2e set 267 passed, 0 failed, 2 skipped; phone 29 passed. Visual project re-run in the CI image against the committed baselines: 55 passed, so no baseline changed (the echo shots only show the top of the page, above these sections), no refresh needed.

## Showdown AI removal (user decision)

- `content/projects.ts`: the Showdown AI row is gone. ECHØ is the last row and stays at 02.6. The coordinator's note asked for 02.5, but the flagship Facturo is 02.1 and Robot firmware is 02.5, so rows already run 02.1 to 02.6 with no gap and "keep every other row unchanged" rules 02.5 out. ECHØ takes the old Showdown AI slot (02.6), so the rows match the original five-row layout.
- `content/site.ts`: the Projects description now ends "robot firmware and ECHØ." (shorter than before, so the 50-160 length check holds).
- Tests: `tests/content.test.ts` (five rows, ECHØ last, 02.2 to 02.6), `tests/pages-projects.test.tsx` (five rows, no Showdown link check, dive-null indices [0, 2], still 7 links), `e2e/projects.spec.ts` (names list without Showdown AI, "all five rows end above the footer"). The copy-guard tests are kept. Achievements keeps six lines.
- `content/about.ts` (Pokemon Showdown hobby text) and `docs/` were not touched.

## Tests run (final)

| Command | Result |
|---------|--------|
| `pnpm typecheck`, `pnpm lint`, `pnpm format:check` | clean |
| `pnpm test` | 65 files, 977 passed, 0 failed |
| `pnpm build` | ok, `/projects/echo` prerendered |
| Chromium e2e: projects, achievements, layout, routes, a11y, csp, seo, proof-isolation, dive-transition, deep-dive, font-shift, pager-wheel, pager-keys, pager-history | 266 passed, 0 failed, 2 skipped |
| `e2e/phone.spec.ts` (phone project) | 29 passed, 0 failed |
| Visual project in `mcr.microsoft.com/playwright:v1.65.0-noble` with `--update-snapshots` | 55 passed |

Layout fit after the removal (px, `#page-projects` scroll / client; footer top; row tops and heights):

| Viewport | Scroll / client | Footer top | Rows (top, height) |
|----------|-----------------|-----------|--------------------|
| 1280x720 | 720 / 720 | 664 | (72,98) (170,122) (292,122) (413,98) (511,122); ECHØ ends 633 |
| 1366x768 | 768 / 768 | 712 | same as 1280x720 |
| 1440x900 | 900 / 900 | 844 | (72,130) (202,154) (356,154) (509,130) (639,154); ECHØ ends 793 |

`layout.spec` "/projects/ fits" passes at 1280x720, 1366x768 and 1440x900. The `projects.spec` "all five rows end above the footer" and "Facturo has the most space" checks pass at all three desktop sizes. Achievements with six lines passes all fit checks.

Copy-guard tests pass (see the pitch-figure section above). The plan's banned token "202" is a word-boundary match, because a plain substring would hit the real date "2026" in "20 to 22 Nov 2026".

## Visual baselines

Refreshed in `mcr.microsoft.com/playwright:v1.65.0-noble` (pulled locally; run with host networking against `serve out`, `VISUAL=1 --project=visual --update-snapshots`). Only the expected files changed, and every other baseline stayed byte-identical, which also confirms the container matches CI. Committed in 16ed610:
- modified: achievements-1366x768, achievements-1440x900, projects-1366x768, projects-1440x900, state-achievements-focus, state-mame-focus, state-projects-play-focus, state-projects-robot-focus, state-walkthrough-held
- new: echo-1440x900, echo-1366x768, echo-390x844, echo-320x568

## Deviations

- [Rule 1] Copy guard "202" made a word-boundary match so the real "2026" date does not trip it.
- [Rule 1] `e2e/achievements.spec.ts` phone test counted one text preview; it now expects the two (75/75 and CodeJam 16), each hidden.
- [Rule 1] `e2e/routes.spec.ts` required at least one external link on every deep dive; ECHØ has none by design, so it now expects zero there and still checks `rel`/https on any that exist.
- [User decision] Showdown AI removed (see above); ECHØ kept at 02.6 rather than 02.5.
- [Rule 3] The worktree had no `node_modules`; ran `pnpm install --frozen-lockfile`.
- [Rule 2] `tests/vercel-config.test.ts` gained a `/projects/echo/` CSP sample (not listed in the plan; the plan's step 9 allowed it).

## Sources table (every number and claim)

| Copy item | Source | Confirm? |
|-----------|--------|----------|
| 1st place, People First, McGill CodeJam 16, team 4 Braincells | user's LinkedIn post | no |
| 20 kHz tone, mic echo, Doppler shift, no camera, no extra hardware | LinkedIn post; pitch/DEVPOST.md l.10 | no |
| No audio kept, sensing on the laptop, only gesture events leave it | coordinator repo summary (privacy); LinkedIn post ("no audio recorded") | no |
| 20 to 22 Nov 2026 | git history of the team repo, 2026-11-20 to 2026-11-22 | no |
| TypeScript engine in the browser makes the tone, reads the mic, turns echo into gesture events | pitch/DEVPOST.md l.21 | no |
| Five gestures: push, pull, wave, open/close, undo; Habit listens separately for repeated hand motion like scratching | pitch/DEVPOST.md l.10 | no |
| Care (help call), Lock (kid's browser), Habit (scratching) | pitch/DEVPOST.md l.13-15; LinkedIn post | no |
| Small CNN, about 32k parameters, 128 KB, 1 s window of 48 x 87 Doppler bins, PyTorch, 30 epochs, ONNX Runtime Web on the laptop CPU, no server | pitch/DEVPOST.md l.23 | no |
| Calibration retrain about 3 minutes on one GPU | pitch/DEVPOST.md l.23; ml/README.md l.9 (3 min 3 s measured) | no |
| 5 people, 147 gesture takes | ml/experiments/RESULTS.md header; pitch/DEVPOST.md l.21 | no |
| Push vs pull hard to tell apart; new people harder to read than the team (qualitative, no number) | pitch/DEVPOST.md l.26 and l.35 | no |
| **Over 70% of gestures on the presenter's laptop after a few minutes of recordings made on it** | pitch/VIDEO.md row 8 (l.16), pitch/how-we-built.md l.7 (pitch docs, no raw log) | **confirm** |
| **Habit: 14 of 15 scratches in a live test** | pitch/SLIDES.md l.42, PITCH-3MIN.md l.39 (pitch docs, no raw log) | **confirm** |
| Four humans, five AI agents (three Claude Code, one QA, one Codex), one pinned GitHub issue as a message board, humans chose/recorded/tested/decided, agents wrote the code, QA agent found a security bug in the lock | pitch/DEVPOST.md l.23 | no |
| Push vs pull hard, new people harder to read; next: more data, better for new users, more Care hand signs | pitch/DEVPOST.md l.26 and l.35 | no |
| Yahya's part: sonar engine and gesture model; the lessons (ultrasound differs per laptop, 200% volume, lid closed GPU capped at 10 W, 9x slower) | user's LinkedIn post | no |
| Teammates Ian Wilson, Eunjun Ko, Michael Lulic | user's LinkedIn post | no |

The two **confirm** sentences (over 70%, and 14 of 15 scratches) ship as written. If you decline one, delete that sentence from the `numbers` section in `content/echo.ts`; the "over 70%" test then needs updating too.

## Still NOT on the site

- 3 m range (no repo support)
- "48 of 50" (the repo says 96% in 100 trials; that 96% figure is also off the page now)
- "About 45%" on people the model never saw, "96% in 100 live trials" and "about 22%" for Habit on unseen people (removed on the user's decision; the pitch figure replaces them)
- Stroke and eczema statistics (no repo support)
- "202 sessions" (the repo says 147 takes)
- Conflicting pitch figures: "66% to 71%" / "66% to 77%" after five minutes of recordings (pitch/how-we-built.md l.7). They disagree with the "over 70%" the user picked, so they stay off.
- "Built in 40 hours" (pitch/VIDEO.md only)
- Lock details from Ian's page (Chrome extension made to look like the browser error page, private gesture-sequence unlock), Habit's double-tap snooze, Care aimed at stroke patients, and "cheaper, works in the dark". None are in the repo facts you gave. You can approve them later.

## Links

Added on the user's decision: Live demo, Code (teammate Ian's repo) and Devpost, on the ECHØ page only. Still not added: the lnkd.in demo link in the LinkedIn post (target unverified). An external link on the Projects row is `link: { label, href }` plus `linkCursorTag`; none was added because of the layout risk.

## Needs user confirmation (still open)

1. The two pitch-sourced sentences: "over 70%" on the presenter's laptop, and Habit 14 of 15 scratches (pitch docs only, no raw log). Also whether "his own recordings" refers to the right presenter.
2. Violet `#c08ef2` accent and the laptop-and-sonar mark (see echo-mark.png).
3. Placement choices D-D: ECHØ as the last Projects row (02.6) and the award as the sixth (last) Achievements line.
4. Teammates named on the page (D-F).
5. Outside the repo: add the CodeJam 16 award and ECHØ to the `portfolio-voice-and-facts` skill's Verified facts, and drop Showdown AI from its Projects list.

## Known stubs

None. No placeholder text; the page is complete text-only content.

## Threat flags

None. No new network endpoints, scripts or external links.

## Follow-up: media

Request: put the team photo on the award and link it to the Devpost; the ECHØ page was dense and had no media.

| Hash | What |
|------|------|
| e42a82d | Media sources and webp outputs (team photo, three spectrograms), `build-media.mjs` jobs, manifest, `docs/material/echo/render.py` |
| d5fbf69 | CodeJam 16 award: team photo preview and Devpost link, tests, last-line preview fix, Tab budget |
| c3c3083 | ECHØ page: typed figures, eight sections, "In one live test", tests |
| e1d637c | Refreshed `echo-1440x900` baseline; visual `settle()` skips lazy images below the fold |
| ed5b14b | Care, Lock and Habit pictures from the team's pitch site, as webp |
| f4459e7 | ECHØ page cut to four sections (how, apps, part, team), three with media |
| 0b67559 | Refreshed `echo-1366x768`, `echo-1440x900` and `echo-390x844` baselines |
| 92aa1e2 | Care, Lock and Habit GIF loops plus lossless posters (replace the static pitch-site pictures) |
| 0fb4680 | Animated apps figure with pause button, reduced-motion posters, 96% live-trial copy, tests |

- Team photo: from the user's Downloads (`Team Codejam.jpg`, 1710x1284), copied to `docs/material/photos/codejam-16-team.jpg` (no EXIF, ICC only; the Downloads file is untouched). Greyscale twin made like the others (single-channel JPEG, quality 90). The photo is already 4:3, the same as the preview crop (`aspect-ratio: 4 / 3`, `object-fit: cover`), so nothing is cropped and all six people are in frame (checked on the 320 grey webp). Outputs: grey 320 (6.7 kB), colour 480 (15 kB) and 960 (42 kB).
- Award line: href `https://devpost.com/software/codejam16` (new tab, `rel="noopener noreferrer"`), cursor tag "See the Devpost", photo preview with the requested alt and caption. Achievements now has five external links and one text preview (75/75).
- Spectrograms: `docs/material/echo/echo-{push,wave,undo}.png` rendered by `render.py` from `data/recordings/Yahya-github` takes t1 (push), t9 (wave) and t5 (undo), second rep of each. The pull take (t3) was left out because it came out as mostly noise. Webp at 480 and 960 (6 to 18 kB each).
- ECHØ page: types `EchoImage`, `EchoFigure` and `EchoSection.figure`; each figure is a `<figure>` with a `<figcaption>`, real alt, width/height and lazy loading. How it works holds the three spectrograms in one figure (one shared caption, visible Push/Wave/Undo labels as HTML text; three across under the text on desktop, stacked on a phone). Team holds the colour photo beside the text. No new JS (measure:js passes, `/projects/echo/` 137.5 kB gzip, 6 files).
- Density (first pass, superseded by "Second pass: four sections" below): "No camera" merged into "How it works" as a third and fourth paragraph with the same two sentences (8 sections plus Links). "In our live tests" is now "In one live test". No other sentence or number changed.

### Second pass: four sections

The user found the page still had too many sections ("I would rather few sections with media and relevant and interesting info"). `content/echo.ts` now has four sections plus Links, using the coordinator's exact copy:

1. `how` "How it works": spectrogram figure unchanged; the camera/privacy and model sentences are merged in.
2. `apps` "Three apps, one sonar": new row figure (Care, Lock, Habit labels, caption "Care, Lock and Habit, from our pitch site."), Habit line ends "In one live test it caught 14 of 15 scratches."
3. `part` "My part": no figure; carries the 147 takes, the 3 minute retrain, "over 70%" and the lessons.
4. `team` "Team": team photo figure unchanged; the AI agents paragraph is merged in.

Dropped on purpose: "Trained in PyTorch for 30 epochs", the "Next: more data..." sentence and the separate Honest numbers, Model, Agents, No camera and Learned sections. The page has 3 figures and 7 images (3 + 3 + 1).

- Sources (static pictures, superseded by the GIFs in the third pass): `home-care3d-help.png`, `home-lock3d-unlocked.png` and `home-habit3d-scratch.png` (840x500, 1-bit dithered scene renders) were made by a teammate for the team's pitch site. They were copied read-only from codejam-16 `pitch/screenshots/` into `docs/material/echo/` (provenance row in `docs/material/links.md`). `build-media.mjs` crops all three with one 711x400 box (left 60, top 100) to remove the clipped text at the top left; I checked each result and nothing of the subject is cut except a few pixels of the lock's grey block on the left and the laptop edge on the habit picture.
- Format: lossless webp at the native 711 px width only, 1.6 to 3.3 kB each. A 480 px lossless resample was 23 to 41 kB and blurrier (resampling a 1-bit dither), and lossy webp would smear the dither, so no second width. Nothing was raised past `MAX_FILE_KB`.
- Alts were checked against the crops and changed from the suggested text: Care says "a person lying in a bed" (no hospital is visible), Lock says "a screen ... over a video page with a play button" (a laptop is not clearly visible at full size), Habit says "two crossed arms with a hand reaching down, and a laptop at the right edge" (scratching is not clearly visible).
- Types: `EchoMediaKey` gained `echo/echo-care`, `echo/echo-lock` and `echo/echo-habit`; `EchoSection.figure` was already allowed on any section. The component and CSS needed no change: the row figure renders the same for the apps as for the spectrograms.
- Tests: `tests/deep-dive.test.tsx`, `tests/content.test.ts` (copy guard: "over 70%" is now checked in `part`; a four-section test) and `e2e/echo.spec.ts` (3 figures, 7 images, labels and captions, both rows side by side on desktop and stacked on a phone).
- Results: typecheck, lint and format:check clean; `pnpm test` 65 files, 988 passed; build ok; `measure:js` exit 0 (`/projects/echo/` 137.5 kB gzip, unchanged); chromium, chromium-nojs, chromium-phone and chromium-touch projects 585 passed, 0 failed, 5 skipped; visual project in the CI image 55 passed after refreshing three ECHØ baselines, and 55 passed again without `--update-snapshots`.

### Third pass: GIFs, pause button, copy

The user asked for "gifs for the three features (dithered is fine)", dropped the volume/GPU lines ("mentionning the gpu and the 200 volume is weird") and asked for the 96% accuracy.

- GIFs: `docs/material/echo/{care,lock,habit}.gif` (480x240, 1-bit dithered, seamless loops at 20 fps: 11.5 s, 10 s and 5 s; 38, 84 and 72 kB). They were recorded from the live scenes of the team's pitch site (codejam-16 `app/`, a teammate's artwork) with Playwright under a fake clock, one exact loop each; `docs/material/echo/capture-gifs.mjs` is the capture script, kept as provenance only (it has absolute paths). `build-media.mjs` copies the GIFs as-is to `public/media/echo/` (still animated, under `MAX_FILE_KB`, manifest 480x240). The old static crops (711x400 webp, their PNG sources and manifest keys) are removed.
- Posters: lossless webp 480x240 (1.2 to 1.8 kB) from one frame of each GIF via `sharp(..., { page })`: Care frame 130 (phone shows HELP), Lock frame 20 (UNLOCKED over the video page), Habit frame 0 (the "Hands down for a moment." note). I looked at all three.
- Markup: each animation is a `<picture>` with `<source media="(prefers-reduced-motion: reduce)">` pointing at the poster, and the GIF as the `<img>` fallback (explicit 480x240, lazy). The figure caption is "Care, Lock and Habit, animated from our pitch site." and the labels Care, Lock, Habit stay as HTML text.
- Pause (WCAG 2.2.2, loops longer than 5 s): `components/deep-dive/PauseAnimations.tsx`, a small client island (added to the client allowlist in `tests/source-guard.test.ts`). A text button under the caption with `aria-pressed` swaps each `<img>` between GIF and poster ("Pause animations" / "Play animations"). Under reduced motion it starts as Play (posters already shown) and can start the GIFs. Without JavaScript the button is `hidden` and the GIFs just play. Its row is always in the layout (min height 24 px), so showing it shifts nothing. JS cost: `/projects/echo/` 137.5 to 138.1 kB gzip; `measure:js` exits 0.
- Visual project: `visual.spec.ts` already sets `reducedMotion: "reduce"`, so any ECHØ shot sees the posters. The ECHØ baselines only show the top of the page, so none changed and all 55 pass against the committed ones (no refresh needed).
- Alt texts, checked against the frames (these differ from the suggested ones):
  - Care: "a person lies in a bed, and a phone at the right shows PAIN, then HELP, with the word CAREGIVER below it". The person does not visibly wave: the bed region differs by under 0.1% of pixels between frames, so I did not say "waves".
  - Lock: "a hand waves in front of a laptop showing a white page, then the page changes to a video page labelled UNLOCKED". I could not see a push, and the white page's text is unreadable, so it is not called "blocked".
  - Habit: "an arm and hand move beside a laptop, and a note appears reading Hands down for a moment". The arm clearly moves (about 6% of pixels change), but scratching is not clearly visible in the dither, so the alt does not say it.
- Copy (`part`): paragraph 2 is now "Every laptop handles ultrasound differently, so ECHØ calibrates to each one: a new laptop means a retrain of about 3 minutes on one GPU. Calibrated to our demo MacBook Pro, with one presenter, it got 48 of 50 live trials right, 96%. Gestures from new people are harder to read than ours, and telling push from pull is still hard." Paragraph 3 is the rollback lesson ("The best lesson was about testing. A retrained model looked fine on every recorded take, but live it kept reading a wave as an undo, so we rolled it back. Only trying it live caught that."). The volume-at-200% and 10 W GPU lines and "over 70%" are removed on the user's instruction.
- Copy guard: "70%", "100 live trials" and the volume/GPU-cap lessons are now banned everywhere; "48 of 50" and "96" are banned on the Projects row and the Achievements line, and allowed on the ECHØ page exactly once each.
- Source notes: 48 of 50 = 96% comes from the pitch site's `Results.tsx` (Ian's commit 539a2e4, "Honesty script"). `DEVPOST.md`, `SLIDES.md` and `how-we-built.md` still say "96% in 100 live trials", and the pitch site's older results screen said 66 to 77%. I used 48 of 50 because it is the latest and consistent with 96%. The rollback story is from `ml/experiments/RESULTS.md`, "Retrain result: shipped, then ROLLED BACK after a live regression" (Ian saw WAVE read as UNDO live; not reproducible on any recorded take). The 3 minute retrain figure was already on the page.
- Results: typecheck, lint and format:check clean; `pnpm test` 65 files, 998 passed; build ok; chromium, chromium-nojs, chromium-phone and chromium-touch 587 passed, 1 failed, 6 skipped. The one failure is `pager-overflow.spec.ts` "short desktop screen" (a wheel-timing test that landed on `/about/` instead of `/experience/`); it passed 3 of 3 re-runs on its own, and it and two other wheel/transition specs failed intermittently in earlier full runs under parallel load, with no ECHØ involvement. Visual project in the CI image: 55 passed, no baseline refresh.

### Deviations (follow-up)

- [Rule 1] With the sixth Achievements line now a photo, its absolute hover preview (opacity 0 at rest) stretched the page below the list, so `/achievements/` scrolled at 1280x720 and 1366x768 (layout and pager-overflow specs failed). Fixed in `achievements-page.module.css`: on hover desktops the last line's preview is anchored to the bottom and grows upward (`.item:last-child .preview`). The existing JS nudge still keeps it inside the viewport.
- [Rule 1] `pager-a11y` "letters are never inert during the glide" Tabbed at most 12 times; Achievements has one more tab stop now (6), so the letters come at the 13th Tab. Limit raised to 16.
- [Rule 3] The visual `settle()` waited forever for lazy images below the fold on the phone echo pages (the spectrograms are far down). It now skips lazy images whose top is past the first screen.
- The shared spectrogram caption is used verbatim. The alt texts describe only what is visible in the images (push: brightest patch above the line, weaker patches below at the left and right edges; wave: bright patches on both sides in repeated bursts near the middle; undo: two short bursts above and below the line near the middle).

### Follow-up results

| Command | Result |
|---------|--------|
| `pnpm typecheck`, `pnpm lint`, `pnpm format:check` | clean |
| `pnpm test` | 65 files, 988 passed, 0 failed |
| `pnpm build`, `pnpm measure:js` | ok; no JS added (script exits 0) |
| Chromium, chromium-nojs, chromium-phone and chromium-touch projects (all specs) | 584 passed, 0 failed, 5 skipped |
| Visual project in `mcr.microsoft.com/playwright:v1.65.0-noble` | 55 passed; only `echo-1440x900` changed, all other baselines byte-identical; re-run without `--update-snapshots`: 55 passed |
| `/projects/echo/` at 1280x720, 1366x768, 1440x900, 390x844, 320x568 | no horizontal overflow, all four images load, page height does not change after the lazy images load (new `e2e/echo.spec.ts`); axe passes on `/projects/echo/` at 1440 and 390 (`e2e/a11y.spec.ts`) |

### Open confirmations (not resolved here)

1. The team photo includes two CodeJam organizers, not just the team. One has a partly visible name on a sweatshirt (not readable at web size, but you should know). The other wears a CodeJam 16 t-shirt. A lanyard badge also shows ("Exec").
2. The slide in the photo says "Human First" while the site says "People First".
3. The three app animations are a teammate's pitch-site artwork, recorded from the team's app and used with the team's work; you may want to confirm with the team that they can go on your page.
4. The 48 of 50 (96%) figure conflicts between the team's own docs: the pitch site's `Results.tsx` (latest) says 48 of 50, while `DEVPOST.md`, `SLIDES.md` and `how-we-built.md` still say 96% in 100 live trials. You may want to confirm which is right.
5. The Habit "14 of 15" comes from the pitch docs and the code comment in `app/src/habit/HabitWatch.tsx`, which records a single test. That same comment also records 5 false nudges in 2 minutes of typing in that test; this is not shown on the page.

## Self-Check: PASSED

Created files exist (content/echo.ts, components/deep-dive/EchoDeepDive.tsx, app/projects/echo/page.tsx, the scratchpad echo-mark.png) and commits 710660b, e309909, 17a8d3e are on content/codejam-award.

## Fourth pass: corrections from Yahya

User corrections, quoted: "a new laptop means a retrain of about 3 minutes on one GPU. training took 5 hours - innacurate" and "Calibrated to our demo MacBook Pro, with one presenter - the test was on my laptop".

- `part` paragraph 2 now reads: "Every laptop handles ultrasound differently, so the sonar has to be calibrated to each one. Training the model took about 5 hours. On my laptop, calibrated to it, it got 48 of 50 live trials right, 96%." The 3 minute retrain claim and the demo MacBook Pro attribution are removed. (The codejam repo's ml/README.md and DEVPOST.md still say a calibration retrain of about 3 minutes; Yahya's statement overrides them.)
- New guard in tests/content.test.ts: the page must contain the 5 hours and "On my laptop" sentences and must not contain "3 minutes", "retrain of" or "MacBook".
- The 3 minute retrain row in the Sources table above is superseded and must not be reused.

## Fifth pass: project logos

The user asked: "Also add a logo next to each project with their respective logo and the color appears when you hover over the project".

| Hash | What |
|------|------|
| e17d9f7 | Atlantis and ECHØ marks in the media pipeline (sources, `build-media.mjs`, manifest, provenance rows) |
| c54e0c2 | Logo next to every project on the Projects page, tests |
| 860532d | Refreshed Projects baselines |

- Wiring: `MarkName` gains `atlantis` and `echo`; `projects.flagship.mark` is `"facturo"`; the rows are mame, atlantis, crc, crc, echo. `ProjectsPage` renders `OrgMark` for the flagship (next to the big name, in a flex row; `data-tap-colour` is now on the whole lead block) and every row carries `data-tap-colour`. The existing mechanism does the rest: mono layer at rest, colour layer on fine-pointer hover (CSS) or touch tap (the `toggles` feature sets `data-colour`). Marks stay decorative (`aria-hidden`, empty alt). No copy changed.
- Flagship mark: sized to half the display size (`calc(var(--text-display) * 0.5)`) so it sits at the name's scale rather than the 28 px row size. The walkthrough, the `dive-surface-facturo` surface and the display-fit title are unchanged (the title still has its own fitted font size; only its margin moved to the new wrapper). On phones the mark sits beside the name without overflow (scrollWidth equals clientWidth at 390 and 320).
- Sources: Atlantis = the game's own icon, `assets/icon.png` (128x128) in the user's Atlantis repo (`/home/atlas/dev/forks/atlantis`), resized to 96 px as `atlantis-mark.png`. The icon is an opaque square, so the usual "flat #8e8e8e, same alpha" mono recipe would give a blank grey square; `atlantis-mark-mono.png` instead remaps its greyscale into the dim range (background #8e8e8e, the "A" darker, same alpha). ECHØ = the project's own violet laptop pictogram: `ECHO_PATH` from `components/deep-dive/ProjectMark.tsx` exported as `echo-mark.svg` (fill #c08ef2, tight viewBox `24 60 352 280`, no CSS variables or references) and `echo-mark-mono.svg` (#8e8e8e, the tone of the other SVG monos). CRC (both CRC rows), Facturo and MAME reuse the existing marks.
- Layout: the longest head, "Robot firmware" with "3D model", "Team site" and the mark, needs 391 px with the default gaps; the rows column is 376 px at 1280x720 (405 px at 1366), so it wrapped at 1280 (the links dropped under the name). In a `min-width: 821px and max-width: 1349px` band the head gap is now 4 px, the link gap 12 px and the row mark 24 px tall, which makes it 372 px and keeps one line. At 1366 and up the default gaps fit. Checked heads at 1280x720, 1366x768 and 1440x900 (all one line, inside the column) and the phone widths (the links group wraps under the name as before).
- Tests: `tests/pages-projects.test.tsx` (the "no other row has a mark" assertion is replaced by flagship plus five rows with mono and colour layers, `aria-hidden`, empty alts), and new `e2e/projects-marks.spec.ts` (six marks with the expected names, mono at rest, hover turns the colour layer opaque while the mono layer stays, one-line heads at 1280, 1366 and 1440, touch tap toggles `data-colour`).
- Results: typecheck, lint, format:check clean; `pnpm test` 65 files, 1000 passed; build ok; `measure:js` exits 0 (`/projects/` 146.7 kB gzip, unchanged); chromium, chromium-nojs, chromium-phone and chromium-touch 593 passed, 1 failed, 6 skipped. The failure is `letters-glide.spec.ts` "the glide shares the track's start and ends under a second", which fails the same way (letter and track frame offset of 3) on commit 607f936 without any of this pass's changes, so it is not caused by the logos. Visual project in the CI image: Projects 1366x768, 1440x900 and 320x568 plus four Projects state baselines refreshed (7 files), then 55 passed without `--update-snapshots`.

### Open confirmations (fifth pass)

6. The CRC mark is used for both CRC rows (CRC problems and Robot firmware), so they look identical; the Atlantis "A" is the game's own app icon. You can swap either for something else.

## Sixth pass: pictograms instead of org marks

The user said the org-style marks were not what they meant: "no the logo i meant like the yellow invoice" (the Facturo ticket pictogram from the project page).

| Hash | What |
|------|------|
| 0a525af | Pictograms on the Projects page, tests |
| 0befdc3 | Removed the unused Atlantis and ECHØ org marks |
| f7ef0ed | Refreshed Projects baselines |

- Pictograms: `components/pages/ProjectGlyph.tsx` (with `project-glyph.module.css`) renders the project-page outlines as inline, `aria-hidden` SVG. `ProjectMark.tsx` now exports `PROJECT_PATHS` and a tight `PROJECT_BOUNDS` viewBox per shape, so a glyph fills its height instead of the 400 grid's clear margins. The fill is grey (`--color-dim`, #8e8e8e, the tone of the org monos) at rest and the project accent on `[data-tap-colour]:hover` (fine pointer) or `[data-tap-colour][data-colour]` (touch tap, set by the existing toggles script), with the same `--dur-fade` and `--ease-ui` fade as `OrgMark`. No new JS and no new image files; `/projects/` stays at 146.7 kB gzip.
- Where: Facturo ticket beside the big name (yellow `--color-accent-facturo` on hovering the whole lead block), Atlantis porthole (blue), Robot firmware cog (red), ECHØ laptop (violet). Content: `projects.flagship.glyph` and a new `glyph` field on each row; `mark` is now `mame`, `crc` on the two rows without a pictogram and null elsewhere.
- MAME Tool Rental and CRC problems keep their org marks exactly as before (mono, true colours on hover), because no pictogram exists for them.
- Layout: the pictograms are slightly wider than the CRC mark (the cog is square), so "Robot firmware" needed 377 px against 376 px at 1280. In the 821 to 1349 px band the row mark is now 22 px (was 24), the link gap 8 px (was 12) and the head gap stays 4 px; the head needs 371 px. At 1366 and up the default gaps fit (397 of 405 px). Heads checked at 1280x720, 1366x768 and 1440x900; phone widths unchanged.
- Removed (unused after this pass): `docs/material/logos/atlantis-mark*.png` and `echo-mark*.svg`, their `build-media.mjs` entries, manifest keys, `public/media/marks` outputs and `links.md` rows, plus the `atlantis` and `echo` members of `MarkName` and the flagship's `mark`. The `facturo` org mark is kept (the Experience page still uses it), as are `crc` and `mame`.
- Tests: `tests/pages-projects.test.tsx` (glyphs on flagship, Atlantis, Robot and ECHØ with `aria-hidden`; org marks on MAME and CRC problems; one logo per container), `e2e/projects-marks.spec.ts` (computed fill is rgb(142, 142, 142) at rest and the matching accent on hover for each pictogram; MAME and CRC problems reveal their colour layer; touch tap fills and releases; heads on one line at 1280, 1366 and 1440), and `e2e/layout.spec.ts` (the "no svg ornament" check now allows `svg[data-glyph]`, only inside `#page-projects`).
- Results: typecheck, lint and format:check clean; `pnpm test` 65 files, 1000 passed; build ok; `measure:js` exits 0; chromium, chromium-nojs, chromium-phone and chromium-touch 593 passed, 1 failed, 6 skipped. The failure is the `pager-overflow.spec.ts` "short desktop screen" wheel-timing spec, which passes when re-run alone. `letters-glide.spec.ts:244` is a known pre-existing failure on a clean main build; it failed in the previous pass and passed in this one. Visual project in the CI image: the old baselines were within the 0.2% tolerance, so they were force-refreshed (`--update-snapshots=all`) for the 8 Projects ones (four `projects-*`, plus the mame, play, robot and walkthrough states), then 55 passed without update.

### Open confirmation (sixth pass)

7. MAME Tool Rental and CRC problems have no pictogram in the project-page style, so they keep their org marks and look different from the other four. You may want pictograms drawn for those two in the same flat style.

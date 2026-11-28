import type { EchoDeepDiveContent } from "./types";

export const echo = {
  route: "/projects/echo/",
  title: "ECHØ",
  headerLabel: "02.6 ECHØ",
  metaTitle: "ECHØ, Yahya Hallani",
  metaDescription:
    "ECHØ turns a laptop into a sonar that follows your hand. 1st place in the People First category at McGill CodeJam 16.",
  lead: "ECHØ turns a laptop into a sonar. It hears your hand move, with no camera and no extra hardware.",
  meta: [
    "Sonar engine and gesture model",
    "20 to 22 Nov 2026",
    "Team 4 Braincells",
  ],
  sections: [
    {
      id: "how",
      heading: "How it works",
      paragraphs: [
        "The speaker plays a 20 kHz tone you can't hear. The mic picks up the echo off your hand, and the Doppler shift tells which way it is moving. No camera, no extra hardware and no audio kept: only gesture events leave the laptop.",
        "A TypeScript engine in the browser turns the echo into five gestures: push, pull, wave, open and close, and undo. A small CNN of about 32k parameters, 128 KB in total, reads a 1 s window of 48 x 87 Doppler bins and runs in ONNX Runtime Web on the laptop's CPU, with no server.",
      ],
      figure: {
        layout: "row",
        caption:
          "Push, wave and undo, from my own recordings. Each picture is the echo around the 20 kHz tone. Above the line the hand is moving toward the laptop, below it the hand is moving away.",
        images: [
          {
            media: "echo/echo-push",
            label: "Push",
            alt: "Spectrogram of a push: the brightest patch sits above the centre line, with weaker patches below it at the left and right edges.",
          },
          {
            media: "echo/echo-wave",
            label: "Wave",
            alt: "Spectrogram of a wave: bright patches on both sides of the centre line, in repeated bursts near the middle.",
          },
          {
            media: "echo/echo-undo",
            label: "Undo",
            alt: "Spectrogram of an undo: two short bursts of bright patches, above and below the centre line, near the middle.",
          },
        ],
      },
    },
    {
      id: "apps",
      heading: "Three apps, one sonar",
      paragraphs: [
        "Care: a hands-free help call for patients.",
        "Lock: a gesture lock for a kid's browser.",
        "Habit: listens on its own for repeated hand motion and catches you scratching. In one live test it caught 14 of 15 scratches.",
      ],
      figure: {
        layout: "row",
        caption: "Care, Lock and Habit, from our pitch site.",
        images: [
          {
            media: "echo/echo-care",
            label: "Care",
            alt: "Black and white dithered picture of a person lying in a bed, with a HELP note and the word CAREGIVER beside it",
          },
          {
            media: "echo/echo-lock",
            label: "Lock",
            alt: "Black and white dithered picture of a screen with an UNLOCKED label over a video page with a play button",
          },
          {
            media: "echo/echo-habit",
            label: "Habit",
            alt: "Black and white dithered picture of two crossed arms with a hand reaching down, and a laptop at the right edge",
          },
        ],
      },
    },
    {
      id: "part",
      heading: "My part",
      paragraphs: [
        "I built the sonar engine and the gesture model. Five people recorded 147 gesture takes to train it, and mostly it meant hours of pushing and pulling my hand in front of a laptop while the model was very sure it was a wave.",
        "Calibrating it to a new laptop is a retrain of about 3 minutes on one GPU. On our presenter's laptop, after a few minutes of recordings made on it, the model gets over 70% of gestures. Telling push from pull is still hard, and gestures from new people are harder to read than ours.",
        "Every laptop handles ultrasound differently. Setting the volume to 200% worked better than most of the fixes I spent hours on. If you close the lid, the GPU can come back capped at 10 W and train 9x slower. Nobody tells you that.",
      ],
    },
    {
      id: "team",
      heading: "Team",
      paragraphs: [
        "1st place in the People First category at McGill CodeJam 16, as 4 Braincells: Ian Wilson, Eunjun Ko, Michael Lulic and me.",
        "Four of us worked with five AI agents: three Claude Code, one QA and one Codex. They coordinated through one pinned GitHub issue used as a message board. We chose the idea, recorded the data, tested and decided. The agents wrote the code, and the QA agent found a security bug in the lock.",
      ],
      figure: {
        layout: "wide",
        caption: "4 Braincells at McGill CodeJam 16, with two organizers.",
        images: [
          {
            media: "achievements/codejam-16-team",
            label: null,
            alt: "The team with two CodeJam organizers in front of the ECHØ slide at McGill CodeJam 16",
          },
        ],
      },
    },
  ],
  links: {
    heading: "Links",
    items: [
      {
        label: "Live demo",
        href: "https://echo-codejam16.vercel.app",
        source: "Vercel",
        external: true,
      },
      {
        label: "Code",
        href: "https://github.com/I-ala-Wilson/codejam16",
        source: "GitHub, teammate's repo",
        external: true,
      },
      {
        label: "Devpost",
        href: "https://devpost.com/software/codejam16",
        source: "devpost.com",
        external: true,
      },
      {
        label: "Back to Projects",
        href: "/projects/",
        source: null,
        external: false,
      },
    ],
  },
  backLabel: "Back to Projects",
} as const satisfies EchoDeepDiveContent;

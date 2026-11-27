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
        "The speaker plays a 20 kHz tone you can't hear. The mic picks up the echo off your hand, and the Doppler shift tells which way the hand is moving.",
        "A TypeScript engine in the browser makes the tone, reads the mic and turns the echo into gesture events. It knows five gestures: push, pull, wave, open and close, and undo.",
      ],
    },
    {
      id: "camera",
      heading: "No camera",
      paragraphs: [
        "No camera, no extra hardware and no audio kept.",
        "The sensing happens on the laptop, and only gesture events leave it.",
      ],
    },
    {
      id: "apps",
      heading: "Three apps on top",
      paragraphs: [
        "Care: a hands-free help call for patients.",
        "Lock: a gesture lock for a kid's browser.",
        "Habit: listens on its own for repeated hand motion and catches you scratching.",
      ],
    },
    {
      id: "model",
      heading: "The model",
      paragraphs: [
        "A small CNN with about 32k parameters, 128 KB in total. It reads a 1 s window of 48 x 87 Doppler bins.",
        "Trained in PyTorch for 30 epochs, it runs in ONNX Runtime Web on the laptop's CPU, with no server. Calibrating it to a new laptop is a retrain of about 3 minutes on one GPU.",
        "Five people recorded 147 gesture takes to train it.",
      ],
    },
    {
      id: "part",
      heading: "My part",
      paragraphs: [
        "I built the sonar engine and the gesture model.",
        "Mostly that meant hours of pushing and pulling my hand in front of a laptop while the model was very sure it was a wave.",
      ],
    },
    {
      id: "agents",
      heading: "Built with AI agents",
      paragraphs: [
        "Four of us worked with five AI agents: three Claude Code, one QA and one Codex. They coordinated through one pinned GitHub issue used as a message board.",
        "We chose the idea, recorded the data, tested and decided. The agents wrote the code, and the QA agent found a security bug in the lock.",
      ],
    },
    {
      id: "numbers",
      heading: "Honest numbers",
      paragraphs: [
        "For a person the model has never seen, it gets about 45% of gestures right, scored over 5 people and 3 laptop models.",
        "In our live tests on the calibrated demo laptop, it got 96% of gestures in 100 trials. Habit caught 14 of 15 scratches in a live test, but only about 22% on people it never saw.",
        "Push and pull are still hard to tell apart, and new people are harder to read. Next: more data, better accuracy for new users and more hand signs for Care.",
      ],
    },
    {
      id: "learned",
      heading: "What I learned the hard way",
      paragraphs: [
        "Every laptop handles ultrasound differently.",
        "Setting the volume to 200% worked better than most of the fixes I spent hours on.",
        "If you close the lid, the GPU can come back capped at 10 W and train 9x slower. Nobody tells you that.",
      ],
    },
    {
      id: "team",
      heading: "Team",
      paragraphs: [
        "1st place in the People First category at McGill CodeJam 16, as 4 Braincells.",
        "Ian Wilson, Eunjun Ko, Michael Lulic and me.",
      ],
    },
  ],
  links: {
    heading: "Links",
    // Add an approved link here as one DeepDiveLink, e.g. { label: "Live demo", href, source, external: true }.
    items: [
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

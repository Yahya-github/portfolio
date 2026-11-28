// Provenance only. Captures the live scenes of the team pitch site (codejam-16/app, a teammate's artwork, served locally on port 4180)
// under Playwright's fake clock, one exact loop per scene, as PNG frames; the frames were then encoded as the 480x240 GIF loops next to this file.
import { chromium } from "/home/atlas/dev/mine/portfolio/.claude/worktrees/codejam-award/node_modules/.pnpm/playwright@1.65.0/node_modules/playwright/index.mjs";
import { writeFileSync, mkdirSync } from "node:fs";
const G = "/tmp/claude-1000/-home-atlas-dev-mine-portfolio/1ddba5a1-43ec-47ca-820a-40c724da497c/scratchpad/gif";
const SCENES = { care: 11.5, lock: 10, habit: 5 };
const STEP = 50; // ms; the scene redraws every 50 ms
const b = await chromium.launch();
for (const [id, T] of Object.entries(SCENES)) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await p.clock.install({ time: 0 });
  await p.goto("http://127.0.0.1:4180/");
  await p.waitForTimeout(1500);
  await p.addStyleTag({ content: "#" + id + " canvas{width:480px!important;height:240px!important}" });
  await p.clock.pauseAt(8000);
  await p.evaluate((id) => document.querySelector("#" + id + " canvas").scrollIntoView({ block: "center" }), id);
  await p.waitForTimeout(500);
  await p.clock.runFor(200);
  await p.waitForTimeout(200);
  const n = Math.round((T * 1000) / STEP) * 2; // two cycles
  mkdirSync(G + "/" + id, { recursive: true });
  for (let i = 0; i < n; i++) {
    await p.clock.runFor(STEP);
    const d = await p.evaluate((id) => { const c = document.querySelector("#" + id + " canvas"); return [c.width, c.height, c.toDataURL("image/png")]; }, id);
    if (i === 0) console.log(id, "canvas", d[0], d[1]);
    writeFileSync(G + "/" + id + "/f" + String(i).padStart(4, "0") + ".png", Buffer.from(d[2].split(",")[1], "base64"));
  }
  console.log(id, n, "frames");
  await p.close();
}
await b.close();

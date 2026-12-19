// Prints the /cv page of a production build to public/Omar_Derbala_CV.pdf.
//
//   npm run build && npm run cv:render
//
// Starts `next start` on its own port, prints with Chromium, then stops it.

import { spawn } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OUT = `${ROOT}public/Omar_Derbala_CV.pdf`;
const PORT = Number(process.env.CV_PORT ?? 3200);
const URL_CV = `http://127.0.0.1:${PORT}/cv`;

if (!existsSync(`${ROOT}.next/BUILD_ID`)) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}

const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
  cwd: ROOT,
  stdio: ["ignore", "ignore", "inherit"],
  detached: true,
});

async function waitForServer(timeoutMs = 60_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(URL_CV);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not answer at ${URL_CV}`);
}

function stopServer() {
  // detached: kill the whole group, including the next-server child.
  if (server.pid) {
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {
      // already gone
    }
  }
}

try {
  await waitForServer();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(URL_CV, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: OUT,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
  });
  await browser.close();
  console.log(`Wrote ${OUT} (${Math.round(statSync(OUT).size / 1024)} KB)`);
} finally {
  stopServer();
}

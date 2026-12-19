import { readFileSync } from "node:fs";
import { join } from "node:path";

const brand = (file: string) => readFileSync(join(__dirname, "../../../public/brand", file), "utf8");

// Brand files leave the site (CV, proposals, profiles) where Archivo isn't
// installed, so the name must be outlined, never live text.
it("wordmark SVG is self-contained: outlined paths, no live text or font refs", () => {
  const svg = brand("mark-wordmark.svg");
  expect(svg).not.toMatch(/<text[\s>]/);
  expect(svg).not.toMatch(/font-family|@font-face/);
  // 2 D outlines + 11 letter glyphs (rings are circles; the space has no outline).
  expect(svg.match(/<path[\s>]/g)?.length).toBe(2 + 11);
});

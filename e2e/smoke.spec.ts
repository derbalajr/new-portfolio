import { expect, test } from "@playwright/test";

const SLUGS = ["akaza-travel", "the-address-erp", "rahwan", "delecato"];

const ROUTES = [
  "/",
  "/ar",
  ...SLUGS.map((s) => `/work/${s}`),
  ...SLUGS.map((s) => `/ar/work/${s}`),
];

for (const path of ROUTES) {
  test(`${path} renders: 200, one h1, no sideways scroll`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    // On the mobile project the layout viewport widens to fit overflowing
    // content, so compare against the configured width, not innerWidth.
    const width = page.viewportSize()!.width;
    const { scroll, inner } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      inner: window.innerWidth,
    }));
    expect(inner).toBe(width);
    expect(scroll).toBeLessThanOrEqual(width);
    const dir = await page.locator("html").getAttribute("dir");
    expect(dir).toBe(path.startsWith("/ar") ? "rtl" : "ltr");
  });
}

const MISSING = [
  { path: "/work/nope", title: "This page doesn’t exist", dir: "ltr" },
  { path: "/ar/work/nope", title: "هذه الصفحة غير موجودة", dir: "rtl" },
];

for (const { path, title, dir } of MISSING) {
  test(`${path} shows the 404 page`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(page.locator("html")).toHaveAttribute("dir", dir);
  });
}

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the hero headline does not animate and every block is visible", async ({ page }) => {
    await page.goto("/");
    const line = page.locator("#top .poster-line > span").first();
    await expect(line).toBeAttached();
    expect(await line.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    // Reveal never marks the document, so nothing waits to fade in.
    await expect(page.locator("html")).not.toHaveClass(/poster-js/);
    const hidden = await page
      .locator(".poster-rv")
      .evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity !== "1").length);
    expect(hidden).toBe(0);
  });
});

test("the hero headline slides in without the reduced-motion preference", async ({ page }) => {
  await page.goto("/");
  const name = await page
    .locator("#top .poster-line > span")
    .first()
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(name).not.toBe("none");
});

test("Tab from the top of the page reaches both hero CTAs", async ({ page }) => {
  await page.goto("/");
  const wanted = ["#work", "/Omar_Derbala_CV.pdf"];
  const seen = new Set<string>();
  for (let i = 0; i < 30 && wanted.some((h) => !seen.has(h)); i++) {
    await page.keyboard.press("Tab");
    const href = await page.evaluate(() => {
      const el = document.activeElement;
      return el?.closest("#top") ? el.getAttribute("href") : null;
    });
    if (href) seen.add(href);
  }
  expect([...seen]).toEqual(expect.arrayContaining(wanted));
});

for (const path of ["/", "/ar"]) {
  test(`${path}: project screenshots are shown whole`, async ({ page }) => {
    await page.goto(path);
    const frames = page.locator('[data-testid="lead-card"] a[aria-hidden="true"] img');
    await expect(frames).toHaveCount(4);
    for (const img of await frames.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      const r = await img.evaluate((el: HTMLImageElement) => ({
        natural: el.naturalHeight / el.naturalWidth,
        rendered: el.getBoundingClientRect().height / el.getBoundingClientRect().width,
        fit: getComputedStyle(el).objectFit,
      }));
      expect(r.fit).not.toBe("cover");
      expect(Math.abs(r.natural - r.rendered)).toBeLessThan(0.01);
    }
  });

  test(`${path}: no sideways scroll at 1440`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scroll).toBeLessThanOrEqual(1440);
  });
}

// body has overflow-x: clip, so documentElement.scrollWidth alone can hide a
// clipped overflow. These check the boxes themselves.
for (const path of ROUTES.filter((p) => p.includes("/work/"))) {
  test(`${path}: the diagram scrolls inside the viewport on mobile @mobile`, async ({ page }) => {
    await page.goto(path);
    const region = page.locator("figure [role=region]");
    await expect(region).toHaveCount(1);
    const width = page.viewportSize()!.width;
    const { client, scroll } = await region.evaluate((el) => ({
      client: el.clientWidth,
      scroll: el.scrollWidth,
    }));
    expect(client).toBeLessThanOrEqual(width);
    expect(scroll).toBeGreaterThan(client);
  });
}

for (const path of ROUTES) {
  test(`${path}: no element sticks out past the viewport`, async ({ page }) => {
    await page.goto(path);
    const offenders = await page.evaluate((w) => {
      const out: string[] = [];
      for (const el of Array.from(document.body.querySelectorAll("*"))) {
        // Content of a sideways scroller may extend past it by design.
        if (el.parentElement?.closest("[role=region]")) continue;
        const style = getComputedStyle(el);
        if (style.visibility === "hidden" || style.display === "none") continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        // Visually hidden (sr-only) and off-canvas elements.
        if (r.width <= 1 && r.height <= 1) continue;
        if (r.right > w + 1 || r.left < -1) {
          out.push(`${el.tagName.toLowerCase()}.${(el as HTMLElement).className} [${Math.round(r.left)}, ${Math.round(r.right)}]`);
        }
      }
      return out;
    }, page.viewportSize()!.width);
    expect(offenders).toEqual([]);
  });
}

test("/cv renders the CV and is noindex", async ({ page }) => {
  const res = await page.goto("/cv");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("OMAR DERBALA");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("the old CV file name redirects to the new PDF", async ({ request }) => {
  const res = await request.get("/Omar_Derbala_Senior_Software_Engineer.pdf", { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers().location).toBe("/Omar_Derbala_CV.pdf");
  const pdf = await request.get("/Omar_Derbala_CV.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});

// WCAG 1.4.10 Reflow: nothing scrolls sideways at 320 CSS px, giant heads included.
for (const path of ["/", "/ar", "/work/akaza-travel", "/ar/work/rahwan"]) {
  test(`${path}: reflows at 320px without sideways scroll`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const { scroll, wide } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      wide: Array.from(document.querySelectorAll("h1, h2, h3, ul"))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > 321 || r.left < -1 || el.scrollWidth > el.clientWidth + 1);
        })
        .map((el) => el.textContent?.slice(0, 30)),
    }));
    expect(wide).toEqual([]);
    expect(scroll).toBeLessThanOrEqual(320);
  });
}

// WCAG 2.5.8 Target Size (Minimum): every Giantrex credit is at least 24px tall.
for (const path of ["/", "/ar", "/work/akaza-travel"]) {
  test(`${path}: Giantrex credits are at least 24px tall`, async ({ page }) => {
    await page.goto(path);
    const heights = await page
      .locator("a.gx-credit")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    expect(heights.length).toBeGreaterThan(0);
    for (const h of heights) expect(h).toBeGreaterThanOrEqual(24);
  });
}

test("the header blends over the hero and turns into a solid bar past it", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("#site-header");
  await expect(header).not.toHaveAttribute("data-scrolled");
  expect(await header.evaluate((el) => getComputedStyle(el).mixBlendMode)).toBe("difference");
  await page.evaluate(() => window.scrollTo(0, document.getElementById("top")!.offsetHeight + 200));
  await expect(header).toHaveAttribute("data-scrolled", "");
  const s = await header.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { blend: cs.mixBlendMode, bg: cs.backgroundColor };
  });
  expect(s.blend).toBe("normal");
  expect(s.bg).not.toBe("rgba(0, 0, 0, 0)");
});

for (const path of ["/", "/ar"]) {
  test(`${path}: mobile hero puts the portrait above the headline, all in one screen @mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const portrait = await page.getByTestId("hero-portrait").boundingBox();
    // The first visual line's own box (the AR clip box overhangs it on purpose).
    const h1 = await page.locator("#hero-heading .poster-line > span").first().boundingBox();
    const cta = await page.locator("#top a[href='#work']").boundingBox();
    // No text over the face, no empty band above the headline, CTAs in the fold.
    expect(h1!.y).toBeGreaterThanOrEqual(portrait!.y + portrait!.height - 1);
    expect(portrait!.y).toBeLessThanOrEqual(80);
    expect(cta!.y + cta!.height).toBeLessThanOrEqual(844);
  });

  // iPhone Pro Max with Safari's bars: the shortest first screen we design for.
  test(`${path}: the mobile portrait shows the whole face, never a wide strip @mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 740 });
    await page.goto(path);
    const frame = await page.getByTestId("hero-portrait-frame").boundingBox();
    // A portrait-shaped frame keeps the head-to-beard crop whatever height is left.
    expect(frame!.width).toBeLessThanOrEqual(frame!.height);
    expect(frame!.height).toBeGreaterThanOrEqual(220);
    // The photo's dark backdrop blends into the page: no darker oval behind the head.
    const img = page.locator("[data-testid='hero-portrait-frame'] img");
    expect(await img.evaluate((el) => getComputedStyle(el).mixBlendMode)).toBe("lighten");
  });
}

// Every screen shape, both languages: the claim and the intro never cover the
// face, nothing scrolls sideways, and on landscape screens 560px tall or more
// the whole hero (buttons included) fits the first screen. Tagged @mobile so it
// runs once; each case sets its own viewport.
const SHAPES: [number, number][] = [
  [390, 844], [768, 1024], [667, 375], [932, 430], [1000, 560], [1024, 768],
  [1280, 600], [1280, 720], [1440, 900], [1920, 1080], [2560, 1440],
];
for (const path of ["/", "/ar"]) {
  for (const [width, height] of SHAPES) {
    test(`${path}: the hero fits ${width}×${height} without covering the face @mobile`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const m = await page.evaluate(() => {
        const frame = document.querySelector("[data-testid='hero-portrait-frame']")!;
        const img = frame.querySelector("img")!;
        const fr = frame.getBoundingClientRect();
        // The face's box in the photo (1200×1607): 26–75% across, 9–62% down,
        // mapped through object-fit: cover and the object position.
        const s = Math.max(fr.width / 1200, fr.height / 1607);
        const dw = 1200 * s, dh = 1607 * s;
        const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
        const ox = fr.left + (fr.width - dw) * px, oy = fr.top + (fr.height - dh) * py;
        // Only the part inside the frame shows.
        const face = {
          l: Math.max(ox + 0.26 * dw, fr.left),
          r: Math.min(ox + 0.75 * dw, fr.right),
          t: Math.max(oy + 0.09 * dh, fr.top),
          b: Math.min(oy + 0.62 * dh, fr.bottom),
        };
        const hits = (r: DOMRect) =>
          Math.min(r.right, face.r) - Math.max(r.left, face.l) > 2 &&
          Math.min(r.bottom, face.b) - Math.max(r.top, face.t) > 2;
        const glyphs = Array.from(document.querySelectorAll("#hero-heading .poster-line > span")).flatMap((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return Array.from(range.getClientRects());
        });
        const hero = document.getElementById("top")!;
        const intro = Array.from(hero.querySelectorAll("p, a")).map((el) => el.getBoundingClientRect());
        return {
          claimOverFace: glyphs.filter(hits).length,
          introOverFace: intro.filter(hits).length,
          overflow: document.documentElement.scrollWidth - innerWidth,
          heroHeight: hero.getBoundingClientRect().height,
          ctaBottom: Math.max(...Array.from(hero.querySelectorAll("a")).map((a) => a.getBoundingClientRect().bottom)),
        };
      });
      // Glyph boxes are the em box, wider than the ink: a 2px touch is allowed.
      expect(m.claimOverFace).toBe(0);
      expect(m.introOverFace).toBe(0);
      expect(m.overflow).toBeLessThanOrEqual(0);
      if (width / height >= 1.2 && height >= 560) {
        expect(m.heroHeight).toBeLessThanOrEqual(height + 1);
        expect(m.ctaBottom).toBeLessThanOrEqual(height);
      }
    });
  }
}

// The Writing section, from the committed snapshot (WRITING_SOURCE=snapshot
// in playwright.config.ts).
const WRITING = [
  { path: "/", heading: "Writing", href: "https://giantrex.net/software/blog/chatbot-losing-customers" },
  { path: "/ar", heading: "مقالات", href: "https://giantrex.net/ar/software/blog/chatbot-losing-customers" },
];

for (const { path, heading, href } of WRITING) {
  test(`${path}: Writing lists the Giantrex articles, between How I work and Experience`, async ({ page }) => {
    await page.goto(path);
    const section = page.locator("#writing");
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("heading", { level: 2, name: heading })).toBeVisible();
    const link = section.locator(`a[href="${href}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("target", "_blank");
    const order = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main > section[id]")).map((s) => s.id),
    );
    expect(order.indexOf("writing")).toBe(order.indexOf("how-i-work") + 1);
    expect(order.indexOf("experience")).toBe(order.indexOf("writing") + 1);
  });

  for (const width of [320, 390]) {
    test(`${path}: Writing fits at ${width}px, image above text @mobile`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const row = page.locator("#writing a.poster-post").first();
      await row.scrollIntoViewIfNeeded();
      const { scroll, offenders, imgBottom, titleTop } = await page.evaluate((w) => {
        const out: string[] = [];
        for (const el of Array.from(document.querySelectorAll("#writing *"))) {
          const r = el.getBoundingClientRect();
          if (r.width <= 1 && r.height <= 1) continue;
          if (r.right > w + 1 || r.left < -1) out.push(el.tagName);
        }
        const img = document.querySelector("#writing img")!.getBoundingClientRect();
        const title = document.querySelector("#writing h3")!.getBoundingClientRect();
        return {
          scroll: document.documentElement.scrollWidth,
          offenders: out,
          imgBottom: img.bottom,
          titleTop: title.top,
        };
      }, width);
      expect(scroll).toBeLessThanOrEqual(width);
      expect(offenders).toEqual([]);
      expect(imgBottom).toBeLessThanOrEqual(titleTop);
    });
  }
}

// The proof row: three values on one top line, none wrapping.
for (const path of ["/", "/ar"]) {
  test(`${path}: proof values share one top line at 1440`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    const tops = await page.locator("dl dd").evaluateAll((els) =>
      els.slice(0, 3).map((el) => el.getBoundingClientRect().top),
    );
    expect(tops).toHaveLength(3);
    for (const t of tops) expect(Math.abs(t - tops[0])).toBeLessThanOrEqual(1);
  });

  for (const width of [761, 1024, 1440, 390, 320]) {
    test(`${path}: proof values fit their column at ${width}px @mobile`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const boxes = await page.locator("dl dd").evaluateAll((els) =>
        els.slice(0, 3).map((el) => {
          const cell = el.parentElement!;
          const s = getComputedStyle(cell);
          const r = el.getBoundingClientRect();
          return {
            lines: Math.round(r.height / parseFloat(getComputedStyle(el).lineHeight)),
            content: cell.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight),
            scroll: el.scrollWidth,
            cellWidth: cell.getBoundingClientRect().width,
          };
        }),
      );
      for (const b of boxes) {
        expect(b.lines).toBe(1);
        expect(b.scroll).toBeLessThanOrEqual(b.content + 1);
      }
      if (width >= 761) {
        // Equal columns: the grid tracks are 1fr each.
        for (const b of boxes) expect(Math.abs(b.cellWidth - boxes[0].cellWidth)).toBeLessThanOrEqual(1);
      }
    });
  }
}

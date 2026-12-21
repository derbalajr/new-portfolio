import { getArticles, metaLine, parsePosts, type RawPost } from "@/lib/writing";
import snapshot from "@/data/writing-snapshot.json";

const post = (over: Partial<RawPost> = {}): RawPost => ({
  id: 6,
  title: "Your chatbot is quietly losing you customers. Here's how.",
  slug: "chatbot-losing-customers",
  excerpt: "One message, three bots, three ways to lose a customer.",
  published_at: "2026-12-17T14:42:00.000000Z",
  reading_time: 6,
  featured_image: "https://api.giantrex.net/storage/146/e8c934aa.png",
  featured_image_alt: "A poll",
  author: { id: 3, name: "Omar Derbala" },
  categories: [{ name: "Guides", slug: "guides" }],
  division: "software",
  translated_locales: ["en", "de", "ar"],
  fallback: false,
  ...over,
});

const page = (data: unknown[], next: string | null = null) => ({
  data,
  meta: { current_page: 1, last_page: next ? 2 : 1 },
  links: { next },
});

/** A fetch stub that answers by URL; gamedev is empty unless given. */
function stubFetch(byDivision: Record<string, unknown>) {
  return vi.fn(async (input: string | URL | Request) => {
    const url = new URL(String(input));
    const body = byDivision[`${url.searchParams.get("division")}:${url.searchParams.get("locale") ?? "en"}`] ??
      page([]);
    return new Response(JSON.stringify(body), { status: 200 });
  }) as unknown as typeof globalThis.fetch;
}

describe("getArticles", () => {
  it("returns Omar's posts in English with the English URL", async () => {
    const fetch = stubFetch({
      "software:en": page([post(), post({ id: 5, slug: "do-you-need-an-app", author: { id: 1, name: "M" } })]),
    });
    const list = await getArticles("en", { fetch, source: "api", external: false });
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({
      slug: "chatbot-losing-customers",
      url: "https://giantrex.net/software/blog/chatbot-losing-customers",
      lang: "en",
      readingTime: 6,
      image: "https://api.giantrex.net/storage/146/e8c934aa.png",
    });
    const urls = vi.mocked(fetch).mock.calls.map((c) => String(c[0]));
    expect(urls.some((u) => u.includes("division=software"))).toBe(true);
    expect(urls.some((u) => u.includes("division=gamedev"))).toBe(true);
  });

  it("returns the Arabic title and the /ar URL on the Arabic page", async () => {
    const fetch = stubFetch({
      "software:ar": page([post({ title: "الشات بوت في شركتك", excerpt: "رسالة واحدة" })]),
    });
    const [a] = await getArticles("ar", { fetch, source: "api", external: false });
    expect(a.title).toBe("الشات بوت في شركتك");
    expect(a.lang).toBe("ar");
    expect(a.url).toBe("https://giantrex.net/ar/software/blog/chatbot-losing-customers");
    const urls = vi.mocked(fetch).mock.calls.map((c) => String(c[0]));
    expect(urls.every((u) => u.includes("locale=ar"))).toBe(true);
  });

  it("marks an untranslated post English and links the English page on /ar", async () => {
    const fetch = stubFetch({
      "software:ar": page([
        post({ fallback: true }),
        post({ id: 7, slug: "no-ar", translated_locales: ["en"], published_at: "2026-12-01T00:00:00Z" }),
      ]),
    });
    const list = await getArticles("ar", { fetch, source: "api", external: false });
    expect(list.map((a) => a.lang)).toEqual(["en", "en"]);
    expect(list[0].url).toBe("https://giantrex.net/software/blog/chatbot-losing-customers");
    expect(list[1].url).toBe("https://giantrex.net/software/blog/no-ar");
  });

  it("follows the next page link", async () => {
    const second = "https://api.giantrex.net/v2/posts?division=software&page=2";
    const fetch: typeof globalThis.fetch = vi.fn(async (input: string | URL | Request) => {
      const u = String(input);
      if (u === second) return Response.json(page([post({ id: 9, slug: "older", published_at: "2025-01-01T00:00:00Z" })]));
      if (u.includes("division=software")) return Response.json(page([post()], second));
      return Response.json(page([]));
    }) as unknown as typeof globalThis.fetch;
    const list = await getArticles("en", { fetch, source: "api", external: false });
    expect(list.map((a) => a.slug)).toEqual(["chatbot-losing-customers", "older"]);
  });

  it("sorts newest first and caps at six", async () => {
    const many = Array.from({ length: 8 }, (_, i) =>
      post({ id: i, slug: `p-${i}`, published_at: `2026-0${i + 1}-01T00:00:00Z` }),
    );
    const list = await getArticles("en", { fetch: stubFetch({ "software:en": page(many) }), source: "api", external: false });
    expect(list.map((a) => a.slug)).toEqual(["p-7", "p-6", "p-5", "p-4", "p-3", "p-2"]);
  });

  it("drops posts with no slug or title, and images off the API host", async () => {
    const fetch = stubFetch({
      "software:en": page([
        post({ slug: "" }),
        { ...post({ id: 2, slug: "x" }), title: undefined },
        post({ id: 3, slug: "elsewhere", featured_image: "https://evil.example/a.png" }),
      ]),
    });
    const list = await getArticles("en", { fetch, source: "api", external: false });
    expect(list.map((a) => a.slug)).toEqual(["elsewhere"]);
    expect(list[0].image).toBeNull();
  });

  it("drops an image whose path escapes /storage/ or uses another host", () => {
    const urls = [
      "https://api.giantrex.net/storage/../x.png",
      "https://api.giantrex.net.evil.example/storage/a.png",
      "http://api.giantrex.net/storage/a.png",
      "not a url",
    ];
    for (const featured_image of urls) {
      expect(parsePosts([post({ featured_image })], "en")[0].image).toBeNull();
    }
    expect(parsePosts([post()], "en")[0].image).toBe("https://api.giantrex.net/storage/146/e8c934aa.png");
  });

  it("warns when the API returned posts but none could be read", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch = stubFetch({ "software:en": page([{ ...post(), published_at: undefined }]) });
    await getArticles("en", { fetch, source: "api", external: false });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("none could be read"));
    warn.mockRestore();
  });

  it("drops a post that trips the banned-string guard, with a warning", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch = stubFetch({
      "software:en": page([post(), post({ id: 2, slug: "bad", excerpt: "As a co-founder I..." })]),
    });
    const list = await getArticles("en", { fetch, source: "api", external: false });
    expect(list.map((a) => a.slug)).toEqual(["chatbot-losing-customers"]);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it("falls back to the snapshot when the API fails", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch: typeof globalThis.fetch = vi.fn(async () => new Response("down", { status: 503 })) as unknown as typeof globalThis.fetch;
    const list = await getArticles("en", { fetch, source: "api", external: false });
    expect(list.map((a) => a.slug)).toEqual(parsePosts(snapshot.en as unknown[], "en").map((a) => a.slug));
    expect(list.length).toBeGreaterThan(0);
    warn.mockRestore();
  });

  it("falls back to the snapshot when the request throws", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch: typeof globalThis.fetch = vi.fn(async () => {
      throw new Error("timeout");
    }) as unknown as typeof globalThis.fetch;
    const list = await getArticles("ar", { fetch, source: "api", external: false });
    expect(list[0].url).toMatch(/^https:\/\/giantrex\.net\/ar\//);
    warn.mockRestore();
  });

  it("falls back to the snapshot when the payload is malformed", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch: typeof globalThis.fetch = vi.fn(async () => Response.json({ posts: "nope" })) as unknown as typeof globalThis.fetch;
    const list = await getArticles("en", { fetch, source: "api", external: false });
    expect(list.length).toBeGreaterThan(0);
    warn.mockRestore();
  });

  it("returns only the DEV article when Omar has no Giantrex posts", async () => {
    const list = await getArticles("en", { fetch: stubFetch({}), source: "api" });
    expect(list.map((a) => a.source)).toEqual(["devto"]);
  });

  it("reads the snapshot without fetching when told to", async () => {
    const fetch = vi.fn() as unknown as typeof globalThis.fetch;
    const list = await getArticles("en", { fetch, source: "snapshot" });
    expect(fetch).not.toHaveBeenCalled();
    expect(list[0].slug).toBe("chatbot-losing-customers");
  });

  it("adds Omar's DEV article, in date order, in English on both locales", async () => {
    for (const locale of ["en", "ar"] as const) {
      const list = await getArticles(locale, { source: "snapshot" });
      const dev = list.find((a) => a.source === "devto");
      expect(dev).toMatchObject({
        url: "https://dev.to/derbalajr/cash-on-delivery-is-a-ledger-problem-3oec",
        title: "Cash on delivery is a ledger problem",
        lang: "en",
        image: null,
        readingTime: 5,
      });
      const dates = list.map((a) => Date.parse(a.publishedAt));
      expect(dates).toEqual([...dates].sort((a, b) => b - a));
    }
  });

  it("keeps the DEV article when the Giantrex API is down", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const fetch = vi.fn(async () => new Response("", { status: 503 })) as unknown as typeof globalThis.fetch;
    const list = await getArticles("en", { fetch, source: "api" });
    expect(list.map((a) => a.slug)).toEqual(
      expect.arrayContaining(["chatbot-losing-customers", "cash-on-delivery-is-a-ledger-problem"]),
    );
    warn.mockRestore();
  });

  it("shows a cross-posted article once, as the Giantrex post", async () => {
    const fetch = stubFetch({
      "software:en": page([post({ slug: "cash-on-delivery-is-a-ledger-problem" })]),
    });
    const list = await getArticles("en", { fetch, source: "api" });
    expect(list.filter((a) => a.slug === "cash-on-delivery-is-a-ledger-problem").map((a) => a.source)).toEqual([
      "giantrex",
    ]);
  });
});

describe("metaLine", () => {
  const date = "2026-12-17T14:42:00.000000Z";
  it("reads source, minutes and month in English", () => {
    expect(metaLine("en", "giantrex", 6, date)).toEqual(["Giantrex blog", "6 min read", "Dec 2026"]);
  });
  it("reads them in Arabic with the site's Western digits", () => {
    expect(metaLine("ar", "giantrex", 6, date)).toEqual(["مدونة Giantrex", "6 دقائق قراءة", "ديسمبر 2026"]);
    expect(metaLine("ar", "giantrex", 1, date)[1]).toBe("دقيقة قراءة");
    expect(metaLine("ar", "giantrex", 2, date)[1]).toBe("دقيقتا قراءة");
    expect(metaLine("ar", "giantrex", 12, date)[1]).toBe("12 دقيقة قراءة");
  });
  it("names DEV for DEV articles", () => {
    expect(metaLine("en", "devto", 5, date)[0]).toBe("DEV");
    expect(metaLine("ar", "devto", 5, date)[0]).toBe("DEV");
  });
});

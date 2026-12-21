import { GET } from "@/app/llms.txt/route";

it("llms.txt profiles omit email and WhatsApp links", async () => {
  const text = await (await GET()).text();
  const profiles = text.split("\n").find((l) => l.startsWith("- Profiles:"))!;
  expect(profiles).toBeDefined();
  expect(profiles).not.toMatch(/mailto:|wa\.me/);
  expect(text).not.toMatch(/wa\.me|201111293179/);
  expect(profiles).toContain("https://github.com/derbalajr");
});

it("llms.txt lists Omar's Giantrex blog posts under Writing", async () => {
  const text = await (await GET()).text();
  const writing = text.slice(text.indexOf("## Writing"));
  expect(writing).toContain("https://giantrex.net/software/blog/chatbot-losing-customers");
});

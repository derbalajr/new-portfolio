import { GET } from "@/app/llms.txt/route";

it("llms.txt profiles omit email and WhatsApp links", async () => {
  const text = await GET().text();
  const profiles = text.split("\n").find((l) => l.startsWith("- Profiles:"))!;
  expect(profiles).toBeDefined();
  expect(profiles).not.toMatch(/mailto:|wa\.me/);
  expect(text).not.toMatch(/wa\.me|201111293179/);
  expect(profiles).toContain("https://github.com/derbalajr");
});

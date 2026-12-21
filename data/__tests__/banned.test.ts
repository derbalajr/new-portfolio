import * as en from "@/data/en"; import * as ar from "@/data/ar";
import { allStrings } from "@/data/selectors"; import { BANNED } from "@/data/banned";
it.each([["en", en], ["ar", ar]])("%s content has no employer internals", (_, mod) => {
  const hits = allStrings(mod).filter((s) => BANNED.some((r) => r.test(s)));
  expect(hits).toEqual([]);
});
it("allStrings walks nested values", () => {
  expect(allStrings({ a: ["x", { b: "y" }], c: 1 })).toEqual(["x", "y"]);
});
it("BANNED catches a known-bad string (positive control)", () => {
  expect(BANNED.some((r) => r.test("see mytai.app"))).toBe(true);
});

it("BANNED catches revenue and co-founder claims (positive controls)", () => {
  for (const s of ["EGP 2M+", "co-founded Giantrex", "Co-Founder"]) {
    expect(BANNED.some((r) => r.test(s))).toBe(true);
  }
});

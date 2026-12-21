import { render } from "@testing-library/react";
import { ProofStrip } from "@/components/home/ProofStrip";
import { getContent } from "@/data";

const items = (locale: "en" | "ar") => {
  render(<ProofStrip proof={getContent(locale).proof} />);
  return Array.from(document.querySelectorAll("dl > div"));
};

describe("ProofStrip", () => {
  it("pairs each label (dt) with its value (dd), label first in the DOM", () => {
    const rows = items("en");
    expect(rows).toHaveLength(3);
    for (const row of rows) {
      expect(Array.from(row.children).map((c) => c.tagName)).toEqual(["DT", "DD"]);
    }
    expect(rows[1].querySelector("dd")).toHaveTextContent("To the cent");
    expect(rows[1].querySelector("dt")).toHaveTextContent(
      "494 of 495 Delecato invoices match Shopify’s tax total",
    );
  });

  it("shows the value above the label, top-aligned, not bottom-aligned", () => {
    for (const row of items("en")) {
      expect(row.className).not.toMatch(/flex-col-reverse/);
      expect(row.querySelector("dd")!.className).toMatch(/row-start-1/);
      expect(row.querySelector("dt")!.className).toMatch(/row-start-2/);
    }
  });

  it("keeps Latin and numeric values LTR but leaves Arabic values in the page direction", () => {
    const rows = items("ar");
    expect(rows[0].querySelector("dd [dir=ltr]")).toHaveTextContent("6,000+");
    expect(rows[1].querySelector("dd")).toHaveTextContent("حتى السنت");
    expect(rows[1].querySelector("dd [dir=ltr]")).toBeNull();
  });

  it("isolates Latin names inside Arabic labels", () => {
    const rows = items("ar");
    const names = Array.from(rows[1].querySelectorAll("dt bdi")).map((b) => b.textContent);
    expect(names).toEqual(["Delecato", "Shopify"]);
    expect(Array.from(rows[0].querySelectorAll("dt bdi")).map((b) => b.textContent)).toEqual(["ERP"]);
  });
});

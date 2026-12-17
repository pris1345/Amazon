import { formatCurrency } from "../../scripts/utils/money.js";

describe("test suite: formate currency", () => {
  it("converts cents into dollars", () => {
    expect(formatCurrency(2085)).toEqual("20.85");
  });

  it("work with 0", () => {
    expect(formatCurrency(0)).toEqual("0.00");
  });
});

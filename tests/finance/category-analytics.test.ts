import { describe, expect, it } from "vitest";

import { calculateCategoryInsights } from "@/lib/finance/analytics";
import { categories, transactions } from "./fixtures";

describe("category analytics", () => {
  it("summarizes top spending categories", () => {
    expect(calculateCategoryInsights(transactions, categories)).toEqual({
      sharedTopCategoryName: "Supermercato",
      topCategoryName: "Supermercato",
      topCategoryPercent: 75,
      totalCategoriesWithSpend: 2,
    });
  });
});

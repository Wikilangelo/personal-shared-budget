import { describe, expect, it } from "vitest";

import {
  calculateSettlement,
  calculateSharedCategoryBreakdown,
  calculateSharedTotals,
  calculateWhoPaidMore,
} from "@/lib/finance/shared";
import { categories, transactions } from "./fixtures";

describe("shared expense settlement", () => {
  it("calculates shared totals from shared expenses only", () => {
    expect(calculateSharedTotals(transactions)).toEqual({
      paidByMe: 100,
      paidByPartner: 40,
      totalShared: 140,
      transactionCount: 2,
    });
  });

  it("calculates equal split settlement direction", () => {
    expect(calculateSettlement(transactions)).toMatchObject({
      amountToSettle: 30,
      eachShare: 70,
      settlementDirection: "partner_owes_me",
      whoPaidMore: "me",
    });
  });

  it("identifies who paid more", () => {
    expect(calculateWhoPaidMore(transactions)).toBe("me");
  });

  it("creates a shared category breakdown", () => {
    expect(calculateSharedCategoryBreakdown(transactions, categories)).toEqual([
      {
        amount: 100,
        categoryId: "cat_food",
        categoryName: "Supermercato",
        color: "supermarket",
        percent: 71,
      },
      {
        amount: 40,
        categoryId: "cat_home",
        categoryName: "Casa",
        color: "house",
        percent: 29,
      },
    ]);
  });
});

import { describe, expect, it } from "vitest";

import {
  calculateFilteredExpenseTotal,
  selectFilteredTransactions,
} from "@/lib/finance/filters";
import { categories, transactions } from "./fixtures";

describe("transaction filters", () => {
  it("filters by text search and category name", () => {
    const result = selectFilteredTransactions(
      transactions,
      { search: "supermercato" },
      categories,
    );

    expect(result.map((transaction) => transaction.id)).toEqual([
      "trx_1",
      "trx_3",
    ]);
  });

  it("filters by shared scope and paid by partner", () => {
    const result = selectFilteredTransactions(transactions, {
      paidBy: "partner",
      scope: "shared",
    });

    expect(result.map((transaction) => transaction.id)).toEqual(["trx_2"]);
  });

  it("filters by amount range", () => {
    const result = selectFilteredTransactions(transactions, {
      maxAmount: 100,
      minAmount: 30,
    });

    expect(result.map((transaction) => transaction.id)).toEqual([
      "trx_1",
      "trx_2",
    ]);
  });

  it("calculates filtered expense total", () => {
    expect(calculateFilteredExpenseTotal(transactions)).toBe(160);
  });
});

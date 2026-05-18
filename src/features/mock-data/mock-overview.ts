import type { MonthlyOverview } from "@/types/domain";

export const mockOverview: MonthlyOverview = {
  month: "2024-05",
  stats: {
    totalIncome: 2450,
    totalExpenses: 814.2,
    balance: 1635.8,
    personalTotal: 73.3,
    sharedTotal: 740.9,
    previousMonthExpenseChangePercent: -8.5,
  },
  categoryBreakdown: [
    {
      categoryId: "cat_house",
      categoryName: "Casa",
      amount: 600,
      percent: 74,
      color: "house",
    },
    {
      categoryId: "cat_restaurant",
      categoryName: "Cibo",
      amount: 76.9,
      percent: 9,
      color: "restaurant",
    },
    {
      categoryId: "cat_supermarket",
      categoryName: "Supermercato",
      amount: 45.8,
      percent: 6,
      color: "supermarket",
    },
    {
      categoryId: "cat_transport",
      categoryName: "Trasporti",
      amount: 35.2,
      percent: 4,
      color: "transport",
    },
  ],
  sharedBalance: {
    totalShared: 740.9,
    paidByMe: 645.8,
    paidByPartner: 95.1,
    eachShare: 370.45,
    whoPaidMore: "me",
    amountToSettle: 275.35,
    settlementDirection: "partner_owes_me",
  },
};

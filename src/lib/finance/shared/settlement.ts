import type {
  Category,
  CategoryBreakdown,
  PaidBy,
  SharedBalanceSummary,
  Transaction,
} from "@/types/domain";

export type SharedTotals = {
  totalShared: number;
  paidByMe: number;
  paidByPartner: number;
  transactionCount: number;
};

export type SharedMonthlyOverview = SharedTotals & {
  month: string;
  eachShare: number;
  settlement: SharedBalanceSummary;
  topCategory: CategoryBreakdown | null;
};

export type SharedMonthlyTrendItem = {
  month: string;
  label: string;
  settlementAmount: number;
  settlementDirection: SharedBalanceSummary["settlementDirection"];
  totalShared: number;
};

export function selectSharedExpenses(transactions: Transaction[]) {
  return transactions.filter(
    (transaction) =>
      transaction.scope === "shared" && transaction.type === "expense",
  );
}

export function calculateSharedTotals(
  transactions: Transaction[],
): SharedTotals {
  const sharedExpenses = selectSharedExpenses(transactions);
  const paidByMe = sumPaidBy(sharedExpenses, "me");
  const paidByPartner = sumPaidBy(sharedExpenses, "partner");

  return {
    paidByMe,
    paidByPartner,
    totalShared: paidByMe + paidByPartner,
    transactionCount: sharedExpenses.length,
  };
}

export function calculateWhoPaidMore(
  totalsOrTransactions: SharedTotals | Transaction[],
): PaidBy | "even" {
  const totals = Array.isArray(totalsOrTransactions)
    ? calculateSharedTotals(totalsOrTransactions)
    : totalsOrTransactions;

  if (Math.abs(totals.paidByMe - totals.paidByPartner) < 0.01) {
    return "even";
  }

  return totals.paidByMe > totals.paidByPartner ? "me" : "partner";
}

export function calculateSettlement(
  totalsOrTransactions: SharedTotals | Transaction[],
): SharedBalanceSummary {
  const totals = Array.isArray(totalsOrTransactions)
    ? calculateSharedTotals(totalsOrTransactions)
    : totalsOrTransactions;
  const eachShare = totals.totalShared / 2;
  const difference = totals.paidByMe - eachShare;

  if (Math.abs(difference) < 0.01) {
    return {
      amountToSettle: 0,
      eachShare,
      paidByMe: totals.paidByMe,
      paidByPartner: totals.paidByPartner,
      settlementDirection: "settled",
      totalShared: totals.totalShared,
      whoPaidMore: "even",
    };
  }

  return {
    amountToSettle: Math.abs(difference),
    eachShare,
    paidByMe: totals.paidByMe,
    paidByPartner: totals.paidByPartner,
    settlementDirection:
      difference > 0 ? "partner_owes_me" : "i_owe_partner",
    totalShared: totals.totalShared,
    whoPaidMore: difference > 0 ? "me" : "partner",
  };
}

export function calculateSharedCategoryBreakdown(
  transactions: Transaction[],
  categories: Category[],
): CategoryBreakdown[] {
  const sharedExpenses = selectSharedExpenses(transactions);
  const total = sharedExpenses.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );

  if (total === 0) {
    return [];
  }

  return categories
    .map((category) => {
      const amount = sharedExpenses
        .filter((transaction) => transaction.categoryId === category.id)
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      return {
        amount,
        categoryId: category.id,
        categoryName: category.name,
        color: category.color,
        percent: Math.round((amount / total) * 100),
      };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

export function calculateSharedMonthlyOverview(
  transactions: Transaction[],
  categories: Category[],
  month: string,
): SharedMonthlyOverview {
  const monthlyTransactions = transactions.filter((transaction) =>
    transaction.transactionDate.startsWith(month),
  );
  const totals = calculateSharedTotals(monthlyTransactions);
  const categoryBreakdown = calculateSharedCategoryBreakdown(
    monthlyTransactions,
    categories,
  );

  return {
    ...totals,
    eachShare: totals.totalShared / 2,
    month,
    settlement: calculateSettlement(totals),
    topCategory: categoryBreakdown[0] ?? null,
  };
}

export function calculateSharedMonthlyTrend(
  transactions: Transaction[],
  monthsBack = 3,
): SharedMonthlyTrendItem[] {
  return Array.from({ length: monthsBack }, (_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - index);
    const month = date.toISOString().slice(0, 7);
    const label = new Intl.DateTimeFormat("it-IT", {
      month: "short",
    })
      .format(date)
      .replace(".", "");
    const monthlyTransactions = transactions.filter((transaction) =>
      transaction.transactionDate.startsWith(month),
    );
    const settlement = calculateSettlement(monthlyTransactions);

    return {
      label: label.charAt(0).toUpperCase() + label.slice(1),
      month,
      settlementAmount: settlement.amountToSettle,
      settlementDirection: settlement.settlementDirection,
      totalShared: settlement.totalShared,
    };
  }).reverse();
}

function sumPaidBy(transactions: Transaction[], paidBy: PaidBy) {
  return transactions
    .filter((transaction) => transaction.paidBy === paidBy)
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

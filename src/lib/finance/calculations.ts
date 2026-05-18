import type {
  Category,
  CategoryBreakdown,
  DashboardStats,
  SharedBalanceSummary,
  Transaction,
} from "@/types/domain";

export function calculateIncomeTotal(transactions: Transaction[]) {
  return sumByType(transactions, "income");
}

export function calculateExpenseTotal(transactions: Transaction[]) {
  return sumByType(transactions, "expense");
}

export function calculateBalance(transactions: Transaction[]) {
  return calculateIncomeTotal(transactions) - calculateExpenseTotal(transactions);
}

export function calculatePersonalTotal(transactions: Transaction[]) {
  return transactions
    .filter((transaction) => transaction.scope === "personal")
    .reduce((total, transaction) => total + expenseAmount(transaction), 0);
}

export function calculateSharedTotal(transactions: Transaction[]) {
  return transactions
    .filter((transaction) => transaction.scope === "shared")
    .reduce((total, transaction) => total + expenseAmount(transaction), 0);
}

export function calculateCategoryBreakdown(
  transactions: Transaction[],
  categories: Category[],
): CategoryBreakdown[] {
  const expenses = transactions.filter(
    (transaction) => transaction.type === "expense",
  );
  const total = calculateExpenseTotal(expenses);

  if (total === 0) {
    return [];
  }

  return categories
    .map((category) => {
      const amount = expenses
        .filter((transaction) => transaction.categoryId === category.id)
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      return {
        categoryId: category.id,
        categoryName: category.name,
        amount,
        percent: Math.round((amount / total) * 100),
        color: category.color,
      };
    })
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

export function calculateSharedBalance(
  transactions: Transaction[],
): SharedBalanceSummary {
  const sharedExpenses = transactions.filter(
    (transaction) =>
      transaction.scope === "shared" && transaction.type === "expense",
  );
  const paidByMe = sharedExpenses
    .filter((transaction) => transaction.paidBy === "me")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const paidByPartner = sharedExpenses
    .filter((transaction) => transaction.paidBy === "partner")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalShared = paidByMe + paidByPartner;
  const eachShare = totalShared / 2;
  const difference = paidByMe - eachShare;

  if (Math.abs(difference) < 0.01) {
    return {
      totalShared,
      paidByMe,
      paidByPartner,
      eachShare,
      whoPaidMore: "even",
      amountToSettle: 0,
      settlementDirection: "settled",
    };
  }

  return {
    totalShared,
    paidByMe,
    paidByPartner,
    eachShare,
    whoPaidMore: difference > 0 ? "me" : "partner",
    amountToSettle: Math.abs(difference),
    settlementDirection:
      difference > 0 ? "partner_owes_me" : "i_owe_partner",
  };
}

export function calculateDashboardStats(
  transactions: Transaction[],
): DashboardStats {
  return {
    totalIncome: calculateIncomeTotal(transactions),
    totalExpenses: calculateExpenseTotal(transactions),
    balance: calculateBalance(transactions),
    personalTotal: calculatePersonalTotal(transactions),
    sharedTotal: calculateSharedTotal(transactions),
    previousMonthExpenseChangePercent: -8.5,
  };
}

function sumByType(transactions: Transaction[], type: Transaction["type"]) {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((total, transaction) => total + transaction.amount, 0);
}

function expenseAmount(transaction: Transaction) {
  return transaction.type === "expense" ? transaction.amount : 0;
}

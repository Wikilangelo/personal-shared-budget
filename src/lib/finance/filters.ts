import type {
  Category,
  Transaction,
  TransactionFilters,
} from "@/types/domain";

export function selectFilteredTransactions(
  transactions: Transaction[],
  filters: TransactionFilters,
  categories: Category[] = [],
) {
  return transactions.filter((transaction) => {
    const category = categories.find((item) => item.id === transaction.categoryId);
    const search = filters.search?.trim().toLowerCase();

    if (
      search &&
      !transaction.title.toLowerCase().includes(search) &&
      !category?.name.toLowerCase().includes(search)
    ) {
      return false;
    }

    if (filters.month && !transaction.transactionDate.startsWith(filters.month)) {
      return false;
    }

    if (filters.type && filters.type !== "all" && transaction.type !== filters.type) {
      return false;
    }

    if (
      filters.scope &&
      filters.scope !== "all" &&
      transaction.scope !== filters.scope
    ) {
      return false;
    }

    if (
      filters.categoryId &&
      filters.categoryId !== "all" &&
      transaction.categoryId !== filters.categoryId
    ) {
      return false;
    }

    if (
      filters.paidBy &&
      filters.paidBy !== "all" &&
      transaction.paidBy !== filters.paidBy
    ) {
      return false;
    }

    if (
      filters.accountId &&
      filters.accountId !== "all" &&
      transaction.accountId !== filters.accountId
    ) {
      return false;
    }

    return true;
  });
}

export function selectTransactionsByMonth(
  transactions: Transaction[],
  month: string,
) {
  return transactions.filter((transaction) =>
    transaction.transactionDate.startsWith(month),
  );
}

export function selectTransactionsByCategory(
  transactions: Transaction[],
  categoryId: string,
) {
  return transactions.filter(
    (transaction) => transaction.categoryId === categoryId,
  );
}

export function selectRecentTransactions(
  transactions: Transaction[],
  limit = 3,
) {
  return [...transactions]
    .sort(
      (a, b) =>
        new Date(b.transactionDate).getTime() -
        new Date(a.transactionDate).getTime(),
    )
    .slice(0, limit);
}

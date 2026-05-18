import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { mockAccounts } from "@/features/mock-data/mock-accounts";
import { mockCategories } from "@/features/mock-data/mock-categories";
import { mockTransactions } from "@/features/mock-data/mock-transactions";
import {
  financeStorage,
  financeStorageKey,
} from "@/lib/storage/finance-storage";
import type {
  Account,
  Category,
  CreateTransactionInput,
  Transaction,
  TransactionFilters,
  UpdateTransactionInput,
} from "@/types/domain";

type FinanceState = {
  transactions: Transaction[];
  accounts: Account[];
  categories: Category[];
  selectedMonth: string;
  filters: TransactionFilters;
  addTransaction: (input: CreateTransactionInput) => Transaction;
  updateTransaction: (
    id: string,
    input: UpdateTransactionInput,
  ) => Transaction | null;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<TransactionFilters>) => void;
  resetFilters: () => void;
  setSelectedMonth: (month: string) => void;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
};

const defaultFilters: TransactionFilters = {
  search: "",
  month: "2024-05",
  type: "all",
  scope: "all",
  categoryId: "all",
  paidBy: "all",
  accountId: "all",
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      accounts: mockAccounts,
      categories: mockCategories,
      selectedMonth: "2024-05",
      filters: defaultFilters,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      addTransaction: (input) => {
        const now = new Date().toISOString();
        const transaction: Transaction = {
          ...input,
          id: `trx_${crypto.randomUUID()}`,
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({
          transactions: [transaction, ...state.transactions],
        }));

        return transaction;
      },
      updateTransaction: (id, input) => {
        const now = new Date().toISOString();
        let updated: Transaction | null = null;

        set((state) => ({
          transactions: state.transactions.map((transaction) => {
            if (transaction.id !== id) {
              return transaction;
            }

            updated = {
              ...transaction,
              ...input,
              updatedAt: now,
            };

            return updated;
          }),
        }));

        return updated;
      },
      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter(
            (transaction) => transaction.id !== id,
          ),
        }));
      },
      setFilters: (filters) => {
        set((state) => ({
          filters: {
            ...state.filters,
            ...filters,
          },
        }));
      },
      resetFilters: () => {
        set({ filters: { ...defaultFilters, month: get().selectedMonth } });
      },
      setSelectedMonth: (month) => {
        set((state) => ({
          selectedMonth: month,
          filters: {
            ...state.filters,
            month,
          },
        }));
      },
    }),
    {
      name: financeStorageKey,
      storage: createJSONStorage(() => financeStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        accounts: state.accounts,
        categories: state.categories,
        selectedMonth: state.selectedMonth,
        filters: state.filters,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export const financeStoreDefaults = {
  filters: defaultFilters,
};

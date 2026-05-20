import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  financeStorage,
  financeStorageKey,
} from "@/lib/storage/finance-storage";
import {
  createTransaction as createSupabaseTransaction,
  deleteTransaction as deleteSupabaseTransaction,
  fetchTransactions,
  updateTransaction as updateSupabaseTransaction,
} from "@/services/supabase/transaction-service";
import { fetchAccounts } from "@/services/supabase/account-service";
import {
  archiveCategory as archiveSupabaseCategory,
  createCategory as createSupabaseCategory,
  fetchCategories,
  updateCategory as updateSupabaseCategory,
} from "@/services/supabase/category-service";
import type { AppSupabaseClient } from "@/services/supabase/types";
import type {
  Account,
  Category,
  CreateCategoryInput,
  CreateTransactionInput,
  Transaction,
  TransactionFilters,
  UpdateCategoryInput,
  UpdateTransactionInput,
} from "@/types/domain";

type FinanceState = {
  transactions: Transaction[];
  accounts: Account[];
  categories: Category[];
  selectedMonth: string;
  filters: TransactionFilters;
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
  hydrate: (supabase: AppSupabaseClient) => Promise<void>;
  clearData: () => void;
  addTransaction: (
    supabase: AppSupabaseClient,
    input: CreateTransactionInput,
  ) => Promise<Transaction | null>;
  updateTransaction: (
    supabase: AppSupabaseClient,
    id: string,
    input: UpdateTransactionInput,
  ) => Promise<Transaction | null>;
  deleteTransaction: (
    supabase: AppSupabaseClient,
    id: string,
  ) => Promise<boolean>;
  addCategory: (
    supabase: AppSupabaseClient,
    input: CreateCategoryInput,
  ) => Promise<Category | null>;
  updateCategory: (
    supabase: AppSupabaseClient,
    id: string,
    input: UpdateCategoryInput,
  ) => Promise<Category | null>;
  archiveCategory: (
    supabase: AppSupabaseClient,
    id: string,
  ) => Promise<boolean>;
  setFilters: (filters: Partial<TransactionFilters>) => void;
  resetFilters: () => void;
  setSelectedMonth: (month: string) => void;
  setError: (error: string | null) => void;
  hasHydrated: boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
};

const defaultFilters: TransactionFilters = {
  search: "",
  month: getCurrentMonth(),
  type: "all",
  scope: "all",
  categoryId: "all",
  paidBy: "all",
  accountId: "all",
  minAmount: undefined,
  maxAmount: undefined,
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: [],
      accounts: [],
      categories: [],
      selectedMonth: getCurrentMonth(),
      filters: defaultFilters,
      isLoading: false,
      isMutating: false,
      error: null,
      hasHydrated: false,
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setError: (error) => set({ error }),
      hydrate: async (supabase) => {
        set({ error: null, isLoading: true });

        const [transactions, accounts, categories] = await Promise.all([
          fetchTransactions(supabase),
          fetchAccounts(supabase),
          fetchCategories(supabase),
        ]);

        const error =
          transactions.error ?? accounts.error ?? categories.error ?? null;

        if (error) {
          set({ error, isLoading: false });
          return;
        }

        set({
          accounts: accounts.data ?? [],
          categories: categories.data ?? [],
          error: null,
          isLoading: false,
          transactions: transactions.data ?? [],
        });
      },
      clearData: () => {
        set({
          accounts: [],
          categories: [],
          error: null,
          isLoading: false,
          isMutating: false,
          transactions: [],
        });
      },
      addTransaction: async (supabase, input) => {
        const optimisticId = `pending_${crypto.randomUUID()}`;
        const now = new Date().toISOString();
        const optimisticTransaction: Transaction = {
          ...input,
          id: optimisticId,
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({
          error: null,
          isMutating: true,
          transactions: [optimisticTransaction, ...state.transactions],
        }));

        const result = await createSupabaseTransaction(supabase, input);

        if (result.error || !result.data) {
          set((state) => ({
            error: result.error ?? "Non siamo riusciti a salvare la transazione.",
            isMutating: false,
            transactions: state.transactions.filter(
              (transaction) => transaction.id !== optimisticId,
            ),
          }));
          return null;
        }

        set((state) => ({
          isMutating: false,
          transactions: state.transactions.map((transaction) =>
            transaction.id === optimisticId ? result.data : transaction,
          ),
        }));

        return result.data;
      },
      updateTransaction: async (supabase, id, input) => {
        const previous = get().transactions;
        const now = new Date().toISOString();
        const current = previous.find((transaction) => transaction.id === id);

        if (!current) {
          return null;
        }

        const optimisticTransaction = {
          ...current,
          ...input,
          updatedAt: now,
        };

        set((state) => ({
          error: null,
          isMutating: true,
          transactions: state.transactions.map((transaction) =>
            transaction.id === id ? optimisticTransaction : transaction,
          ),
        }));

        const result = await updateSupabaseTransaction(supabase, id, input);

        if (result.error || !result.data) {
          set({
            error:
              result.error ?? "Non siamo riusciti a salvare le modifiche.",
            isMutating: false,
            transactions: previous,
          });
          return null;
        }

        set((state) => ({
          isMutating: false,
          transactions: state.transactions.map((transaction) =>
            transaction.id === id ? result.data : transaction,
          ),
        }));

        return result.data;
      },
      deleteTransaction: async (supabase, id) => {
        const previous = get().transactions;

        set((state) => ({
          error: null,
          isMutating: true,
          transactions: state.transactions.filter(
            (transaction) => transaction.id !== id,
          ),
        }));

        const result = await deleteSupabaseTransaction(supabase, id);

        if (result.error) {
          set({
            error: result.error,
            isMutating: false,
            transactions: previous,
          });
          return false;
        }

        set({ isMutating: false });
        return true;
      },
      addCategory: async (supabase, input) => {
        set({ error: null, isMutating: true });
        const result = await createSupabaseCategory(supabase, input);

        if (result.error || !result.data) {
          set({
            error: result.error ?? "Non siamo riusciti a creare la categoria.",
            isMutating: false,
          });
          return null;
        }

        set((state) => ({
          categories: [...state.categories, result.data],
          isMutating: false,
        }));

        return result.data;
      },
      updateCategory: async (supabase, id, input) => {
        set({ error: null, isMutating: true });
        const result = await updateSupabaseCategory(supabase, id, input);

        if (result.error || !result.data) {
          set({
            error:
              result.error ?? "Non siamo riusciti a modificare la categoria.",
            isMutating: false,
          });
          return null;
        }

        set((state) => ({
          categories: state.categories.map((category) =>
            category.id === id ? result.data : category,
          ),
          isMutating: false,
        }));

        return result.data;
      },
      archiveCategory: async (supabase, id) => {
        const previous = get().categories;

        set((state) => ({
          categories: state.categories.filter((category) => category.id !== id),
          error: null,
          isMutating: true,
        }));

        const result = await archiveSupabaseCategory(supabase, id);

        if (result.error) {
          set({
            categories: previous,
            error: result.error,
            isMutating: false,
          });
          return false;
        }

        set({ isMutating: false });
        return true;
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

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

import type { Category, Transaction } from "@/types/domain";

export const categories: Category[] = [
  {
    color: "supermarket",
    createdAt: "2026-05-01T10:00:00.000Z",
    icon: "ShoppingBasket",
    id: "cat_food",
    name: "Supermercato",
    type: "expense",
    updatedAt: "2026-05-01T10:00:00.000Z",
  },
  {
    color: "house",
    createdAt: "2026-05-01T10:00:00.000Z",
    icon: "Home",
    id: "cat_home",
    name: "Casa",
    type: "expense",
    updatedAt: "2026-05-01T10:00:00.000Z",
  },
  {
    color: "salary",
    createdAt: "2026-05-01T10:00:00.000Z",
    icon: "Wallet",
    id: "cat_salary",
    name: "Stipendio",
    type: "income",
    updatedAt: "2026-05-01T10:00:00.000Z",
  },
];

export const transactions: Transaction[] = [
  createTransaction({
    amount: 100,
    categoryId: "cat_food",
    id: "trx_1",
    paidBy: "me",
    scope: "shared",
    title: "Spesa",
  }),
  createTransaction({
    amount: 40,
    categoryId: "cat_home",
    id: "trx_2",
    paidBy: "partner",
    scope: "shared",
    title: "Casa",
  }),
  createTransaction({
    amount: 20,
    categoryId: "cat_food",
    id: "trx_3",
    paidBy: "me",
    scope: "personal",
    title: "Pranzo",
  }),
  createTransaction({
    amount: 2000,
    categoryId: "cat_salary",
    id: "trx_4",
    paidBy: "me",
    scope: "personal",
    title: "Stipendio",
    type: "income",
  }),
];

function createTransaction(
  overrides: Partial<Transaction> & Pick<Transaction, "id" | "title">,
): Transaction {
  return {
    accountId: "acc_main",
    amount: 10,
    categoryId: "cat_food",
    createdAt: "2026-05-10T10:00:00.000Z",
    paidBy: "me",
    scope: "personal",
    transactionDate: "2026-05-10T12:00:00.000Z",
    type: "expense",
    updatedAt: "2026-05-10T10:00:00.000Z",
    ...overrides,
  };
}

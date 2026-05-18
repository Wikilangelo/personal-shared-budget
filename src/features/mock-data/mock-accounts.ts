import type { Account } from "@/types/domain";

export const mockAccounts: Account[] = [
  {
    id: "acc_main",
    name: "Conto principale",
    type: "bank",
    balance: 3256.44,
    currency: "EUR",
    createdAt: "2024-01-01T09:00:00.000Z",
    updatedAt: "2024-05-24T09:00:00.000Z",
  },
  {
    id: "acc_cash",
    name: "Contanti",
    type: "cash",
    balance: 180,
    currency: "EUR",
    createdAt: "2024-01-01T09:00:00.000Z",
    updatedAt: "2024-05-24T09:00:00.000Z",
  },
];

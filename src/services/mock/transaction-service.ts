import { mockTransactions } from "@/features/mock-data/mock-transactions";
import type {
  CreateTransactionInput,
  Transaction,
  UpdateTransactionInput,
} from "@/types/domain";

let transactions = [...mockTransactions];

export async function getTransactions() {
  return Promise.resolve([...transactions]);
}

export async function getTransactionById(id: string) {
  return Promise.resolve(
    transactions.find((transaction) => transaction.id === id) ?? null,
  );
}

export async function createTransaction(input: CreateTransactionInput) {
  const now = new Date().toISOString();
  const transaction: Transaction = {
    ...input,
    id: `trx_${crypto.randomUUID()}`,
    createdAt: now,
    updatedAt: now,
  };

  transactions = [transaction, ...transactions];

  return Promise.resolve(transaction);
}

export async function updateTransaction(
  id: string,
  input: UpdateTransactionInput,
) {
  const now = new Date().toISOString();
  let updated: Transaction | null = null;

  transactions = transactions.map((transaction) => {
    if (transaction.id !== id) {
      return transaction;
    }

    updated = {
      ...transaction,
      ...input,
      updatedAt: now,
    };

    return updated;
  });

  return Promise.resolve(updated);
}

export async function deleteTransaction(id: string) {
  transactions = transactions.filter((transaction) => transaction.id !== id);

  return Promise.resolve({ success: true });
}

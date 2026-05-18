import { mockAccounts } from "@/features/mock-data/mock-accounts";

export async function getAccounts() {
  return Promise.resolve([...mockAccounts]);
}

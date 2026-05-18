import { mockCategories } from "@/features/mock-data/mock-categories";

export async function getCategories() {
  return Promise.resolve([...mockCategories]);
}

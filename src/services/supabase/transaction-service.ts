import {
  mapTransaction,
  toTransactionInsert,
  toTransactionUpdate,
} from "@/lib/supabase/mappers";
import type {
  CreateTransactionInput,
  Transaction,
  UpdateTransactionInput,
} from "@/types/domain";
import type { AppSupabaseClient, ServiceResult } from "@/services/supabase/types";

export async function fetchTransactions(
  supabase: AppSupabaseClient,
): Promise<ServiceResult<Transaction[]>> {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .order("transaction_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: data.map(mapTransaction), error: null };
}

export async function createTransaction(
  supabase: AppSupabaseClient,
  input: CreateTransactionInput,
): Promise<ServiceResult<Transaction>> {
  const userId = await getCurrentUserId(supabase);

  if (!userId) {
    return { data: null, error: "Accedi per salvare la transazione." };
  }

  const ownershipError = await validateOwnership(supabase, userId, input);

  if (ownershipError) {
    return { data: null, error: ownershipError };
  }

  const { data, error } = await supabase
    .from("transactions")
    .insert(toTransactionInsert(input, userId))
    .select("*")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: mapTransaction(data), error: null };
}

export async function updateTransaction(
  supabase: AppSupabaseClient,
  id: string,
  input: UpdateTransactionInput,
): Promise<ServiceResult<Transaction>> {
  const userId = await getCurrentUserId(supabase);

  if (!userId) {
    return { data: null, error: "Accedi per modificare la transazione." };
  }

  const ownershipError = await validateOwnership(supabase, userId, input);

  if (ownershipError) {
    return { data: null, error: ownershipError };
  }

  const { data, error } = await supabase
    .from("transactions")
    .update(toTransactionUpdate(input))
    .eq("id", id)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: mapTransaction(data), error: null };
}

export async function deleteTransaction(
  supabase: AppSupabaseClient,
  id: string,
): Promise<ServiceResult<true>> {
  const userId = await getCurrentUserId(supabase);

  if (!userId) {
    return { data: null, error: "Accedi per eliminare la transazione." };
  }

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: true, error: null };
}

async function getCurrentUserId(supabase: AppSupabaseClient) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user?.id;
}

async function validateOwnership(
  supabase: AppSupabaseClient,
  userId: string,
  input: Pick<UpdateTransactionInput, "accountId" | "categoryId">,
) {
  const [accountResult, categoryResult] = await Promise.all([
    input.accountId
      ? supabase
          .from("accounts")
          .select("id")
          .eq("id", input.accountId)
          .eq("user_id", userId)
          .maybeSingle()
      : Promise.resolve({ data: true, error: null }),
    input.categoryId
      ? supabase
          .from("categories")
          .select("id")
          .eq("id", input.categoryId)
          .eq("user_id", userId)
          .maybeSingle()
      : Promise.resolve({ data: true, error: null }),
  ]);

  if (accountResult.error || !accountResult.data) {
    return "Il conto selezionato non e disponibile.";
  }

  if (categoryResult.error || !categoryResult.data) {
    return "La categoria selezionata non e disponibile.";
  }

  return null;
}

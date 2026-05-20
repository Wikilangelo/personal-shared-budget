import { mapAccount } from "@/lib/supabase/mappers";
import type { Account } from "@/types/domain";
import type { AppSupabaseClient, ServiceResult } from "@/services/supabase/types";

export async function fetchAccounts(
  supabase: AppSupabaseClient,
): Promise<ServiceResult<Account[]>> {
  const { data, error } = await supabase
    .from("accounts")
    .select("*")
    .is("archived_at", null)
    .order("is_default", { ascending: false })
    .order("created_at", { ascending: true });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: data.map(mapAccount), error: null };
}

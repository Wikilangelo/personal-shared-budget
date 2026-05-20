import { mapCategory } from "@/lib/supabase/mappers";
import type {
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/types/domain";
import type { AppSupabaseClient, ServiceResult } from "@/services/supabase/types";

export async function fetchCategories(
  supabase: AppSupabaseClient,
): Promise<ServiceResult<Category[]>> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .is("archived_at", null)
    .order("type", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: data.map(mapCategory), error: null };
}

export async function createCategory(
  supabase: AppSupabaseClient,
  input: CreateCategoryInput,
): Promise<ServiceResult<Category>> {
  const userId = await getCurrentUserId(supabase);

  if (!userId) {
    return { data: null, error: "Accedi per creare una categoria." };
  }

  const { data, error } = await supabase
    .from("categories")
    .insert({
      color: input.color,
      icon: input.icon,
      is_default: false,
      name: input.name,
      type: input.type,
      user_id: userId,
    })
    .select("*")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: mapCategory(data), error: null };
}

export async function updateCategory(
  supabase: AppSupabaseClient,
  id: string,
  input: UpdateCategoryInput,
): Promise<ServiceResult<Category>> {
  const userId = await getCurrentUserId(supabase);

  if (!userId) {
    return { data: null, error: "Accedi per modificare la categoria." };
  }

  const { data, error } = await supabase
    .from("categories")
    .update({
      color: input.color,
      icon: input.icon,
      name: input.name,
      type: input.type,
    })
    .eq("id", id)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: mapCategory(data), error: null };
}

export async function archiveCategory(
  supabase: AppSupabaseClient,
  id: string,
): Promise<ServiceResult<true>> {
  const userId = await getCurrentUserId(supabase);

  if (!userId) {
    return { data: null, error: "Accedi per archiviare la categoria." };
  }

  const { error } = await supabase
    .from("categories")
    .update({ archived_at: new Date().toISOString() })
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

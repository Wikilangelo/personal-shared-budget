import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";

export type AppSupabaseClient = SupabaseClient<Database>;

export type ServiceResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

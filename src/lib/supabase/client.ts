"use client";

import { createBrowserClient } from "@supabase/ssr";

import { getSupabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";

export function createSupabaseBrowserClient() {
  const { publishableKey, url } = getSupabaseConfig();

  if (!url || !publishableKey) {
    throw new Error("Supabase non e configurato.");
  }

  return createBrowserClient<Database>(url, publishableKey);
}

import type { AuthError, Session, User } from "@supabase/supabase-js";

import { createDefaultAccount, createDefaultCategories } from "@/services/supabase/default-data";
import type { AppSupabaseClient, ServiceResult } from "@/services/supabase/types";

type AuthPayload = {
  email: string;
  password: string;
};

export async function signInWithPassword(
  supabase: AppSupabaseClient,
  payload: AuthPayload,
): Promise<ServiceResult<Session>> {
  const { data, error } = await supabase.auth.signInWithPassword(payload);

  if (error || !data.session) {
    return { data: null, error: formatAuthError(error) };
  }

  await ensureUserSetup(supabase, data.user);

  return { data: data.session, error: null };
}

export async function signUpWithPassword(
  supabase: AppSupabaseClient,
  payload: AuthPayload & { displayName?: string },
): Promise<ServiceResult<{ hasSession: boolean; user: User }>> {
  const { data, error } = await supabase.auth.signUp({
    email: payload.email,
    password: payload.password,
    options: {
      data: {
        display_name: payload.displayName,
      },
    },
  });

  if (error || !data.user) {
    return { data: null, error: formatAuthError(error, "sign-up") };
  }

  if (data.session) {
    await ensureUserSetup(supabase, data.user, payload.displayName);
  }

  return { data: { hasSession: Boolean(data.session), user: data.user }, error: null };
}

export async function signOut(
  supabase: AppSupabaseClient,
): Promise<ServiceResult<true>> {
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { data: null, error: formatAuthError(error) };
  }

  return { data: true, error: null };
}

export async function ensureUserSetup(
  supabase: AppSupabaseClient,
  user: User,
  displayName?: string,
): Promise<ServiceResult<true>> {
  const fallbackName =
    displayName ?? user.user_metadata.display_name ?? user.email?.split("@")[0];

  const { data: existingProfile, error: profileReadError } = await supabase
    .from("profiles")
    .select("id,onboarding_completed")
    .eq("id", user.id)
    .maybeSingle();

  if (profileReadError) {
    return { data: null, error: profileReadError.message };
  }

  if (!existingProfile) {
    const { error } = await supabase.from("profiles").insert({
      currency: "EUR",
      display_name: fallbackName,
      id: user.id,
      onboarding_completed: true,
      shared_mode_enabled: true,
    });

    if (error) {
      return { data: null, error: error.message };
    }
  }

  const [{ count: accountCount, error: accountCountError }, { count: categoryCount, error: categoryCountError }] =
    await Promise.all([
      supabase
        .from("accounts")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("categories")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
    ]);

  if (accountCountError) {
    return { data: null, error: accountCountError.message };
  }

  if (categoryCountError) {
    return { data: null, error: categoryCountError.message };
  }

  if (!accountCount) {
    const { error } = await supabase
      .from("accounts")
      .insert(createDefaultAccount(user.id));

    if (error) {
      return { data: null, error: error.message };
    }
  }

  if (!categoryCount) {
    const { error } = await supabase
      .from("categories")
      .insert(createDefaultCategories(user.id));

    if (error) {
      return { data: null, error: error.message };
    }
  }

  if (!existingProfile?.onboarding_completed) {
    await supabase
      .from("profiles")
      .update({ onboarding_completed: true })
      .eq("id", user.id);
  }

  return { data: true, error: null };
}

function formatAuthError(error?: AuthError | null, mode?: "sign-up") {
  if (!error) {
    if (mode === "sign-up") {
      return "Questa email potrebbe essere gia registrata. Prova ad accedere.";
    }

    return "Non siamo riusciti a completare l'accesso.";
  }

  if (error.message.toLowerCase().includes("invalid login credentials")) {
    return "Email o password non sono corrette.";
  }

  if (error.message.toLowerCase().includes("already registered")) {
    return "Questa email e gia registrata. Prova ad accedere.";
  }

  return error.message;
}

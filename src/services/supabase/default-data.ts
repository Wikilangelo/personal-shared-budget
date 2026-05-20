import type { Database } from "@/lib/supabase/database.types";

type AccountInsert = Database["public"]["Tables"]["accounts"]["Insert"];
type CategoryInsert = Database["public"]["Tables"]["categories"]["Insert"];

export function createDefaultAccount(userId: string): AccountInsert {
  return {
    balance: 0,
    currency: "EUR",
    is_default: true,
    name: "Wallet",
    type: "wallet",
    user_id: userId,
  };
}

export function createDefaultCategories(userId: string): CategoryInsert[] {
  return [
    {
      color: "supermarket",
      icon: "ShoppingBasket",
      is_default: true,
      name: "Supermercato",
      type: "expense",
      user_id: userId,
    },
    {
      color: "restaurant",
      icon: "Utensils",
      is_default: true,
      name: "Ristoranti",
      type: "expense",
      user_id: userId,
    },
    {
      color: "house",
      icon: "Home",
      is_default: true,
      name: "Casa",
      type: "expense",
      user_id: userId,
    },
    {
      color: "transport",
      icon: "Car",
      is_default: true,
      name: "Trasporti",
      type: "expense",
      user_id: userId,
    },
    {
      color: "health",
      icon: "HeartPulse",
      is_default: true,
      name: "Salute",
      type: "expense",
      user_id: userId,
    },
    {
      color: "leisure",
      icon: "Dumbbell",
      is_default: true,
      name: "Tempo libero",
      type: "expense",
      user_id: userId,
    },
    {
      color: "subscriptions",
      icon: "Repeat",
      is_default: true,
      name: "Abbonamenti",
      type: "expense",
      user_id: userId,
    },
    {
      color: "other",
      icon: "MoreHorizontal",
      is_default: true,
      name: "Altro",
      type: "both",
      user_id: userId,
    },
    {
      color: "salary",
      icon: "Wallet",
      is_default: true,
      name: "Stipendio",
      type: "income",
      user_id: userId,
    },
    {
      color: "salary",
      icon: "Wallet",
      is_default: true,
      name: "Bonus",
      type: "income",
      user_id: userId,
    },
    {
      color: "other",
      icon: "MoreHorizontal",
      is_default: true,
      name: "Rimborso",
      type: "income",
      user_id: userId,
    },
  ];
}

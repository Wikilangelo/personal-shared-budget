export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      accounts: {
        Row: {
          archived_at: string | null;
          balance: string;
          created_at: string;
          currency: string;
          id: string;
          is_default: boolean;
          name: string;
          type: Database["public"]["Enums"]["account_type"];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          archived_at?: string | null;
          balance?: string | number;
          created_at?: string;
          currency?: string;
          id?: string;
          is_default?: boolean;
          name: string;
          type?: Database["public"]["Enums"]["account_type"];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          archived_at?: string | null;
          balance?: string | number;
          created_at?: string;
          currency?: string;
          id?: string;
          is_default?: boolean;
          name?: string;
          type?: Database["public"]["Enums"]["account_type"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          archived_at: string | null;
          color: string;
          created_at: string;
          icon: string;
          id: string;
          is_default: boolean;
          name: string;
          type: Database["public"]["Enums"]["category_type"];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          archived_at?: string | null;
          color: string;
          created_at?: string;
          icon: string;
          id?: string;
          is_default?: boolean;
          name: string;
          type?: Database["public"]["Enums"]["category_type"];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          archived_at?: string | null;
          color?: string;
          created_at?: string;
          icon?: string;
          id?: string;
          is_default?: boolean;
          name?: string;
          type?: Database["public"]["Enums"]["category_type"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          created_at: string;
          currency: string;
          display_name: string | null;
          id: string;
          onboarding_completed: boolean;
          shared_mode_enabled: boolean;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          currency?: string;
          display_name?: string | null;
          id: string;
          onboarding_completed?: boolean;
          shared_mode_enabled?: boolean;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          currency?: string;
          display_name?: string | null;
          id?: string;
          onboarding_completed?: boolean;
          shared_mode_enabled?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      transactions: {
        Row: {
          account_id: string | null;
          amount: string;
          category_id: string | null;
          created_at: string;
          id: string;
          note: string | null;
          paid_by: Database["public"]["Enums"]["paid_by_type"];
          scope: Database["public"]["Enums"]["transaction_scope"];
          title: string;
          transaction_date: string;
          type: Database["public"]["Enums"]["transaction_type"];
          updated_at: string;
          user_id: string;
        };
        Insert: {
          account_id?: string | null;
          amount: string | number;
          category_id?: string | null;
          created_at?: string;
          id?: string;
          note?: string | null;
          paid_by?: Database["public"]["Enums"]["paid_by_type"];
          scope?: Database["public"]["Enums"]["transaction_scope"];
          title: string;
          transaction_date?: string;
          type: Database["public"]["Enums"]["transaction_type"];
          updated_at?: string;
          user_id: string;
        };
        Update: {
          account_id?: string | null;
          amount?: string | number;
          category_id?: string | null;
          created_at?: string;
          id?: string;
          note?: string | null;
          paid_by?: Database["public"]["Enums"]["paid_by_type"];
          scope?: Database["public"]["Enums"]["transaction_scope"];
          title?: string;
          transaction_date?: string;
          type?: Database["public"]["Enums"]["transaction_type"];
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      account_type: "cash" | "bank" | "card" | "wallet" | "other";
      category_type: "income" | "expense" | "both";
      paid_by_type: "me" | "partner";
      transaction_scope: "personal" | "shared";
      transaction_type: "income" | "expense";
    };
    CompositeTypes: Record<string, never>;
  };
};

/**
 * Tipos del esquema `public` de Supabase.
 *
 * Escrito a mano a partir del SQL de las tablas (`categories`, `transactions`,
 * `budgets`). Si el esquema cambia, actualiza este archivo o regénéralo con:
 *
 *   npx supabase gen types --lang=typescript --project-id <ref> --schema public > src/types/database.ts
 *
 * Notas:
 * - `numeric(12, 2)` llega a JS como `number`.
 * - Las fechas `date` llegan como string `YYYY-MM-DD` (no como Date).
 * - Los `timestamptz` llegan como string ISO 8601.
 * - `user_id` referencia `auth.users(id)`; esa tabla no forma parte de `public`.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

/** Tipo de movimiento. Coincide con el check de `categories.type` y `transactions.type`. */
export type TransactionType = 'income' | 'expense';

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          color: string;
          created_at: string;
          icon: string;
          id: string;
          name: string;
          type: TransactionType;
          user_id: string;
        };
        Insert: {
          color?: string;
          created_at?: string;
          icon?: string;
          id?: string;
          name: string;
          type: TransactionType;
          user_id?: string;
        };
        Update: {
          color?: string;
          created_at?: string;
          icon?: string;
          id?: string;
          name?: string;
          type?: TransactionType;
          user_id?: string;
        };
        Relationships: [];
      };
      transactions: {
        Row: {
          amount: number;
          category_id: string | null;
          created_at: string;
          description: string | null;
          id: string;
          transaction_date: string;
          type: TransactionType;
          user_id: string;
        };
        Insert: {
          amount: number;
          category_id?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          transaction_date?: string;
          type: TransactionType;
          user_id?: string;
        };
        Update: {
          amount?: number;
          category_id?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          transaction_date?: string;
          type?: TransactionType;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'transactions_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
      budgets: {
        Row: {
          amount: number;
          category_id: string;
          created_at: string;
          id: string;
          month: number;
          user_id: string;
          year: number;
        };
        Insert: {
          amount: number;
          category_id: string;
          created_at?: string;
          id?: string;
          month: number;
          user_id?: string;
          year: number;
        };
        Update: {
          amount?: number;
          category_id?: string;
          created_at?: string;
          id?: string;
          month?: number;
          user_id?: string;
          year?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'budgets_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

/** Fila de una tabla, tal como la devuelve `.select()`. */
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

/** Datos aceptados por `.insert()`. */
export type TablesInsert<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];

/** Datos aceptados por `.update()`. */
export type TablesUpdate<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];

export type Category = Tables<'categories'>;
export type CategoryInsert = TablesInsert<'categories'>;
export type CategoryUpdate = TablesUpdate<'categories'>;

export type Transaction = Tables<'transactions'>;
export type TransactionInsert = TablesInsert<'transactions'>;
export type TransactionUpdate = TablesUpdate<'transactions'>;

export type Budget = Tables<'budgets'>;
export type BudgetInsert = TablesInsert<'budgets'>;
export type BudgetUpdate = TablesUpdate<'budgets'>;

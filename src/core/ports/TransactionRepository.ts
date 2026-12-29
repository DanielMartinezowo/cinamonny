import type { Category, Transaction, TransactionInsert } from '@/types/database';

/** Movimiento con su categoría resuelta (el JOIN de la lista). */
export type TransactionWithCategory = Transaction & {
  category: Category | null;
};

/**
 * Datos para crear un movimiento. `user_id`, `id` y `created_at` los pone la
 * base de datos (`auth.uid()`, default de la tabla), así que no se piden.
 */
export type NewTransaction = Omit<TransactionInsert, 'user_id' | 'id' | 'created_at'>;

/**
 * Puerto de movimientos (TypeScript puro).
 * No recibe `userId`: RLS filtra por la sesión activa.
 * Los errores se propagan como excepción (los hooks de TanStack Query los exponen).
 */
export interface TransactionRepository {
  /** Movimientos del mes (`month` 1-12), del más reciente al más antiguo. */
  listMonth(year: number, month: number): Promise<TransactionWithCategory[]>;
  create(input: NewTransaction): Promise<Transaction>;
  remove(id: string): Promise<void>;
}

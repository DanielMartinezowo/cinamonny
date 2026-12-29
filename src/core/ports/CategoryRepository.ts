import type { Category, TransactionType } from '@/types/database';

/**
 * Puerto de categorías (TypeScript puro).
 * No recibe `userId`: RLS filtra por la sesión activa.
 * Los errores se propagan como excepción (los hooks de TanStack Query los exponen).
 */
export interface CategoryRepository {
  /** Todas las categorías del usuario, ordenadas por nombre. */
  list(): Promise<Category[]>;
  /** Categorías de un solo tipo (`income` o `expense`), ordenadas por nombre. */
  listByType(type: TransactionType): Promise<Category[]>;
}

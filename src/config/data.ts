import type { CategoryRepository } from '@/core/ports/CategoryRepository';
import type { TransactionRepository } from '@/core/ports/TransactionRepository';
import { supabase } from '@/lib/supabase';
import { createSupabaseCategoryService } from '@/services/categories';
import { createSupabaseTransactionService } from '@/services/transactions';

/**
 * Composition root de datos: aquí se decide qué implementación usan los hooks.
 * Cambiar de backend = crear otro adaptador que cumpla los puertos.
 */
export const categoryService: CategoryRepository = createSupabaseCategoryService(supabase);
export const transactionService: TransactionRepository = createSupabaseTransactionService(supabase);

import type { SupabaseClient } from '@supabase/supabase-js';
import dayjs from 'dayjs';

import type {
  NewTransaction,
  TransactionRepository,
  TransactionWithCategory,
} from '@/core/ports/TransactionRepository';
import type { Database, Transaction } from '@/types/database';

/**
 * Rango `[inicio, fin)` de un mes como fechas `YYYY-MM-DD`, calculado con
 * `dayjs` para que el filtro viva en la query (usa el índice de fecha) y no
 * dependa de la zona horaria del dispositivo.
 */
export function monthRange(year: number, month: number): { start: string; end: string } {
  const start = dayjs(`${year}-${String(month).padStart(2, '0')}-01`);
  return {
    start: start.format('YYYY-MM-DD'),
    end: start.add(1, 'month').format('YYYY-MM-DD'),
  };
}

export function createSupabaseTransactionService(
  client: SupabaseClient<Database>,
): TransactionRepository {
  return {
    async listMonth(year, month): Promise<TransactionWithCategory[]> {
      const { start, end } = monthRange(year, month);

      const { data, error } = await client
        .from('transactions')
        .select('*, category:categories(*)')
        .gte('transaction_date', start)
        .lt('transaction_date', end)
        .order('transaction_date', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data ?? [];
    },

    async create(input: NewTransaction): Promise<Transaction> {
      const { data, error } = await client.from('transactions').insert(input).select().single();

      if (error) throw error;
      return data;
    },

    async remove(id): Promise<void> {
      const { error } = await client.from('transactions').delete().eq('id', id);

      if (error) throw error;
    },
  };
}

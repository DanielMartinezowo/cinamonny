import type { SupabaseClient } from '@supabase/supabase-js';

import type { CategoryRepository } from '@/core/ports/CategoryRepository';
import type { Category, Database, TransactionType } from '@/types/database';

export function createSupabaseCategoryService(
  client: SupabaseClient<Database>,
): CategoryRepository {
  async function query(type?: TransactionType): Promise<Category[]> {
    let builder = client.from('categories').select('*');

    if (type) {
      builder = builder.eq('type', type);
    }

    const { data, error } = await builder.order('name', { ascending: true });

    if (error) throw error;
    return data ?? [];
  }

  return {
    list: () => query(),
    listByType: (type) => query(type),
  };
}

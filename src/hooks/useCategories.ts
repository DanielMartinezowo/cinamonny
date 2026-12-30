import { useQuery } from '@tanstack/react-query';

import { categoryService } from '@/config/data';
import { useAuth } from '@/hooks/AuthProvider';
import { queryKeys } from '@/lib/queryKeys';

/** Categorías del usuario autenticado (ingresos y gastos). */
export function useCategories() {
  const { user } = useAuth();
  const userId = user?.id ?? '';

  return useQuery({
    queryKey: queryKeys.categories(userId),
    queryFn: () => categoryService.list(),
    enabled: userId !== '',
  });
}

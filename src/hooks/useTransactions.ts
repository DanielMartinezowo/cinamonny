import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { transactionService } from '@/config/data';
import type { NewTransaction } from '@/core/ports/TransactionRepository';
import { useAuth } from '@/hooks/AuthProvider';
import { queryKeys } from '@/lib/queryKeys';

/** `user.id` o `''`; los hooks quedan deshabilitados si no hay sesión. */
function useUserId(): string {
  const { user } = useAuth();
  return user?.id ?? '';
}

/** Invalida todos los meses de movimientos del usuario tras crear o borrar. */
function useInvalidateTransactions() {
  const userId = useUserId();
  const queryClient = useQueryClient();

  return () => {
    if (!userId) return Promise.resolve();
    return queryClient.invalidateQueries({ queryKey: queryKeys.transactionsByUser(userId) });
  };
}

/** Movimientos del mes (`month` 1-12) con su categoría resuelta. */
export function useMonthTransactions(year: number, month: number) {
  const userId = useUserId();

  return useQuery({
    queryKey: queryKeys.transactions(userId, year, month),
    queryFn: () => transactionService.listMonth(year, month),
    enabled: userId !== '',
  });
}

export function useCreateTransaction() {
  const invalidate = useInvalidateTransactions();

  return useMutation({
    mutationFn: (input: NewTransaction) => transactionService.create(input),
    onSuccess: () => invalidate(),
  });
}

export function useDeleteTransaction() {
  const invalidate = useInvalidateTransactions();

  return useMutation({
    mutationFn: (id: string) => transactionService.remove(id),
    onSuccess: () => invalidate(),
  });
}

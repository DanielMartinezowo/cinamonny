import type { TransactionWithCategory } from '@/core/ports/TransactionRepository';
import { sumAmounts } from '@/lib/format';

/** Totales del mes: `income` y `expense` son positivos; el signo lo da `balance`. */
export type MonthSummary = {
  income: number;
  expense: number;
  balance: number;
};

/**
 * Resumen mensual calculado en cliente sobre las filas de la misma query de la
 * lista (sin RPC). `amount` siempre es positivo: el signo lo determina `type`.
 */
export function summarize(
  transactions: Pick<TransactionWithCategory, 'amount' | 'type'>[],
): MonthSummary {
  const income = sumAmounts(
    transactions.filter((transaction) => transaction.type === 'income').map((t) => t.amount),
  );
  const expense = sumAmounts(
    transactions.filter((transaction) => transaction.type === 'expense').map((t) => t.amount),
  );

  return { income, expense, balance: sumAmounts([income, -expense]) };
}

import type { TransactionWithCategory } from '@/core/ports/TransactionRepository';
import { summarize } from '@/lib/summary';

type Row = Pick<TransactionWithCategory, 'amount' | 'type'>;

const row = (type: Row['type'], amount: number): Row => ({ type, amount });

describe('summarize', () => {
  it('devuelve ceros con una lista vacía', () => {
    expect(summarize([])).toEqual({ income: 0, expense: 0, balance: 0 });
  });

  it('separa ingresos y gastos y calcula el balance', () => {
    const result = summarize([row('income', 1250), row('expense', 85), row('expense', 15)]);

    expect(result).toEqual({ income: 1250, expense: 100, balance: 1150 });
  });

  it('da balance negativo cuando los gastos superan a los ingresos', () => {
    expect(summarize([row('income', 30), row('expense', 100)])).toEqual({
      income: 30,
      expense: 100,
      balance: -70,
    });
  });

  it('redondea a centavos sin errores de coma flotante', () => {
    expect(summarize([row('income', 0.1), row('income', 0.2)])).toEqual({
      income: 0.3,
      expense: 0,
      balance: 0.3,
    });

    expect(summarize([row('income', 0.3), row('expense', 0.1)])).toEqual({
      income: 0.3,
      expense: 0.1,
      balance: 0.2,
    });
  });

  it('cuenta las filas sin categoría igual en los totales', () => {
    const withoutCategory: TransactionWithCategory = {
      id: 't1',
      user_id: 'u1',
      amount: 42.5,
      type: 'expense',
      category_id: null,
      category: null,
      description: null,
      transaction_date: '2026-12-30',
      created_at: '2026-12-30T10:00:00Z',
    };

    expect(summarize([withoutCategory])).toEqual({ income: 0, expense: 42.5, balance: -42.5 });
  });
});

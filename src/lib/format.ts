/**
 * Formato de contenido de Cinnamony.
 *
 * - Montos con signo explícito: `+$1,250.00` / `-$85.00`.
 * - Miles con coma y dos decimales, sin depender de Intl (Hermes varía por plataforma).
 */

const thousands = /\B(?=(\d{3})+(?!\d))/g;

export function formatAmount(amount: number): string {
  const fixed = Math.abs(amount).toFixed(2);
  const [integer, decimals] = fixed.split('.');
  return `${integer.replace(thousands, ',')}.${decimals}`;
}

/** `1250` → `+$1,250.00`, `-85` → `-$85.00`, `0` → `$0.00`. */
export function formatCurrency(amount: number): string {
  const sign = amount > 0 ? '+' : amount < 0 ? '-' : '';
  return `${sign}$${formatAmount(amount)}`;
}

/** Suma redondeando a 2 decimales para evitar errores de coma flotante. */
export function sumAmounts(amounts: number[]): number {
  const cents = amounts.reduce((total, amount) => total + Math.round(amount * 100), 0);
  return cents / 100;
}

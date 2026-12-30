/**
 * Fuente única de las `queryKey` de TanStack Query.
 *
 * - El `userId` va en la key para aislar la caché entre cuentas: RLS ya aísla
 *   los datos en el servidor, pero la caché del cliente es global.
 * - `transactionsByUser` es el prefijo que invalida todos los meses del
 *   usuario después de crear o borrar un movimiento.
 */
export const queryKeys = {
  transactions: (userId: string, year: number, month: number) =>
    ['transactions', userId, year, month] as const,
  transactionsByUser: (userId: string) => ['transactions', userId] as const,
  categories: (userId: string) => ['categories', userId] as const,
};

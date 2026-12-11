-- ============================================================
-- 0002 — Índices para consultas por mes
-- ============================================================
-- Idempotente: `if not exists` evita errores al reejecutar.

create index if not exists idx_categories_user_id
  on public.categories (user_id);

-- Consulta principal del resumen: movimientos del usuario por fecha.
create index if not exists idx_transactions_user_date
  on public.transactions (user_id, transaction_date desc);

create index if not exists idx_transactions_category_id
  on public.transactions (category_id);

create index if not exists idx_budgets_user_period
  on public.budgets (user_id, year, month);

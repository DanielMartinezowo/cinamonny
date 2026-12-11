-- ============================================================
-- 0001 — Esquema base: categories, transactions, budgets
-- ============================================================
-- Baseline del esquema que ya está aplicado en el proyecto de Supabase.
-- Es idempotente: se puede volver a ejecutar sin duplicar objetos.
--
-- Convención: un archivo por cambio. No edites migraciones ya aplicadas;
-- agrega una nueva con el siguiente número.

-- ------------------------------------------------------------
-- 1. Categorías (ingresos y gastos por usuario)
-- ------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) > 0),
  type text not null check (type in ('income', 'expense')),
  icon text not null default 'pricetag-outline', -- Nombre del ícono de @expo/vector-icons
  color text not null default '#6366F1',         -- Hex para badges y gráficas
  created_at timestamptz not null default now(),

  unique (user_id, name, type)
);

-- ------------------------------------------------------------
-- 2. Transacciones (ingresos / gastos)
-- ------------------------------------------------------------
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  category_id uuid references public.categories (id) on delete set null,
  type text not null check (type in ('income', 'expense')),
  amount numeric(12, 2) not null check (amount > 0),
  description text,
  transaction_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 3. Presupuestos mensuales por categoría
-- ------------------------------------------------------------
create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  category_id uuid not null references public.categories (id) on delete cascade,
  amount numeric(12, 2) not null check (amount > 0),
  month smallint not null check (month between 1 and 12),
  year smallint not null check (year between 2000 and 2100),
  created_at timestamptz not null default now(),

  -- Un solo presupuesto por categoría en cada mes/año
  unique (user_id, category_id, month, year)
);

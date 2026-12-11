-- ============================================================
-- 0003 — Row Level Security
-- ============================================================
-- Regla central: cada usuario solo ve y modifica filas cuyo
-- `user_id` coincide con `auth.uid()`. Las transacciones y los
-- presupuestos además validan que la categoría sea del usuario.
--
-- Se re-crean las políticas con `drop ... if exists` para que el
-- archivo sea idempotente.

alter table public.categories enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;

-- ------------------------------------------------------------
-- Categorías
-- ------------------------------------------------------------
drop policy if exists "Usuarios gestionan sus propias categorías" on public.categories;

create policy "Usuarios gestionan sus propias categorías"
  on public.categories
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ------------------------------------------------------------
-- Transacciones
-- ------------------------------------------------------------
drop policy if exists "Usuarios ven y borran sus propias transacciones" on public.transactions;
drop policy if exists "Usuarios eliminan sus propias transacciones" on public.transactions;
drop policy if exists "Usuarios insertan transacciones solo con sus categorías" on public.transactions;
drop policy if exists "Usuarios editan sus propias transacciones" on public.transactions;

create policy "Usuarios ven y borran sus propias transacciones"
  on public.transactions
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Usuarios eliminan sus propias transacciones"
  on public.transactions
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Usuarios insertan transacciones solo con sus categorías"
  on public.transactions
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and (
      category_id is null
      or exists (
        select 1
        from public.categories c
        where c.id = category_id
          and c.user_id = (select auth.uid())
      )
    )
  );

create policy "Usuarios editan sus propias transacciones"
  on public.transactions
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and (
      category_id is null
      or exists (
        select 1
        from public.categories c
        where c.id = category_id
          and c.user_id = (select auth.uid())
      )
    )
  );

-- ------------------------------------------------------------
-- Presupuestos
-- ------------------------------------------------------------
drop policy if exists "Usuarios ven y borran sus propios presupuestos" on public.budgets;
drop policy if exists "Usuarios eliminan sus propios presupuestos" on public.budgets;
drop policy if exists "Usuarios crean presupuestos solo en sus categorías" on public.budgets;
drop policy if exists "Usuarios editan sus propios presupuestos" on public.budgets;

create policy "Usuarios ven y borran sus propios presupuestos"
  on public.budgets
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Usuarios eliminan sus propios presupuestos"
  on public.budgets
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Usuarios crean presupuestos solo en sus categorías"
  on public.budgets
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.categories c
      where c.id = category_id
        and c.user_id = (select auth.uid())
    )
  );

create policy "Usuarios editan sus propios presupuestos"
  on public.budgets
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.categories c
      where c.id = category_id
        and c.user_id = (select auth.uid())
    )
  );

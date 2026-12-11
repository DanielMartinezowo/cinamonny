-- ============================================================
-- 0005 — Iconos semánticos en categories.icon
-- ============================================================
-- Los iconos dejan de depender de Ionicons. La base de datos guarda
-- claves semánticas (food, transport, ...) y la app las resuelve con
-- la primitiva <Icon>, así cambiar de set de iconos no toca los datos.
--
-- Idempotente: después de la primera ejecución, el `where` no
-- encuentra filas con nombres de Ionicons.

update public.categories
set icon = case icon
  when 'fast-food-outline'        then 'food'
  when 'car-outline'              then 'transport'
  when 'home-outline'             then 'home'
  when 'game-controller-outline'  then 'fun'
  when 'cash-outline'             then 'salary'
  when 'wallet-outline'           then 'other'
  when 'pricetag-outline'         then 'tag'
  else icon
end
where icon in (
  'fast-food-outline',
  'car-outline',
  'home-outline',
  'game-controller-outline',
  'cash-outline',
  'wallet-outline',
  'pricetag-outline'
);

alter table public.categories
  alter column icon set default 'tag';

-- El trigger existente sigue apuntando a esta función: `create or replace`
-- actualiza el comportamiento sin recrear el trigger.
create or replace function public.handle_new_user_categories()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.categories (user_id, name, type, icon, color)
  values
    (new.id, 'Comida', 'expense', 'food', '#F97316'),
    (new.id, 'Transporte', 'expense', 'transport', '#3B82F6'),
    (new.id, 'Vivienda', 'expense', 'home', '#8B5CF6'),
    (new.id, 'Entretenimiento', 'expense', 'fun', '#EC4899'),
    (new.id, 'Salario', 'income', 'salary', '#10B981'),
    (new.id, 'Otros ingresos', 'income', 'other', '#14B8A6');
  return new;
end;
$$;

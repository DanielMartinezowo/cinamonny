-- ============================================================
-- 0004 — Categorías por defecto al registrarse
-- ============================================================
-- Al insertar un usuario en `auth.users`, crea sus seis categorías
-- base. La función es `security definer` para poder escribir en
-- `public.categories` durante el alta del usuario.

create or replace function public.handle_new_user_categories()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.categories (user_id, name, type, icon, color)
  values
    (new.id, 'Comida', 'expense', 'fast-food-outline', '#F97316'),
    (new.id, 'Transporte', 'expense', 'car-outline', '#3B82F6'),
    (new.id, 'Vivienda', 'expense', 'home-outline', '#8B5CF6'),
    (new.id, 'Entretenimiento', 'expense', 'game-controller-outline', '#EC4899'),
    (new.id, 'Salario', 'income', 'cash-outline', '#10B981'),
    (new.id, 'Otros ingresos', 'income', 'wallet-outline', '#14B8A6');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_categories on auth.users;

create trigger on_auth_user_created_categories
  after insert on auth.users
  for each row execute function public.handle_new_user_categories();

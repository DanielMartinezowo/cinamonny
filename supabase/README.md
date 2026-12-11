# Base de datos (Supabase)

El esquema SQL del proyecto vive aquí, versionado en git. Antes solo existía en el
dashboard de Supabase.

## Migraciones

| Archivo | Contenido |
| --- | --- |
| `migrations/0001_init_schema.sql` | Tablas `categories`, `transactions` y `budgets` con sus checks y constraints |
| `migrations/0002_indexes.sql` | Índices para consultas por usuario y por mes |
| `migrations/0003_row_level_security.sql` | RLS activo y políticas por `auth.uid()` |
| `migrations/0004_default_categories_trigger.sql` | Categorías por defecto al registrarse (trigger sobre `auth.users`) |
| `migrations/0005_semantic_icon_keys.sql` | `categories.icon` pasa de nombres Ionicons a claves semánticas (`food`, `transport`, …) y `default 'tag'` |

## Cómo aplicar

El proyecto actual **ya tiene este esquema aplicado**. Estos archivos son la
referencia reproducible: sirven para recrear la base desde cero o para auditar
qué hay en producción.

En un proyecto nuevo, ejecuta los archivos **en orden** desde el **SQL Editor**
de Supabase, o con la CLI:

```bash
npx supabase login
npx supabase link --project-ref <ref>
npx supabase db push
```

Los scripts son idempotentes (`create table if not exists`, `drop policy if exists`,
`create or replace function`), así que reejecutarlos no duplica objetos. Si la tabla
ya existe, `create table if not exists` no agrega constraints o columnas nuevas:
para eso hace falta una migración aparte.

## Reglas

1. **No edites una migración ya aplicada.** Agrega una nueva con el siguiente
   número (`0005_...`) y describe el cambio en la cabecera.
2. **RLS se queda activo.** Cada tabla nueva debe tener RLS y políticas por
   `auth.uid()`; nunca desactives RLS para “probar”.
3. **`user_id` no se envía desde el cliente.** Tiene `default auth.uid()`.
4. **Después de cambiar el esquema**, regenera los tipos:

   ```bash
   npx supabase gen types typescript --remote="<ref>" --schema public > src/types/database.ts
   ```

   El generador tipa `type` como `string`; conserva la unión
   `'income' | 'expense'` de `TransactionType`.

## Usuarios

- Los usuarios de auth viven en el esquema gestionado **`auth.users`**; no hay
  (ni hace falta) una tabla `public.users`.
- Todo se relaciona con `user_id uuid references auth.users(id)`.
- Una tabla `public.profiles` (nombre, avatar, moneda o preferencias) queda para
  la **Etapa 2**, cuando exista UI que la consuma.

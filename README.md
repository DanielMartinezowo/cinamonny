# Finanzas

App móvil de finanzas personales construida con **Expo + React Native + TypeScript** y **Supabase**. La meta de la primera iteración es administrar el mes: iniciar sesión, ver el balance y los movimientos, y registrar ingresos y gastos.

Es también un proyecto de práctica de desarrollo móvil, con una arquitectura hexagonal ligera y un sistema de diseño propio (*Cinnamony*).

## Estado

**Etapa 1 (MVP) en construcción.** Lo que ya funciona:

- Registro e inicio de sesión con Supabase Auth (correo y contraseña).
- Confirmación de correo activada: al registrarse se muestra un modal y el usuario confirma antes de entrar.
- Contraseñas fuertes en el registro (mínimo 8 caracteres, mayúscula, número y símbolo) con validación en vivo.
- Login y registro como las dos caras de una tarjeta con giro 3D.
- Tema claro y oscuro siguiendo al sistema.

Pendiente para cerrar la etapa: resumen mensual con balance y lista de movimientos, y formulario para agregar ingresos/gastos (hoy son pantallas placeholder).

Fuera de alcance por ahora: gráficas, presupuestos por categoría y edición/borrado de movimientos.

## Stack

| Pieza | Uso |
| --- | --- |
| Expo SDK 58 / React Native 0.88 / React 19 / TypeScript | Base |
| Expo Router (`src/app/`) | Navegación file-based |
| NativeWind 4 + Tailwind CSS 3 | Estilos con `className` |
| Supabase (`@supabase/supabase-js`) | Auth, base de datos y RLS |
| `expo-sqlite` | Persistencia local de la sesión |
| TanStack Query v5 | Fetching y caché de datos |
| react-hook-form + zod | Formularios y validación |
| dayjs | Fechas (locale `es`) |
| Google Fonts (Boogaloo, Capriola, Space Mono) | Tipografía |

## Arquitectura

Hexagonal ligera: el dominio no conoce React Native ni Supabase.

```
src/
  app/                Rutas delgadas de Expo Router
  screens/            Pantallas (orquestan layout y datos)
  components/         Componentes reutilizables (Button, Card, Input, auth/)
  hooks/              Adaptadores de entrada: TanStack Query y sesión
  core/ports/         Interfaces puras (AuthPort, repositorios)
  services/           Adaptadores contra Supabase
  config/             Ensambla las instancias de los servicios
  lib/                Cliente de Supabase y utilidades (formato, tema)
  types/              Tipos generados de la base de datos
```

Reglas clave: las rutas solo renderizan pantallas, los componentes tienen una sola responsabilidad y los estilos salen de los tokens de `tailwind.config.js`.

## Puesta en marcha

1. Instala dependencias:

   ```bash
   npm install
   ```

2. Crea tu archivo de entorno a partir de la plantilla:

   ```bash
   cp .env.example .env.local
   ```

   Rellena `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (o la `ANON_KEY` clásica). Solo se usan claves públicas; **nunca** la `service_role` en el cliente.

3. Levanta el servidor de desarrollo:

   ```bash
   npx expo start
   ```

   Abre la app en Expo Go o en un simulador. Al añadir una librería nativa hará falta un development build (`npx expo run:ios` / `npx expo run:android`).

### Supabase

- La confirmación de correo debe estar activa en **Auth → Providers → Email**.
- Configura la **Site URL** (Auth → URL Configuration) con una página alcanzable desde el dispositivo; `localhost` solo funciona en el simulador. El enlace del correo verifica la cuenta en Supabase y luego redirige ahí.
- Las tablas `categories`, `transactions` y `budgets` tienen RLS activo: cada usuario solo ve sus filas.

## Base de datos

El esquema vive versionado en **`supabase/migrations/`** (tablas, índices, RLS, el trigger de categorías por defecto y las claves semánticas de iconos). Antes solo existía en el dashboard.

```bash
supabase/migrations/
  0001_init_schema.sql
  0002_indexes.sql
  0003_row_level_security.sql
  0004_default_categories_trigger.sql
  0005_semantic_icon_keys.sql
```

- Los scripts son idempotentes y se aplican en orden desde el SQL Editor o con `npx supabase db push`.
- Para cambiar el esquema, agrega una migración nueva; no edites las ya aplicadas.
- Después de un cambio, regenera `src/types/database.ts` con `npx supabase gen types`.
- Los usuarios viven en `auth.users`; no existe una tabla `public.users`. `public.profiles` queda para la Etapa 2.

Detalles en **[`supabase/README.md`](supabase/README.md)**.

## Comandos

```bash
npx expo start            # servidor de desarrollo
npx expo start --ios      # simulador iOS
npx expo start --android  # emulador Android
npx expo lint             # lint
npx tsc --noEmit          # typecheck
npx expo-doctor           # diagnóstico del proyecto
```

## Documentación

Las notas de trabajo (`PLAN.md`, `memory.md`, `security.md` y el sistema de diseño) se mantienen en local y no se versionan en este repositorio.

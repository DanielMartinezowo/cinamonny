# Finanzas — app móvil de finanzas personales

App de finanzas personales construida con **Expo + React Native + TypeScript** para practicar desarrollo móvil. El objetivo de la primera iteración es administrar el mes: ver balance, listar movimientos y agregar ingresos/gastos. La autenticación la resuelve **Supabase Auth**.

## Alcance actual

Iteración 1 (en construcción):

- **Login** con email/contraseña (Supabase Auth).
- **Resumen del mes**: balance (ingresos − gastos) y lista de movimientos del mes.
- **Agregar gasto/ingreso**: formulario con tipo, monto, categoría, fecha y descripción.

Fuera de alcance por ahora (iteración 2):

- Gráficas (`react-native-gifted-charts` queda instalado, sin usar todavía).
- Presupuestos por categoría y sus pantallas.

No agregues tablas, pantallas ni features que no estén en el alcance sin pedirlo.

## Decisiones de la Etapa 1 (acordadas)

- **Fechas:** `dayjs` (no se usa `date-fns`).
- **Fecha del movimiento:** se registra con la fecha de hoy; el picker de fecha queda para la Etapa 2.
- **Confirmación de email:** **activada** en Supabase (Auth → Providers → Email). `signUp` no devuelve sesión: la app muestra un modal "revisa tu correo" y el usuario inicia sesión después de confirmar. (Antes estaba desactivada para probar el registro directo; se cambió al implementar el flujo de confirmación.)
- **Contraseñas:** al registrarse, mínimo 8 caracteres con mayúscula, número y símbolo (zod). El login no valida nada por campo (ni formato ni longitud): el botón se habilita con contenido y el error aparece solo si las credenciales son incorrectas.
- **Protección de rutas:** `Stack.Protected` con `guard`; al fallar, el router abre la primera pantalla disponible (`login`). No se usa `redirectTo` porque las rutas tipadas todavía exigen un href (`/login`), que la documentación marca como deprecado.
- **Estado de sesión:** `AuthProvider` con `onAuthStateChange` y un `isLoading` inicial; mientras carga se muestra splash/loading para evitar el flash de login.
- **Sistema de diseño:** Cinnamony (`cinnamony_sistema_de_dise_o.md`), tokenizado en `tailwind.config.js`.
- **Organización:** hexagonal ligero (ver sección siguiente).
- **Rutas:** `src/app/` delgadas; las pantallas viven en `src/screens/`.
- **Navegación privada:** stack con `Nuevo movimiento` como modal (opción B).
- **Tipos:** se mantienen en `src/types/database.ts`; al regenerar, el comando apunta ahí.

### Site URL y enlaces de correo (Supabase)

- La **Site URL** (Auth → URL Configuration) es la URL *base* a la que Supabase redirige al terminar de verificar un enlace de correo: `https://<ref>.supabase.co/auth/v1/verify?token=...&type=signup&redirect_to=<Site URL>`. No es la URL de la app ni una URL de callback obligatoria.
- Debe ser alcanzable desde el dispositivo. `http://localhost:3000` solo sirve en simulador; en un teléfono físico, usar una página pública `https://` que confirme el correo y pida volver a la app.
- Los destinos adicionales van en **Redirect URLs** (allowlist). Si un `emailRedirectTo` no está permitido, Supabase cae en la Site URL.
- En Etapa 1 no se manejan deep links: el flujo es confirmar en el navegador → volver a la app → iniciar sesión. El callback con `expo-linking` (`finanzas://auth/callback`) y `emailRedirectTo` queda para la Etapa 2.
- El SMTP por defecto de Supabase tiene un límite bajo de correos por hora; para pruebas intensivas, configurar un SMTP propio.

El avance por fases está en **`PLAN.md`** (versión corregida del plan original).

## Arquitectura (hexagonal ligero)

Regla de dependencia: `src/core/` es TypeScript puro y **no** importa React Native ni Supabase. Los bordes se conectan así:

- **`src/core/ports/`** — puertos: interfaces puras (`AuthPort`, `TransactionRepository`, `CategoryRepository`). Qué necesita la app, sin saber cómo se implementa.
- **`src/services/`** — adaptador *driven*: implementación real contra Supabase. Los errores de Supabase se traducen a mensajes en español en `src/services/authErrors.ts`; los adaptadores no contienen textos de UI.
- **`src/hooks/`** — adaptador *driving*: TanStack Query + auth; llama a los servicios.
- **`src/screens/`** — UI. `src/app/` solo renderiza estas pantallas.
- **`src/config/`** — ensambla las instancias de los servicios (sin contenedor DI).

No hay entidades separadas, casos de uso ni mappers por ahora: el dominio usa los tipos de `src/types/database.ts`. Si la app crece (y hay tests), se promueve a hexagonal completa.

## Sistema de diseño (Cinnamony)

Fuente: `cinnamony_sistema_de_dise_o.md`. Estilo kawaii/cartoon (Cinnamoroll): azul cielo, rosa rubor, crema y tarjetas con borde de 2px y esquinas de 24px.

- **Tokens:** en `tailwind.config.js`. Los colores del tema claro se usan directos (`bg-background`); los del oscuro llevan sufijo `-dk` y el prefijo `dark:` (`bg-background dark:bg-background-dk`). `darkMode: 'media'` sigue al sistema (`userInterfaceStyle: automatic`).
- **Colores en JavaScript:** `src/lib/theme.ts` (`useAppPalette`, `useAppScheme`) para `StatusBar`, `contentStyle`, iconos y `ActivityIndicator`.
- **Tipografía:** `font-boogaloo` (titulares y montos), `font-capriola` (cuerpo y etiquetas) y `font-mono` (cifras que deben alinearse). Se cargan con `@expo-google-fonts/*` + `useFonts` en `src/app/_layout.tsx`; no se renderiza nada hasta que estén listas.
- **Montos:** `formatCurrency` / `sumAmounts` en `src/lib/format.ts` (`+$1,250.00`); para columnas alineadas usa `font-mono` (en RN `tabular-nums` solo funciona en iOS).
- **Componentes base:** `src/components/` (`Button`, `Card`, `Input`) y `src/components/auth/` (`LoginForm`, `CreateAccountForm`, `FlipCard`, `EmailConfirmationModal`). Sombra sticker = relleno pastel debajo del botón, sin sombras negras.
- **Tono:** español cercano y optimista ("¡Todo en orden este mes!"), no corporativo.

## Contrato de UI

Reglas para no convertir los componentes en navajas suizas:

1. **Una responsabilidad por componente.** Un componente hace una sola cosa (formulario, tarjeta, modal, animación). Si necesita dos, se compone en la pantalla.
2. **Solo las pantallas son de pantalla completa.** `src/screens/` orquesta el layout y los datos; `src/components/` no conoce rutas ni navegación.
3. **Rutas delgadas.** `src/app/` solo importa y renderiza la pantalla.
4. **Primitivas únicas:** `Input` es el único campo de texto (con `rightAccessory` como slot para lo que va dentro del borde), `Button` el único botón y `Card` la única tarjeta. Las variantes se componen encima (`InputPassword`); no se duplican estilos de input/botón en las pantallas.
5. **Todo sale de los tokens Cinnamony** (`tailwind.config.js`); nada de colores sueltos salvo casos justificados. **Sin `margin`:** el espaciado se resuelve con `padding` en el contenedor o `gap` en el layout (`p-*`, `pt-*`, `gap-*`). No se usan `m-*`, `mx-auto`, `space-x/y-*` ni estilos con `margin`.
6. **Iconos:** `Icon` (`src/components/Icon.tsx`) es la primitiva única. Las pantallas usan claves semánticas (`food`, `transport`, `eye`, `plus`…), nunca nombres de librería ni `react-native-svg`. Los paths viven en `src/components/icons/paths.ts` (adaptados de Lucide, ISC); cambiar de set o de estilo se hace **solo** ahí. Un icono decorativo no lleva `accessibilityLabel`; si comunica algo, se le pasa.
7. **Contraseñas:** `InputPassword` (`src/components/InputPassword.tsx`) compone `Input` con el botón **Ver/Ocultar** (`eye`/`eye-off`, `Button variant="icon"`). Los formularios de auth usan `InputPassword` para contraseñas y `Input` para el resto; no se replica el toggle ni el borde del campo.
8. **Validación en vivo:** los formularios usan `mode: 'onChange'`; `Input` acepta `status` (`default` | `valid` | `invalid`) y `hint`, y el botón de envío queda `disabled` hasta que `formState.isValid` sea `true`. **Excepción: login.** Ahí no se muestran errores por campo ni se valida el formato: solo se exige contenido para habilitar el botón, y el único error visible es el de credenciales que devuelve Supabase al enviar.
9. **Teclado:** toda pantalla con formularios usa `KeyboardAvoidingView` con `behavior="padding"` en **ambas** plataformas (Android edge-to-edge ya no redimensiona la ventana) + `ScrollView` con `flex-1` y `keyboardShouldPersistTaps`; el campo enfocado nunca debe quedar tapado.
10. **Accesibilidad:** `accessibilityRole`, `accessibilityLabel` y estados seleccionados en controles interactivos.
11. **Textos en español** y tono Cinnamony (cercano, optimista, sin jerga bancaria).

## Stack

| Pieza | Uso |
| --- | --- |
| Expo SDK 58 / React Native 0.88 / React 19 / TypeScript 6 | Base |
| Expo Router (`src/app/`) | Navegación file-based |
| NativeWind 4 + Tailwind CSS 3 | Estilos con `className` |
| `@supabase/supabase-js` + `expo-sqlite` | Datos, auth y persistencia de sesión |
| TanStack Query v5 | Fetching / caché de datos del servidor |
| react-hook-form + zod + `@hookform/resolvers` | Formularios y validación |
| dayjs | Fechas (locale `es`) |
| `@expo-google-fonts/boogaloo`, `capriola`, `space-mono` + `expo-font` | Tipografía de Cinnamony |
| Capa `Icon` propia sobre `react-native-svg` (paths de Lucide, ISC) | Iconos con claves semánticas; `@expo/vector-icons` queda instalado por Expo pero no se usa |
| `jest-expo` + `jest` | Pruebas unitarias **solo de funciones puras** (nunca componentes) |
| `react-native-gifted-charts` | Gráficas (iteración 2) |

## Estructura

```
src/
  app/                Rutas delgadas de Expo Router (login.tsx, (app)/...)
  screens/            Pantallas reales (Login, Resumen, Nuevo)
  components/         Componentes reutilizables (Button, Card, Input, InputPassword, Icon)
  components/icons/   Paths de los iconos (único punto de cambio de estilo)
  hooks/              Hooks de TanStack Query y auth
  core/ports/         Interfaces puras (puertos)
  services/           Adaptador Supabase (implementa los puertos)
  config/             Ensambla los servicios (sin DI complejo)
  lib/                Cliente de Supabase y utilidades
  types/              Tipos de TypeScript (database.ts)
supabase/
  migrations/         Esquema SQL versionado (tablas, índices, RLS, trigger, iconos)
global.css            Directivas de Tailwind (importado en src/app/_layout.tsx)
```

Todo lo que no sea una ruta vive fuera de `src/app/`. Los imports usan el alias `@/*` → `src/*`.

Documentos raíz: **`PLAN.md`** (fases y tareas), **`memory.md`** (decisiones y changelog), **`security.md`** (modelo de amenaza y endurecimiento) y `cinnamony_sistema_de_dise_o.md` (sistema de diseño).

## Comandos

Este proyecto usa **npm** (no hay `bun.lock`).

```bash
npx expo install <paquete>   # SIEMPRE para dependencias (resuelve versión compatible con SDK 58)
npx expo start               # servidor de desarrollo
npx expo start --ios         # simulador iOS
npx expo start --android     # emulador Android
npx expo lint                # lint
npx tsc --noEmit             # typecheck
npm test                     # pruebas unitarias (Jest, solo funciones puras)
npx expo-doctor              # diagnóstico de dependencias / configuración
npx expo install --fix       # alinear versiones incompatibles
```

Ejecuta lint y typecheck antes de dar una tarea por terminada.

## Base de datos (Supabase)

Esquema `public` (ver `src/types/database.ts`):

- **`categories`**: categorías por usuario (`type`: `income` | `expense`, `icon`, `color`). Un trigger crea categorías por defecto al registrarse.
- **`transactions`**: movimientos (`amount > 0`, `transaction_date` es `date`, `category_id` nullable). El signo del balance lo determina `type`, nunca el monto.
- **`budgets`**: presupuesto mensual por categoría (`month`, `year`, único por usuario/categoría/periodo). Sin UI todavía.

Reglas de seguridad:

- El esquema SQL vive versionado en **`supabase/migrations/`** (`0001`–`0004`): tablas, índices, RLS y trigger. Es la fuente de verdad; el dashboard solo ejecuta lo que hay aquí.
- Para cambiar el esquema, agrega una migración nueva numerada; no edites las ya aplicadas. Los scripts son idempotentes.
- RLS está activo en las tres tablas; cada usuario solo ve y modifica sus filas. No desactives RLS.
- En la app solo se usan variables `EXPO_PUBLIC_*` (URL y publishable/anon key). **Nunca** pongas la `service_role`/secret key en el cliente.
- `user_id` tiene `default auth.uid()`: normalmente no lo envíes desde el cliente.
- Las políticas de `transactions` y `budgets` validan que `category_id` pertenezca al usuario.
- La sesión se guarda con `import 'expo-sqlite/localStorage/install'` y `storage: localStorage` en `src/lib/supabase.ts`. No cambies el storage a AsyncStorage.
- Los usuarios viven en `auth.users`: no hay tabla `public.users`. `public.profiles` (nombre, avatar, moneda, preferencias) queda para la Etapa 2.

Variables de entorno: usa **`.env.example`** como plantilla y crea `.env.local` (ignorado por git) con `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (o `EXPO_PUBLIC_SUPABASE_ANON_KEY`).

## Convenciones

- Montos: `amount` siempre positivo; para mostrar el signo usa `type === 'expense' ? -amount : amount`. Al sumar, redondea a 2 decimales para evitar errores de coma flotante.
- Fechas: `dayjs` para formatear/mostrar; `transaction_date` se envía como `YYYY-MM-DD`.
- Estilos: NativeWind (`className`). Evita `StyleSheet` salvo casos que Tailwind no cubra. El espaciado se hace con `padding`/`gap`, nunca con `margin`.
- Datos remotos: TanStack Query. `queryKey` centralizadas en `src/lib/queryKeys.ts`: `['transactions', userId, year, month]` para lista + resumen y `['categories', userId]` sin mes. El `userId` va en la key para aislar la caché entre cuentas (RLS ya aísla los datos en el servidor). Después de crear o borrar, invalida por prefijo `['transactions', userId]`.
- Resumen mensual: se calcula **en cliente** con `summarize()` (`src/lib/summary.ts`) sobre las filas de la misma query de la lista; sin RPC ni vistas en la Etapa 1. El mes se filtra en la query con un rango de `dayjs` sobre `transaction_date`, no en JavaScript.
- Puertos: `TransactionRepository` y `CategoryRepository` no reciben `userId`; RLS filtra por la sesión activa.
- Pruebas: solo **Jest** (`jest-expo`) para funciones puras (`npm test`); **nunca** se testean componentes.
- Formularios: zod schema + `zodResolver`, con mensajes en español.
- Iconos: claves semánticas (`food`, `transport`, `tag`…) en `categories.icon`; se renderizan con `<Icon name={...} />`. No se guardan nombres de fuente ni de librería.
- Textos de UI en español.
- Tipos de la base de datos: si cambia el SQL, actualiza `src/types/database.ts` o regénéralo con `npx supabase gen types typescript --remote="<ref>" --schema public > src/types/database.ts`. Ojo: el generador tipa `type` como `string`; conserva la unión `'income' | 'expense'` de `TransactionType`.

## Expo ha cambiado — no confíes en tu memoria

Expo publica cambios rompientes en cada SDK. Antes de escribir código que toque APIs de Expo, EAS o React Native:

1. Lee la versión mayor de `expo` en `package.json` (hoy SDK 58).
2. Consulta la documentación versionada: `https://docs.expo.dev/versions/v58.0.0/`
3. Para cualquier otro tema, parte de https://docs.expo.dev/llms.txt y sigue el enlace concreto; no respondas de memoria.

## Navegación y rutas

- Usa **Expo Router**: rutas en `src/app/`; los `_layout.tsx` definen navegadores.
- Las rutas de `src/app/` son **delgadas**: solo importan y renderizan la pantalla correspondiente de `src/screens/`.
- Navegación privada: **stack**; `Nuevo movimiento` se abre como **modal**.
- Importa `Link`, `router`, `useLocalSearchParams`, `Stack` desde `expo-router`.
- Para proteger rutas de auth, usa `Stack.Protected` + `redirectTo` (SDK 58), no condicionales ni redirects manuales.

## Reglas

- La seguridad, el modelo de amenaza y el roadmap de endurecimiento viven en **`security.md`**. Revísalo antes de tocar auth, RLS o sesión. No uses datos personales reales en pruebas.
- Si `ios/` y `android/` no existen se generan con CNG. Nunca los crees ni edites a mano: configura en `app.json` y config plugins.
- Expo Go solo incluye módulos nativos propios del SDK. Tras añadir una librería nativa hace falta un development build: `npx expo run:ios|android` o `eas build --profile development`.
- Prefiere módulos de Expo antes que librerías de terceros y revisa las skills disponibles antes de añadir dependencias. Docs: https://docs.expo.dev/versions/v58.0.0/
- El historial de decisiones y el estado del proyecto se registran en `memory.md`. Actualízalo al cerrar cada bloque de trabajo.

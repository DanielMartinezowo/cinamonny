import type { SupabaseClient } from '@supabase/supabase-js';

import type { AuthPort, AuthResult, AuthUser, SignUpResult } from '@/core/ports/AuthPort';
import type { Database } from '@/types/database';

type SupabaseAuthError = { message: string; code?: string } | null;

function toUser(user: { id: string; email?: string | null } | null): AuthUser | null {
  return user ? { id: user.id, email: user.email ?? null } : null;
}

/** Traduce los errores de Supabase Auth a mensajes en español para la UI. */
function translateError(error: SupabaseAuthError): string | null {
  if (!error) return null;

  const message = error.message.toLowerCase();

  if (message.includes('invalid login credentials')) {
    return 'Correo o contraseña incorrectos.';
  }
  if (message.includes('user already registered') || message.includes('already been registered')) {
    return 'Ese correo ya tiene una cuenta. Inicia sesión.';
  }
  if (message.includes('password should be at least')) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  if (message.includes('email not confirmed')) {
    return 'Confirma tu correo antes de entrar.';
  }
  if (message.includes('unable to validate email') || message.includes('invalid email')) {
    return 'Escribe un correo válido.';
  }
  if (message.includes('rate limit') || message.includes('too many requests')) {
    return 'Demasiados intentos seguidos. Espera un momento.';
  }
  if (message.includes('network') || message.includes('fetch')) {
    return 'Sin conexión. Revisa tu internet e inténtalo de nuevo.';
  }

  return error.message;
}

export function createSupabaseAuthService(client: SupabaseClient<Database>): AuthPort {
  return {
    async signIn(email, password): Promise<AuthResult> {
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      return { user: toUser(data.user), error: translateError(error) };
    },

    async signUp(email, password): Promise<SignUpResult> {
      const { data, error } = await client.auth.signUp({
        email: email.trim(),
        password,
      });

      if (error) {
        return {
          user: null,
          error: translateError(error),
          requiresEmailConfirmation: false,
        };
      }

      // Con la confirmación de email activa, Supabase crea el usuario pero no
      // abre sesión: la app muestra el modal "revisa tu correo".
      if (!data.session) {
        return { user: null, error: null, requiresEmailConfirmation: true };
      }

      return { user: toUser(data.user), error: null, requiresEmailConfirmation: false };
    },

    async signOut() {
      const { error } = await client.auth.signOut();
      return { error: translateError(error) };
    },

    async getSession(): Promise<AuthUser | null> {
      const { data } = await client.auth.getSession();
      return toUser(data.session?.user ?? null);
    },

    onAuthChange(listener) {
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        listener(toUser(session?.user ?? null));
      });

      return () => data.subscription.unsubscribe();
    },
  };
}

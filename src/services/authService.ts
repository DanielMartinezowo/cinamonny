import type { SupabaseClient } from '@supabase/supabase-js';

import type { AuthPort, AuthResult, AuthUser, SignUpResult } from '@/core/ports/AuthPort';
import { translateAuthError } from '@/services/authErrors';
import type { Database } from '@/types/database';

function toUser(user: { id: string; email?: string | null } | null): AuthUser | null {
  return user ? { id: user.id, email: user.email ?? null } : null;
}

export function createSupabaseAuthService(client: SupabaseClient<Database>): AuthPort {
  return {
    async signIn(email, password): Promise<AuthResult> {
      const { data, error } = await client.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      return { user: toUser(data.user), error: translateAuthError(error) };
    },

    async signUp(email, password): Promise<SignUpResult> {
      const { data, error } = await client.auth.signUp({
        email: email.trim(),
        password,
      });

      if (error) {
        return {
          user: null,
          error: translateAuthError(error),
          requiresEmailConfirmation: false,
        };
      }
      if (data.user?.identities && data.user.identities.length === 0) {
        return {
          user: null,
          error: 'Ese correo ya tiene una cuenta. Inicia sesión.',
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
      return { error: translateAuthError(error) };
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

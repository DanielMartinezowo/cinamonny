export type AuthUser = {
  id: string;
  email: string | null;
};

export type AuthResult = {
  user: AuthUser | null;
  error: string | null;
};

export type SignUpResult = AuthResult & {
  /** `true` cuando Supabase pide confirmar el correo antes de iniciar sesión. */
  requiresEmailConfirmation: boolean;
};

export type SignOutResult = {
  error: string | null;
};

/**
 * Puerto de autenticación (TypeScript puro).
 * La app no sabe que detrás hay Supabase: solo pide entrar, registrarse o salir.
 */
export interface AuthPort {
  signIn(email: string, password: string): Promise<AuthResult>;
  signUp(email: string, password: string): Promise<SignUpResult>;
  signOut(): Promise<SignOutResult>;
  getSession(): Promise<AuthUser | null>;
  /** Devuelve una función para dejar de escuchar. */
  onAuthChange(listener: (user: AuthUser | null) => void): () => void;
}

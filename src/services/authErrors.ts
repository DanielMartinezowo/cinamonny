/**
 * Traducción de errores de Supabase Auth a mensajes en español.
 *
 * Vive en `services/` porque conoce los códigos de Supabase. El resto de la
 * app (puertos, hooks y pantallas) solo recibe un string listo para mostrar,
 * así `authService` se limita a hablar con Supabase.
 */

export type SupabaseAuthError = {
  message: string;
  code?: string;
  name?: string;
} | null;

export function translateAuthError(error: SupabaseAuthError): string | null {
  if (!error) return null;

  const { code } = error;
  const message = error.message.toLowerCase();

  if (code === 'invalid_credentials' || message.includes('invalid login credentials')) {
    return 'Correo o contraseña incorrectos.';
  }

  if (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    message.includes('user already registered') ||
    message.includes('already been registered')
  ) {
    return 'Ese correo ya tiene una cuenta. Inicia sesión.';
  }

  if (code === 'weak_password' || message.includes('password should be at least')) {
    return 'La contraseña no es lo bastante segura, debe tener al menos 6 caracteres. Prueba con otra.';
  }

  if (code === 'email_not_confirmed' || message.includes('email not confirmed')) {
    return 'Confirma tu correo antes de entrar.';
  }

  if (
    code === 'email_address_invalid' ||
    message.includes('unable to validate email') ||
    message.includes('invalid email')
  ) {
    return 'Escribe un correo válido.';
  }

  if (
    code === 'over_request_rate_limit' ||
    code === 'over_email_send_rate_limit' ||
    message.includes('rate limit') ||
    message.includes('too many requests')
  ) {
    return 'Demasiados intentos seguidos. Espera un momento.';
  }

  if (code === 'email_address_not_authorized') {
    return 'No pudimos enviar el correo a esa dirección. Prueba con otra.';
  }

  if (code === 'signup_disabled') {
    return 'El registro está desactivado por ahora.';
  }

  if (
    error.name === 'AuthRetryableFetchError' ||
    message.includes('network') ||
    message.includes('fetch')
  ) {
    return 'Sin conexión. Revisa tu internet e inténtalo de nuevo.';
  }

  console.warn('[Supabase Auth] error no contemplado:', {
    code: error.code,
    message: error.message,
  });

  return 'Ocurrió un problema. Intenta de nuevo más tarde.';
}

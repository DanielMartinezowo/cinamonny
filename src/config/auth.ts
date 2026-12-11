import type { AuthPort } from '@/core/ports/AuthPort';
import { supabase } from '@/lib/supabase';
import { createSupabaseAuthService } from '@/services/authService';

/**
 * Composition root: aquí se decide qué implementación usa la app.
 * Cambiar de backend = crear otro adaptador que cumpla `AuthPort`.
 */
export const authService: AuthPort = createSupabaseAuthService(supabase);

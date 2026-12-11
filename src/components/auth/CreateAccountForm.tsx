import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Text, View } from 'react-native';
import { z } from 'zod';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { InputPassword } from '@/components/InputPassword';
import { PasswordChecklist } from '@/components/auth/PasswordChecklist';
import { useAuth } from '@/hooks/AuthProvider';

const passwordSchema = z
  .string()
  .min(8, 'Usa al menos 8 caracteres.')
  .regex(/[A-Z]/, 'Agrega al menos una mayúscula.')
  .regex(/[0-9]/, 'Agrega al menos un número.')
  .regex(/[^A-Za-z0-9]/, 'Agrega al menos un símbolo (por ejemplo: ! ? #).');

const createAccountSchema = z
  .object({
    email: z.email({ error: 'Escribe un correo válido.' }),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Repite la contraseña.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Las contraseñas no coinciden.',
    path: ['confirmPassword'],
  });

type CreateAccountFormValues = z.infer<typeof createAccountSchema>;

const hasStrongPassword = (password: string) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[0-9]/.test(password) &&
  /[^A-Za-z0-9]/.test(password);

type CreateAccountFormProps = {
  onGoToLogin: () => void;
  /** La cuenta se creó y hay que confirmar el correo antes de entrar. */
  onRegistered: (email: string) => void;
};

/** Cara "Crear cuenta" de la tarjeta de auth. Única responsabilidad: registrar. */
export function CreateAccountForm({ onGoToLogin, onRegistered }: CreateAccountFormProps) {
  const { signUp } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateAccountFormValues>({
    resolver: zodResolver(createAccountSchema),
    mode: 'onChange',
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const email = useWatch({ control, name: 'email' });
  const password = useWatch({ control, name: 'password' });
  const confirmPassword = useWatch({ control, name: 'confirmPassword' });

  const emailStatus = errors.email ? 'invalid' : email.length > 0 ? 'valid' : 'default';
  const passwordStatus = errors.password
    ? 'invalid'
    : hasStrongPassword(password)
      ? 'valid'
      : 'default';
  const confirmPasswordStatus = errors.confirmPassword
    ? 'invalid'
    : confirmPassword.length > 0 && confirmPassword === password
      ? 'valid'
      : 'default';

  const onSubmit = handleSubmit(async ({ email: submittedEmail, password: submittedPassword }) => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const result = await signUp(submittedEmail, submittedPassword);

      if (result.error) {
        setSubmitError(result.error);
      } else if (result.requiresEmailConfirmation) {
        reset();
        onRegistered(submittedEmail);
      }
      // Si la confirmación está desactivada, Supabase abre sesión y el guard
      // de rutas cambia solo.
    } catch {
      setSubmitError('Algo salió mal. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <Card className="gap-5">
      <View className="gap-1">
        <Text className="font-boogaloo text-headline-md text-on-surface dark:text-on-surface-dk">
          Creemos tu cuenta
        </Text>
        <Text className="font-capriola text-body-md text-on-surface-variant dark:text-on-surface-variant-dk">
          En un minuto tienes tus categorías listas.
        </Text>
      </View>

      <View className="gap-4">
        <Controller
          control={control}
          name="email"
          render={({ field: { value, onChange, onBlur } }) => (
            <Input
              label="Correo"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.email?.message}
              status={emailStatus}
              placeholder="tu@correo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
            />
          )}
        />

        <View className="gap-1">
          <Controller
            control={control}
            name="password"
            render={({ field: { value, onChange, onBlur } }) => (
              <InputPassword
                label="Contraseña"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                status={passwordStatus}
                placeholder="Mínimo 8 caracteres"
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="next"
              />
            )}
          />
          <PasswordChecklist password={password} />
        </View>

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { value, onChange, onBlur } }) => (
            <InputPassword
              label="Repite la contraseña"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.confirmPassword?.message}
              status={confirmPasswordStatus}
              placeholder="Repite tu contraseña"
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="done"
              onSubmitEditing={() => void onSubmit()}
            />
          )}
        />
      </View>

      {submitError ? (
        <View className="rounded-md bg-error-container p-3 dark:bg-error-container-dk">
          <Text className="font-capriola text-label-md text-on-error-container dark:text-on-error-container-dk">
            {submitError}
          </Text>
        </View>
      ) : null}

      <Button
        label="Crear cuenta"
        onPress={onSubmit}
        loading={isSubmitting}
        disabled={!isValid || isSubmitting}
      />

      <Text className="text-center font-capriola text-label-md text-on-surface-variant dark:text-on-surface-variant-dk">
        ¿Ya tienes una cuenta?{' '}
        <Text
          onPress={onGoToLogin}
          accessibilityRole="link"
          className="text-primary dark:text-primary-dk"
        >
          Entra aquí
        </Text>
      </Text>
    </Card>
  );
}

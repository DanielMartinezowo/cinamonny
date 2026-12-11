import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Text, View } from 'react-native';
import { z } from 'zod';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { InputPassword } from '@/components/InputPassword';
import { useAuth } from '@/hooks/AuthProvider';

const loginSchema = z.object({
  email: z.email({ error: 'Escribe un correo válido.' }),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type LoginFormProps = {
  onGoToCreateAccount: () => void;
};

/** Cara "Entrar" de la tarjeta de auth. Única responsabilidad: iniciar sesión. */
export function LoginForm({ onGoToCreateAccount }: LoginFormProps) {
  const { signIn } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: { email: '', password: '' },
  });

  const email = useWatch({ control, name: 'email' });
  const password = useWatch({ control, name: 'password' });

  const emailStatus = errors.email ? 'invalid' : email.length > 0 ? 'valid' : 'default';
  const passwordStatus = errors.password ? 'invalid' : password.length > 0 ? 'valid' : 'default';

  const onSubmit = handleSubmit(async ({ email: submittedEmail, password: submittedPassword }) => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const error = await signIn(submittedEmail, submittedPassword);
      // Si todo sale bien, el guard de rutas cambia y esta pantalla desaparece.
      if (error) setSubmitError(error);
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
          ¡Hola de nuevo!
        </Text>
        <Text className="font-capriola text-body-md text-on-surface-variant dark:text-on-surface-variant-dk">
          Entra para ver cómo van tus finanzas este mes.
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

        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <InputPassword
              label="Contraseña"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.password?.message}
              status={passwordStatus}
              placeholder="Tu contraseña"
              autoCapitalize="none"
              autoComplete="current-password"
              textContentType="password"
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
        label="Entrar"
        onPress={onSubmit}
        loading={isSubmitting}
        disabled={!isValid || isSubmitting}
      />

      <Text className="text-center font-capriola text-label-md text-on-surface-variant dark:text-on-surface-variant-dk">
        ¿Aún no tienes una cuenta?{' '}
        <Text
          onPress={onGoToCreateAccount}
          accessibilityRole="link"
          className="text-primary dark:text-primary-dk"
        >
          Crea una aquí
        </Text>
      </Text>
    </Card>
  );
}

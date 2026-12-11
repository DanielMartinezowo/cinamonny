import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CreateAccountForm } from '@/components/auth/CreateAccountForm';
import { EmailConfirmationModal } from '@/components/auth/EmailConfirmationModal';
import { FlipCard } from '@/components/auth/FlipCard';
import { LoginForm } from '@/components/auth/LoginForm';

type AuthFace = 'signIn' | 'signUp';

/**
 * Pantalla de autenticación: orquesta las dos caras de la tarjeta
 * (entrar / crear cuenta) y el teclado. La lógica vive en cada formulario.
 */
export function LoginScreen() {
  const [face, setFace] = useState<AuthFace>('signIn');
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-background-dk">
      {/* En Android edge-to-edge la ventana ya no se redimensiona, así que
          `padding` es necesario en las dos plataformas (guía de Expo). */}
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          className="flex-1"
          // Sin `justifyContent: 'center'`: con contenido alto Android recorta
          // la parte de arriba y el ScrollView no deja llegar a ella.
          contentContainerStyle={{ flexGrow: 1, paddingVertical: 32 }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          <View className="px-page">
            {/* Nubes decorativas */}
            <View className="absolute -right-12 -top-6 h-40 w-40 rounded-full bg-sky-cloud dark:bg-surface-container-dk" />
            <View className="absolute -left-16 top-40 h-28 w-28 rounded-full bg-blush-pink/60 dark:bg-secondary-container-dk/30" />

            <View className="mb-6 gap-1">
              <Text className="font-boogaloo text-display text-primary dark:text-primary-dk">
                Finanzas
              </Text>
              <Text className="font-capriola text-body text-on-surface-variant dark:text-on-surface-variant-dk">
                Tus cuentas, suaves como una nube.
              </Text>
            </View>

            <FlipCard
              flipped={face === 'signUp'}
              front={<LoginForm onGoToCreateAccount={() => setFace('signUp')} />}
              back={
                <CreateAccountForm
                  onGoToLogin={() => setFace('signIn')}
                  onRegistered={setConfirmationEmail}
                />
              }
            />

            <Text className="mt-6 text-center font-capriola text-label-md text-on-surface-variant dark:text-on-surface-variant-dk">
              Tus datos viajan seguros a Supabase.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <EmailConfirmationModal
        visible={confirmationEmail !== null}
        email={confirmationEmail ?? ''}
        onClose={() => {
          setConfirmationEmail(null);
          setFace('signIn');
        }}
      />
    </SafeAreaView>
  );
}

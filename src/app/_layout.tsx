import { Boogaloo_400Regular } from '@expo-google-fonts/boogaloo';
import { Capriola_400Regular } from '@expo-google-fonts/capriola';
import { SpaceMono_400Regular, SpaceMono_700Bold } from '@expo-google-fonts/space-mono';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from '@/hooks/AuthProvider';
import { useAppPalette, useAppScheme } from '@/lib/theme';

import '../../global.css';

void SplashScreen.preventAutoHideAsync().catch(() => {
  // El splash ya estaba oculto o no está disponible (web).
});

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());
  const [fontsLoaded, fontError] = useFonts({
    Boogaloo_400Regular,
    Capriola_400Regular,
    SpaceMono_400Regular,
    SpaceMono_700Bold,
  });

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <AuthProvider>
          <RootNavigator fontsLoaded={fontsLoaded || !!fontError} />
        </AuthProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

function RootNavigator({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { user, isLoading } = useAuth();
  const scheme = useAppScheme();
  const palette = useAppPalette();
  const isReady = fontsLoaded && !isLoading;

  useEffect(() => {
    if (isReady) {
      void SplashScreen.hideAsync().catch(() => {});
    }
  }, [isReady]);

  // Mientras se cargan las fuentes y la sesión no se renderiza nada:
  // así no aparece el login por un instante y luego el resumen.
  if (!isReady) return null;

  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: palette.background },
        }}
      >
        {/* Sin `redirectTo`: al fallar el guard, el router abre la primera
            pantalla disponible del stack, que es `login`. */}
        <Stack.Protected guard={!!user}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>

        <Stack.Protected guard={!user}>
          <Stack.Screen name="login" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

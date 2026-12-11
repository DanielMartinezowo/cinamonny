import { Stack } from 'expo-router';

import { useAppPalette } from '@/lib/theme';

export default function AppLayout() {
  const palette = useAppPalette();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: palette.background },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="nuevo" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

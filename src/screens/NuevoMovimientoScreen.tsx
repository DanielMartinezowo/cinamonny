import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';

// Placeholder de la Fase 5: aquí irá el formulario con react-hook-form + zod.
export function NuevoMovimientoScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-background-dk">
      <View className="flex-1 gap-4 px-page pt-6">
        <View className="gap-1">
          <Text className="font-boogaloo text-headline text-on-surface dark:text-on-surface-dk">
            Nuevo movimiento
          </Text>
          <Text className="font-capriola text-body-md text-on-surface-variant dark:text-on-surface-variant-dk">
            El formulario de gastos e ingresos llega en la siguiente fase.
          </Text>
        </View>

        <View className="flex-1" />

        <View className="pb-6">
          <Button label="Cerrar" variant="ghost" onPress={() => router.back()} />
        </View>
      </View>
    </SafeAreaView>
  );
}

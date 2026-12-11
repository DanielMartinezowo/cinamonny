import dayjs from 'dayjs';
import 'dayjs/locale/es';
import { router } from 'expo-router';
import { Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { useAuth } from '@/hooks/AuthProvider';
import { formatCurrency, sumAmounts } from '@/lib/format';

dayjs.locale('es');

// Placeholder de la Fase 4: aquí irá el resumen real con TanStack Query.
const monthIncome = sumAmounts([]);
const monthExpense = sumAmounts([]);
const balance = sumAmounts([monthIncome, -monthExpense]);

export function ResumenScreen() {
  const { user, signOut } = useAuth();
  const monthLabel = dayjs().format('MMMM YYYY');

  const handleSignOut = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Salir', style: 'destructive', onPress: () => void signOut() },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-background-dk">
      <View className="flex-1 gap-5 px-page pt-6">
        <View className="gap-1">
          <Text className="font-capriola text-label text-on-surface-variant dark:text-on-surface-variant-dk">
            {monthLabel}
          </Text>
          <Text className="font-boogaloo text-headline text-on-surface dark:text-on-surface-dk">
            ¡Hola de nuevo!
          </Text>
          <Text className="font-capriola text-body-md text-on-surface-variant dark:text-on-surface-variant-dk">
            {user?.email ?? 'Tu cuenta'}
          </Text>
        </View>

        <Card className="gap-2">
          <Text className="font-capriola text-label-md text-on-surface-variant dark:text-on-surface-variant-dk">
            Balance del mes
          </Text>
          <Text className="font-boogaloo text-display text-primary dark:text-primary-dk">
            {formatCurrency(balance)}
          </Text>

          <View className="mt-2 flex-row gap-3">
            <View className="flex-1 rounded-md bg-income-container p-3 dark:bg-income-container/20">
              <Text className="font-capriola text-label-sm text-on-income-container dark:text-income-container">
                Ingresos
              </Text>
              <Text className="font-mono text-title-md text-income">
                {formatCurrency(monthIncome)}
              </Text>
            </View>
            <View className="flex-1 rounded-md bg-expense-container p-3 dark:bg-expense-container/20">
              <Text className="font-capriola text-label-sm text-on-expense-container dark:text-expense-container">
                Gastos
              </Text>
              <Text className="font-mono text-title-md text-expense">
                {formatCurrency(-monthExpense)}
              </Text>
            </View>
          </View>
        </Card>

        <View className="flex-1 items-center justify-center gap-2 px-4">
          <Text className="text-center font-capriola text-body text-on-surface-variant dark:text-on-surface-variant-dk">
            Aún no hay movimientos en este mes.
          </Text>
          <Text className="text-center font-capriola text-body-md text-outline dark:text-outline-dk">
            ¡Toca el botón para anotar el primero!
          </Text>
        </View>

        <View className="gap-3 pb-4">
          <Button label="Agregar movimiento" onPress={() => router.push('/nuevo')} />
          <Button label="Cerrar sesión" variant="ghost" onPress={handleSignOut} />
        </View>
      </View>
    </SafeAreaView>
  );
}

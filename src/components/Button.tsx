import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { useAppPalette } from '@/lib/theme';

type ButtonVariant = 'primary' | 'ghost';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
};

/**
 * Botón tipo sticker de Cinnamony: relleno pastel debajo del botón real
 * (`0 4px 0` sólido) y píldora completa.
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
}: ButtonProps) {
  const palette = useAppPalette();
  const isDisabled = disabled || loading;

  if (variant === 'ghost') {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        className={`items-center rounded-full border-2 border-outline-variant px-6 py-3 dark:border-outline-variant-dk ${
          isDisabled ? 'opacity-50' : 'active:opacity-70'
        } ${className}`}
      >
        <Text className="font-capriola text-label text-on-surface dark:text-on-surface-dk">
          {label}
        </Text>
      </Pressable>
    );
  }

  return (
    <View
      className={`rounded-full bg-sky-pastel pb-1 dark:bg-surface-high-dk ${
        isDisabled ? 'opacity-50' : ''
      } ${className}`}
    >
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        className={`flex-row items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 dark:bg-primary-dk ${
          isDisabled ? '' : 'active:opacity-90'
        }`}
      >
        {loading ? (
          <ActivityIndicator color={palette.onPrimary} size="small" />
        ) : (
          <Text className="font-capriola text-label text-on-primary dark:text-on-primary-dk">
            {label}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

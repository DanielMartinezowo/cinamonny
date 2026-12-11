import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { useAppPalette } from '@/lib/theme';

type ButtonVariant = 'primary' | 'ghost' | 'icon';

type ButtonProps = {
  /** Texto del botón. En `variant="icon"` se usa como nombre accesible. */
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  /** Icono opcional (`<Icon ... />`) que acompaña al texto. */
  children?: ReactNode;
};

/**
 * Botón tipo sticker de Cinnamony: relleno pastel debajo del botón real
 * (`0 4px 0` sólido) y píldora completa.
 *
 * `variant="icon"` es el botón solo-icono: recibe el `Icon` como children y
 * usa `label` como nombre accesible.
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
  children,
}: ButtonProps) {
  const palette = useAppPalette();
  const isDisabled = disabled || loading;

  if (variant === 'icon') {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={label}
        hitSlop={8}
        className={`items-center justify-center rounded-full p-2 ${
          isDisabled ? 'opacity-50' : 'active:opacity-60'
        } ${className}`}
      >
        {children}
      </Pressable>
    );
  }

  if (variant === 'ghost') {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        className={`flex-row items-center justify-center gap-2 rounded-full border-2 border-outline-variant px-6 py-3 dark:border-outline-variant-dk ${
          isDisabled ? 'opacity-50' : 'active:opacity-70'
        } ${className}`}
      >
        {children}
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
          <>
            {children}
            <Text className="font-capriola text-label text-on-primary dark:text-on-primary-dk">
              {label}
            </Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

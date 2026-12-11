import { useState } from 'react';
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native';

import { useAppPalette } from '@/lib/theme';

type InputStatus = 'default' | 'valid' | 'invalid';

type InputProps = TextInputProps & {
  label: string;
  error?: string;
  /** Estado visual del campo. Un `error` siempre tiene prioridad. */
  status?: InputStatus;
  /** Texto de apoyo debajo del campo; desaparece si hay error. */
  hint?: string;
};

const borderByStatus: Record<InputStatus, string> = {
  default: 'border-sky-pastel dark:border-outline-variant-dk',
  valid: 'border-income',
  invalid: 'border-error dark:border-error-dk',
};

/**
 * Único campo de texto de la app (ver contrato de UI).
 * Si es de contraseña, incluye el botón Ver/Ocultar sin iconos.
 */
export function Input({
  label,
  error,
  status = 'default',
  hint,
  secureTextEntry,
  className,
  ...inputProps
}: InputProps) {
  const palette = useAppPalette();
  const [isHidden, setIsHidden] = useState(true);
  const visualStatus: InputStatus = error ? 'invalid' : status;

  return (
    <View className="gap-1.5">
      <Text className="font-capriola text-label-md text-on-surface-variant dark:text-on-surface-variant-dk">
        {label}
      </Text>

      <View
        className={`flex-row items-center rounded-md border-2 bg-surface-low px-4 dark:bg-surface-container-dk ${borderByStatus[visualStatus]}`}
      >
        <TextInput
          placeholderTextColor={palette.outline}
          secureTextEntry={secureTextEntry ? isHidden : false}
          className={`flex-1 py-3 font-capriola text-body text-on-surface dark:text-on-surface-dk ${
            className ?? ''
          }`}
          {...inputProps}
        />

        {secureTextEntry ? (
          <Pressable
            onPress={() => setIsHidden((hidden) => !hidden)}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Mostrar contraseña' : 'Ocultar contraseña'}
            hitSlop={8}
            className="py-2 pl-3"
          >
            <Text className="font-capriola text-label-md text-primary dark:text-primary-dk">
              {isHidden ? 'Ver' : 'Ocultar'}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text
          accessibilityLiveRegion="polite"
          className="font-capriola text-label-md text-error dark:text-error-dk"
        >
          {error}
        </Text>
      ) : hint ? (
        <Text className="font-capriola text-label-sm text-outline dark:text-outline-dk">{hint}</Text>
      ) : null}
    </View>
  );
}

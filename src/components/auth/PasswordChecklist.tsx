import { Text, View } from 'react-native';

type PasswordChecklistProps = {
  password: string;
};

type PasswordRule = {
  label: string;
  isValid: (password: string) => boolean;
};

const rules: PasswordRule[] = [
  { label: 'Al menos 8 caracteres', isValid: (value) => value.length >= 8 },
  { label: 'Una mayúscula', isValid: (value) => /[A-Z]/.test(value) },
  { label: 'Un número', isValid: (value) => /[0-9]/.test(value) },
  { label: 'Un símbolo (! ? #)', isValid: (value) => /[^A-Za-z0-9]/.test(value) },
];

/**
 * Lista viva de requisitos de contraseña.
 * Única responsabilidad: mostrar qué falta y qué ya se cumple.
 */
export function PasswordChecklist({ password }: PasswordChecklistProps) {
  return (
    <View className="gap-1">
      {rules.map((rule) => {
        const met = rule.isValid(password);

        return (
          <View
            key={rule.label}
            accessible
            accessibilityLabel={`${rule.label}: ${met ? 'cumplido' : 'pendiente'}`}
            className="flex-row items-center gap-2"
          >
            <Text
              className={`font-mono text-mono-md ${
                met ? 'text-income' : 'text-outline dark:text-outline-dk'
              }`}
            >
              {met ? '✓' : '○'}
            </Text>
            <Text
              className={`font-capriola text-label-sm ${
                met ? 'text-income' : 'text-outline dark:text-outline-dk'
              }`}
            >
              {rule.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

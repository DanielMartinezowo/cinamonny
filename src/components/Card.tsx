import type { ReactNode } from 'react';
import { View } from 'react-native';

type CardProps = {
  children: ReactNode;
  className?: string;
};

/** Tarjeta mullida: borde cartoon de 2px, esquinas de 24px y capa tonal. */
export function Card({ children, className = '' }: CardProps) {
  return (
    <View
      className={`rounded-xl border-2 border-sky-pastel bg-surface-lowest p-5 dark:border-outline-variant-dk dark:bg-surface-low-dk ${className}`}
    >
      {children}
    </View>
  );
}

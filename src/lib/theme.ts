import { useColorScheme } from 'nativewind';

/**
 * Paleta en TypeScript para los lugares donde no se puede usar `className`
 * (StatusBar, contentStyle de los navegadores, iconos, colores de ActivityIndicator).
 *
 * Para estilos, usa las clases de Tailwind y el prefijo `dark:`
 * (ej. `bg-background dark:bg-background-dk`).
 */
export const palettes = {
  light: {
    background: '#F7F9FF',
    surface: '#F7F9FF',
    surfaceLowest: '#FFFFFF',
    surfaceLow: '#EEF4FF',
    surfaceContainer: '#E4EFFF',
    onSurface: '#101D2A',
    onSurfaceVariant: '#3F484E',
    outline: '#6F787F',
    outlineVariant: '#BEC8CF',
    primary: '#006688',
    onPrimary: '#FFFFFF',
    skyPastel: '#C2E8FF',
    income: '#1D7A4C',
    expense: '#C64A6D',
    error: '#BA1A1A',
  },
  dark: {
    background: '#071421',
    surface: '#071421',
    surfaceLowest: '#030F1C',
    surfaceLow: '#101D2A',
    surfaceContainer: '#14212E',
    onSurface: '#D6E4F6',
    onSurfaceVariant: '#BEC8CF',
    outline: '#889299',
    outlineVariant: '#3F484E',
    primary: '#7ED3FF',
    onPrimary: '#003548',
    skyPastel: '#5CB8E4',
    income: '#1D7A4C',
    expense: '#C64A6D',
    error: '#FFB4AB',
  },
};

export type Palette = (typeof palettes)['light'];

export type AppScheme = 'light' | 'dark';

export function useAppScheme(): AppScheme {
  const { colorScheme } = useColorScheme();
  return colorScheme === 'dark' ? 'dark' : 'light';
}

export function useAppPalette(): Palette {
  return palettes[useAppScheme()];
}

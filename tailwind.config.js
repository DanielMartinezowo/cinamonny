/**
 * Tokens de Cinnamony (sistema de diseño) mapeados a Tailwind/NativeWind.
 *
 * Convención de tema: los tokens tienen el valor del tema claro. La paleta
 * oscura expone los mismos nombres con el sufijo `-dk` para usarse con el
 * prefijo `dark:` (ej. `bg-background dark:bg-background-dk`).
 */

const light = {
  primary: '#006688',
  'on-primary': '#FFFFFF',
  'primary-container': '#5CB8E4',
  'on-primary-container': '#004760',
  secondary: '#964261',
  'on-secondary': '#FFFFFF',
  'secondary-container': '#FE97B9',
  'on-secondary-container': '#792B4A',
  tertiary: '#7A5818',
  'on-tertiary': '#FFFFFF',
  'tertiary-container': '#D2A760',
  'on-tertiary-container': '#593C00',
  error: '#BA1A1A',
  'on-error': '#FFFFFF',
  'error-container': '#FFDAD6',
  'on-error-container': '#93000A',
  background: '#F7F9FF',
  'on-background': '#101D2A',
  surface: '#F7F9FF',
  'surface-dim': '#CEDBED',
  'surface-bright': '#F7F9FF',
  'surface-lowest': '#FFFFFF',
  'surface-low': '#EEF4FF',
  'surface-container': '#E4EFFF',
  'surface-high': '#DCE9FC',
  'surface-highest': '#D6E4F6',
  'on-surface': '#101D2A',
  'surface-variant': '#DAE4EB',
  'on-surface-variant': '#3F484E',
  outline: '#6F787F',
  'outline-variant': '#BEC8CF',
  'inverse-surface': '#25313F',
  'inverse-on-surface': '#E9F1FF',
  'inverse-primary': '#77D1FE',
};

const dark = {
  primary: '#7ED3FF',
  'on-primary': '#003548',
  'primary-container': '#5CB8E4',
  'on-primary-container': '#004760',
  secondary: '#FFB0C9',
  'on-secondary': '#5C1333',
  'secondary-container': '#7C2D4C',
  'on-secondary-container': '#FF9ABC',
  tertiary: '#F0C278',
  'on-tertiary': '#422C00',
  'tertiary-container': '#D2A760',
  'on-tertiary-container': '#593C00',
  error: '#FFB4AB',
  'on-error': '#690005',
  'error-container': '#93000A',
  'on-error-container': '#FFDAD6',
  background: '#071421',
  'on-background': '#D6E4F6',
  surface: '#071421',
  'surface-dim': '#071421',
  'surface-bright': '#2E3A48',
  'surface-lowest': '#030F1C',
  'surface-low': '#101D2A',
  'surface-container': '#14212E',
  'surface-high': '#1E2B39',
  'surface-highest': '#293644',
  'on-surface': '#D6E4F6',
  'surface-variant': '#3F484E',
  'on-surface-variant': '#BEC8CF',
  outline: '#889299',
  'outline-variant': '#3F484E',
  'inverse-surface': '#D6E4F6',
  'inverse-on-surface': '#25313F',
  'inverse-primary': '#006688',
};

/** Colores de marca que no cambian entre temas. */
const brand = {
  income: '#1D7A4C',
  'on-income': '#FFFFFF',
  'income-container': '#D3F4E1',
  'on-income-container': '#0F4E2E',
  expense: '#C64A6D',
  'on-expense': '#FFFFFF',
  'expense-container': '#FFE1EA',
  'on-expense-container': '#7A1F3B',
  'sky-cloud': '#E2F3FF',
  'sky-pastel': '#C2E8FF',
  'blush-pink': '#FFD9E2',
  'butter-cream': '#FFEED9',
};

const colors = { ...brand, ...light };
for (const [name, value] of Object.entries(dark)) {
  colors[`${name}-dk`] = value;
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'media',
  theme: {
    extend: {
      colors,
      fontFamily: {
        // Boogaloo: titulares y montos principales.
        boogaloo: ['Boogaloo_400Regular'],
        // Capriola: cuerpo, etiquetas y listas.
        capriola: ['Capriola_400Regular'],
        // Space Mono: referencias numéricas alineadas.
        mono: ['SpaceMono_400Regular'],
        'mono-bold': ['SpaceMono_700Bold'],
      },
      fontSize: {
        display: ['32px', { lineHeight: '36px', letterSpacing: '-0.25px' }],
        headline: ['28px', { lineHeight: '34px' }],
        'headline-md': ['24px', { lineHeight: '30px' }],
        title: ['18px', { lineHeight: '24px' }],
        'title-md': ['16px', { lineHeight: '22px', letterSpacing: '0.1px' }],
        body: ['15px', { lineHeight: '22px', letterSpacing: '0.15px' }],
        'body-md': ['13px', { lineHeight: '19px', letterSpacing: '0.2px' }],
        label: ['14px', { lineHeight: '20px', letterSpacing: '0.1px' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.25px' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.3px' }],
        'mono-md': ['13px', { lineHeight: '18px' }],
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '16px',
        lg: '20px',
        xl: '24px',
        full: '9999px',
      },
      spacing: {
        section: '28px',
        page: '20px',
      },
    },
  },
  plugins: [],
};

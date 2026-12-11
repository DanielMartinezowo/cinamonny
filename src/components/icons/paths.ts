/**
 * Geometría de los iconos de la app.
 *
 * Rejilla 24×24 con trazo (estilo outline). Los paths están adaptados de
 * Lucide Icons — https://lucide.dev — licencia ISC.
 *
 * Este archivo es el ÚNICO punto a tocar para cambiar el estilo de los iconos
 * o agregar uno nuevo: las pantallas usan las claves semánticas de `IconName`
 * a través de `Icon`, nunca los nombres de una librería.
 */

export type IconShape =
  | { type: 'path'; d: string; fill?: 'currentColor' }
  | { type: 'circle'; cx: number; cy: number; r: number; fill?: 'currentColor' }
  | {
      type: 'rect';
      x: number;
      y: number;
      width: number;
      height: number;
      rx?: number;
      fill?: 'currentColor';
    }
  | {
      type: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      fill?: 'currentColor';
    };

/**
 * Claves semánticas: no dependen de la librería ni de la fuente.
 * Las categorías de la base de datos guardan estas mismas claves.
 */
export const iconShapes = {
  // --- Categorías ---
  food: [
    { type: 'path', d: 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2' },
    { type: 'path', d: 'M7 2v20' },
    { type: 'path', d: 'M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7' },
  ],
  transport: [
    {
      type: 'path',
      d: 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2',
    },
    { type: 'circle', cx: 7, cy: 17, r: 2 },
    { type: 'path', d: 'M9 17h6' },
    { type: 'circle', cx: 17, cy: 17, r: 2 },
  ],
  home: [
    { type: 'path', d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' },
    {
      type: 'path',
      d: 'M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    },
  ],
  fun: [
    { type: 'line', x1: 6, y1: 11, x2: 10, y2: 11 },
    { type: 'line', x1: 8, y1: 9, x2: 8, y2: 13 },
    { type: 'line', x1: 15, y1: 12, x2: 15.01, y2: 12 },
    { type: 'line', x1: 18, y1: 10, x2: 18.01, y2: 10 },
    {
      type: 'path',
      d: 'M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5',
    },
  ],
  salary: [
    { type: 'rect', x: 2, y: 6, width: 20, height: 12, rx: 2 },
    { type: 'circle', cx: 12, cy: 12, r: 2 },
    { type: 'path', d: 'M6 12h.01M18 12h.01' },
  ],
  other: [
    {
      type: 'path',
      d: 'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1',
    },
    { type: 'path', d: 'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4' },
  ],
  tag: [
    {
      type: 'path',
      d: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z',
    },
    { type: 'circle', cx: 7.5, cy: 7.5, r: 0.5, fill: 'currentColor' },
  ],

  // --- UI ---
  eye: [
    {
      type: 'path',
      d: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0',
    },
    { type: 'circle', cx: 12, cy: 12, r: 3 },
  ],
  'eye-off': [
    {
      type: 'path',
      d: 'M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49',
    },
    { type: 'path', d: 'M14.084 14.158a3 3 0 0 1-4.242-4.242' },
    {
      type: 'path',
      d: 'M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143',
    },
    { type: 'path', d: 'm2 2 20 20' },
  ],
  plus: [
    { type: 'path', d: 'M5 12h14' },
    { type: 'path', d: 'M12 5v14' },
  ],
  trash: [
    { type: 'path', d: 'M10 11v6' },
    { type: 'path', d: 'M14 11v6' },
    { type: 'path', d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' },
    { type: 'path', d: 'M3 6h18' },
    { type: 'path', d: 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' },
  ],
  'chevron-left': [{ type: 'path', d: 'm15 18-6-6 6-6' }],
  'chevron-right': [{ type: 'path', d: 'm9 18 6-6-6-6' }],
  refresh: [
    { type: 'path', d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' },
    { type: 'path', d: 'M21 3v5h-5' },
    { type: 'path', d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' },
    { type: 'path', d: 'M8 16H3v5' },
  ],
  check: [{ type: 'path', d: 'M20 6 9 17l-5-5' }],
  close: [
    { type: 'path', d: 'M18 6 6 18' },
    { type: 'path', d: 'm6 6 12 12' },
  ],
} satisfies Record<string, IconShape[]>;

export type IconName = keyof typeof iconShapes;

/** Convierte el valor de `categories.icon` (string) en una clave válida. */
export function toIconName(value: string): IconName {
  return Object.prototype.hasOwnProperty.call(iconShapes, value) ? (value as IconName) : 'tag';
}

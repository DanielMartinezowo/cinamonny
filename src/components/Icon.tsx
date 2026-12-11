import { Circle, Line, Path, Rect, Svg } from 'react-native-svg';

import { iconShapes, type IconName, type IconShape } from '@/components/icons/paths';
import { useAppPalette } from '@/lib/theme';

type IconProps = {
  name: IconName;
  size?: number;
  /** Color del trazo. Por defecto, el texto secundario del tema actual. */
  color?: string;
  strokeWidth?: number;
  /** Si se omite, el icono se marca como decorativo para lectores de pantalla. */
  accessibilityLabel?: string;
};

/**
 * Primitiva única de iconos (ver contrato de UI).
 * Las pantallas nunca importan `react-native-svg` ni una librería de iconos:
 * solo usan claves semánticas. Cambiar el estilo = editar `icons/paths.ts`.
 *
 * Para valores que vienen de la base de datos (`categories.icon`, string),
 * normalízalos con `toIconName(...)` antes de pasarlos.
 */
export function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 2,
  accessibilityLabel,
}: IconProps) {
  const palette = useAppPalette();
  const stroke = color ?? palette.onSurfaceVariant;
  const isDecorative = accessibilityLabel === undefined;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessible={!isDecorative}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={isDecorative}
      importantForAccessibility={isDecorative ? 'no-hide-descendants' : 'auto'}
    >
      {iconShapes[name].map((shape, index) => renderShape(shape, index, stroke, strokeWidth))}
    </Svg>
  );
}

function renderShape(shape: IconShape, key: number, stroke: string, strokeWidth: number) {
  const common = {
    stroke,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: shape.fill === 'currentColor' ? stroke : 'none',
  };

  switch (shape.type) {
    case 'path':
      return <Path key={key} d={shape.d} {...common} />;
    case 'circle':
      return <Circle key={key} cx={shape.cx} cy={shape.cy} r={shape.r} {...common} />;
    case 'rect':
      return (
        <Rect
          key={key}
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          rx={shape.rx}
          {...common}
        />
      );
    case 'line':
      return (
        <Line
          key={key}
          x1={shape.x1}
          y1={shape.y1}
          x2={shape.x2}
          y2={shape.y2}
          {...common}
        />
      );
    default:
      return null;
  }
}

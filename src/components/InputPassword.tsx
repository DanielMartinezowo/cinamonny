import { useState, type ComponentProps } from 'react';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Input } from '@/components/Input';
import { useAppPalette } from '@/lib/theme';

type InputPasswordProps = Omit<ComponentProps<typeof Input>, 'secureTextEntry' | 'rightAccessory'>;

/**
 * Campo de contraseña: `Input` + botón Ver/Ocultar.
 * El estado de visibilidad vive aquí, no en el `Input` genérico.
 */
export function InputPassword(props: InputPasswordProps) {
  const palette = useAppPalette();
  const [isHidden, setIsHidden] = useState(true);

  return (
    <Input
      {...props}
      secureTextEntry={isHidden}
      rightAccessory={
        <Button
          variant="icon"
          label={isHidden ? 'Mostrar contraseña' : 'Ocultar contraseña'}
          onPress={() => setIsHidden((hidden) => !hidden)}
          className="ml-1"
        >
          <Icon name={isHidden ? 'eye' : 'eye-off'} color={palette.primary} />
        </Button>
      }
    />
  );
}

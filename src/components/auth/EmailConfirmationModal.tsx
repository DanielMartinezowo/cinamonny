import { Modal, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

type EmailConfirmationModalProps = {
  visible: boolean;
  email: string;
  onClose: () => void;
};

/** Modal informativo post-registro. Única responsabilidad: avisar de la confirmación. */
export function EmailConfirmationModal({ visible, email, onClose }: EmailConfirmationModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-black/40 px-page">
        <Card className="w-full gap-4">
          <Text className="font-boogaloo text-headline-md text-on-surface dark:text-on-surface-dk">
            Revisa tu correo
          </Text>
          <Text className="font-capriola text-body-md text-on-surface-variant dark:text-on-surface-variant-dk">
            Te enviamos un enlace de confirmación a{' '}
            <Text className="font-capriola text-primary dark:text-primary-dk">{email}</Text>. Confirma
            tu cuenta y luego inicia sesión.
          </Text>
          <Button label="Entendido" onPress={onClose} />
        </Card>
      </View>
    </Modal>
  );
}

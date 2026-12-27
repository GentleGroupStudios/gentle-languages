import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';

import { AirmailStripe } from '@/components/brand/Paper';
import { useTheme } from '@/design/theme';
import { Button, type ButtonVariant } from './Button';
import { Text } from './Text';

interface DialogAction {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
}

interface DialogProps {
  visible: boolean;
  title: string;
  message?: string;
  onDismiss: () => void;
  actions: DialogAction[];
  children?: ReactNode;
}

/** Accessible modal dialog (focus is trapped by the platform Modal; Escape / back button dismisses). */
export function Dialog({ visible, title, message, onDismiss, actions, children }: DialogProps) {
  const { colors, radius, elevation } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss} statusBarTranslucent>
      <Pressable style={{ flex: 1, backgroundColor: colors.overlay, justifyContent: 'center', padding: 24 }} onPress={onDismiss} accessibilityLabel={title} accessible={false}>
        <Pressable
          onPress={() => {}}
          accessibilityViewIsModal
          accessibilityRole="alert"
          style={[{ backgroundColor: colors.surface, borderRadius: radius.sheet, padding: 24, paddingTop: 30, gap: 16, width: '100%', maxWidth: 460, alignSelf: 'center', maxHeight: '85%', overflow: 'hidden' }, elevation.high]}>
          <AirmailStripe height={6} style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />
          <Text variant="heading" accessibilityRole="header">{title}</Text>
          <ScrollView style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 12 }}>
            {message ? <Text color="textMuted">{message}</Text> : null}
            {children}
          </ScrollView>
          <View style={{ gap: 10 }}>
            {actions.map((a) => (
              <Button key={a.label} label={a.label} onPress={a.onPress} variant={a.variant ?? 'primary'} loading={a.loading} disabled={a.disabled} fullWidth />
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

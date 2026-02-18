import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { BigButton } from './BigButton';
import { colors, sizes, fontWeights } from '../../constants/theme';

interface TimeUpOverlayProps {
  visible: boolean;
  onParentGate: () => void;
  onClose: () => void;
}

export const TimeUpOverlay: React.FC<TimeUpOverlayProps> = ({
  visible,
  onParentGate,
  onClose,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.icon}>⏰</Text>
          <Text style={styles.title}>Time to rest your eyes!</Text>
          <Text style={styles.subtitle}>You've been playing for a while.</Text>

          <BigButton
            title="Continue Playing"
            onPress={onParentGate}
            color={colors.primary}
            style={styles.button}
          />

          <BigButton
            title="Close App"
            onPress={onClose}
            color={colors.gray}
            style={styles.button}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    backgroundColor: colors.white,
    borderRadius: sizes.radiusXL,
    padding: sizes.paddingXL,
    alignItems: 'center',
    width: '80%',
    maxWidth: 400,
  },
  icon: {
    fontSize: sizes.fontXXL * 2,
    marginBottom: sizes.paddingL,
  },
  title: {
    fontSize: sizes.fontXL,
    fontWeight: fontWeights.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: sizes.paddingM,
  },
  subtitle: {
    fontSize: sizes.fontM,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: sizes.paddingXL,
  },
  button: {
    width: '100%',
    marginBottom: sizes.paddingM,
  },
});

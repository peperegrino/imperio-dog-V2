
import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { subscribeDialogs, closeDialog } from '../../utils/alert';

export default function AppDialog() {
  const [dialog, setDialog] = useState(null);

  useEffect(() => subscribeDialogs(setDialog), []);

  if (!dialog) return null;

  return (
    <Modal transparent visible animationType="fade"
      onRequestClose={() => closeDialog(false)}>
      <View style={styles.overlay}>
        <View style={styles.panel} accessibilityViewIsModal>
          <ScrollView bounces={false} contentContainerStyle={styles.content}>
            <View style={styles.icon}>
              <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
                <Circle cx={12} cy={12} r={9} stroke={colors.primary} strokeWidth={1.7} />
                <Path d="M12 11v5M12 7.5v.5" stroke={colors.primary} strokeWidth={2} strokeLinecap="round" />
              </Svg>
            </View>
            <Text accessibilityRole="header" style={styles.title}>{dialog.title}</Text>
            {dialog.message ? <Text style={styles.message}>{dialog.message}</Text> : null}

            <View style={styles.actions}>
              {dialog.confirm && (
                <Pressable accessibilityRole="button"
                  style={styles.cancel} onPress={() => closeDialog(false)}>
                  <Text style={styles.cancelText}>Cancelar</Text>
                </Pressable>
              )}
              <Pressable accessibilityRole="button"
                style={styles.confirm} onPress={() => closeDialog(true)}>
                <Text style={styles.confirmText}>{dialog.confirmLabel}</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26,28,28,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  panel: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '90%',
    borderRadius: 24,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  content: {
    padding: 24,
  },
  icon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0E1E2',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 18,
  },
  title: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: 18,
    textAlign: 'center',
  },
  message: {
    color: colors.textMuted,
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 24,
  },
  cancel: {
    flexGrow: 1,
    flexBasis: 100,
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  confirm: {
    flexGrow: 1,
    flexBasis: 100,
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  cancelText: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
    fontSize: 14,
    textAlign: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontFamily: typography.fontFamily.semibold,
    fontSize: 14,
    textAlign: 'center',
  },
});

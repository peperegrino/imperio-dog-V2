import { View, Text, Pressable, StyleSheet } from 'react-native';
import useResponsive from '../../hooks/useResponsive';
import { SvgXml } from 'react-native-svg';

const profileIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2z"/></svg>';

const backIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#722F37" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7M5 12h14"/></svg>';

export function HeaderProfileButton({ onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Abrir perfil"
      hitSlop={4}
      onPress={onPress}
      style={styles.profile}
    >
      <SvgXml xml={profileIcon} width={20} height={20} />
    </Pressable>
  );
}

export default function ScreenHeader({
  title,
  onBack,
  onProfile,
  leading,
  actions,
}) {
  const { isDesktop } = useResponsive();
  return (
    <View style={[styles.header, !isDesktop && styles.compactHeader]}>
      {leading}
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          hitSlop={4}
          onPress={onBack}
          style={styles.back}
        >
          <SvgXml xml={backIcon} width={20} height={20} />
        </Pressable>
      )}
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <View style={styles.actions}>
        {actions}
        {onProfile && (
          <HeaderProfileButton onPress={onProfile} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 64,
    paddingVertical: 8,
    width: '100%',
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FAF8F5',
    borderBottomWidth: 1,
    borderBottomColor: '#E8DED5',
  },
  compactHeader: { minHeight: 56, paddingHorizontal: 12, gap: 8 },
  title: {
    flex: 1,
    minWidth: 0,
    fontSize: 18,
    lineHeight: 26,
    color: '#722F37',
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  back: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#722F37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});

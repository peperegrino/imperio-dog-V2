import textStyles from '../../theme/textStyles';
import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FAF8F5' },
  content: { flex: 1, alignSelf: 'center', justifyContent: 'center', width: '100%', maxWidth: 390, paddingHorizontal: 24 },
  iconWrap: { width: 88, height: 88, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginBottom: 25, borderRadius: 44, backgroundColor: '#F3E9DF', borderWidth: 1, borderColor: '#E8D8C8' },
  icon: { color: colors.primary, fontSize: 44, fontWeight: '700' },
  eyebrow: {
    ...textStyles.label,
    color: '#B58C63',
    letterSpacing: 1.1,
    textAlign: 'center'
  },
  title: {
    ...textStyles.pageTitle,
    marginTop: 10,
    color: '#332522',
    textAlign: 'center'
  },
  description: {
    ...textStyles.body,
    marginTop: 10,
    color: '#776C67',
    textAlign: 'center'
  },
  infoCard: { marginTop: 28, padding: 18, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#EEE8E1', borderRadius: 16 },
  infoTitle: {
    ...textStyles.cardTitle,
    color: '#332522'
  },
  infoText: {
    ...textStyles.body,
    marginTop: 6,
    color: '#776C67'
  },
  primaryButton: { minHeight: 52, alignItems: 'center', justifyContent: 'center', marginTop: 20, backgroundColor: colors.primary, borderRadius: 14 },
  primaryText: {
    ...textStyles.button,
    color: '#FFFFFF'
  },
  footer: {
    ...textStyles.caption,
    marginTop: 22,
    color: '#8A817D',
    textAlign: 'center'
  },
});

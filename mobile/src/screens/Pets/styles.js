import textStyles from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: undefined,
    minHeight: 80,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8DED5',
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  backMark: { color: colors.primary, fontSize: 24, lineHeight: 36 },
  headerTitle: {
    color: '#722F37',
    fontSize: 18,
    lineHeight: 26,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    textAlign: 'left',
    flex: 1,
    minWidth: 0,
    marginLeft: 16,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 100,
  },
  intro: {
    marginBottom: 18,
  },
  eyebrow: {
    ...textStyles.label,
    color: colors.brown,
    letterSpacing: 1
  },
  title: {
    ...textStyles.pageTitle,
    marginTop: 5,
    color: colors.textMuted
  },
  description: {
    ...textStyles.body,
    marginTop: 5,
    color: colors.textGray
  },
  emptyCard: {
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 30,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#F0ECE7',
    borderRadius: 18,
  },
  pawBadge: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBF6EF',
    borderRadius: 29,
  },
  paw: {
    ...textStyles.pageTitle,
    color: colors.brown
  },
  emptyTitle: {
    ...textStyles.cardTitle,
    marginTop: 16,
    color: colors.textMuted
  },
  emptyDescription: {
    ...textStyles.body,
    marginTop: 8,
    color: colors.textGray,
    textAlign: 'center'
  },
  addButton: {
    minHeight: 46,
    minWidth: 190,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 13,
  },
  addButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  pressed: {
    opacity: 0.85,
  },
});

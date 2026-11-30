import textStyles from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoiding: {
    flex: 1,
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
  headerButton: {
    width: 36,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
    paddingTop: 16,
    paddingBottom: 30,
  },
  progressTrack: {
    position: 'relative',
    height: 4,
    marginHorizontal: 2,
    marginBottom: 16,
    borderRadius: 4,
    backgroundColor: '#E9E5E1',
  },
  progressFill: {
    width: '24%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  progressDot: {
    position: 'absolute',
    top: -3,
    left: '24%',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.background,
  },
  card: {
    width: '100%',
    padding: 18,
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.logoCardBorder,
  },
  introCard: {
    alignItems: 'center',
    marginBottom: 14,
    paddingTop: 18,
    paddingBottom: 19,
  },
  logo: {
    width: 54,
    height: 54,
    marginBottom: 10,
  },
  pageTitle: {
    ...textStyles.pageTitle,
    color: colors.textDark,
    textAlign: 'center'
  },
  introDescription: {
    ...textStyles.body,
    maxWidth: 360,
    marginTop: 7,
    color: colors.textMuted,
    textAlign: 'center'
  },
  formCard: {
    marginBottom: 14,
    paddingTop: 16,
    paddingBottom: 18,
  },
  cardHeading: {
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingIcon: {
    width: 30,
    height: 30,
    marginRight: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: '#F7F1EB',
  },
  cardTitle: {
    ...textStyles.cardTitle,
    flex: 1,
    color: colors.textDark
  },
  titularBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: '#F5EEE6',
  },
  titularText: {
    ...textStyles.label,
    color: colors.brown
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginTop: 13,
    marginBottom: 16,
    backgroundColor: colors.logoCardBorder,
  },
  field: {
    width: '100%',
    marginBottom: 15,
  },
  lastField: {
    marginBottom: 0,
  },
  fieldLabel: {
    ...textStyles.label,
    marginBottom: 7,
    color: colors.textMuted
  },
  inputWrap: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: radius.md,
    backgroundColor: colors.inputBg,
  },
  inputWrapError: {
    borderColor: colors.primary,
  },
  fieldIcon: {
    width: 39,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    ...textStyles.body,
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 13,
    paddingVertical: 9,
    color: colors.textDark
  },
  inputWithIcon: {
    paddingLeft: 0,
  },
  fieldError: {
    ...textStyles.caption,
    marginTop: 4,
    color: colors.primary
  },
  petCard: {
    paddingBottom: 18,
  },
  petProfile: {
    minHeight: 76,
    marginBottom: 17,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: '#FAF6F1',
  },
  petIllustration: {
    width: 52,
    height: 52,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.surface,
  },
  petProfileText: {
    flex: 1,
  },
  petProfileTitle: {
    ...textStyles.cardTitle,
    color: colors.textDark
  },
  petProfileDescription: {
    ...textStyles.body,
    marginTop: 3,
    color: colors.textMuted
  },
  submitButton: {
    minHeight: 52,
    marginTop: 2,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  submitPressed: {
    opacity: 0.88,
  },
  submitLabel: {
    ...textStyles.label,
    marginRight: 10,
    color: colors.white
  },
  submitNotice: {
    ...textStyles.caption,
    marginTop: 9,
    paddingHorizontal: 4,
    color: colors.brown,
    textAlign: 'center'
  },
  cancelButton: {
    minHeight: 44,
    marginTop: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelLabel: {
    ...textStyles.label,
    color: colors.textMuted
  },
});

import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const useStyles = createResponsiveStyles((textStyles) => ({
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
  headerBack: {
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
  headerSide: {
    width: 36,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 30,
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
  formCard: {
    padding: 17,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#F0ECE7',
    borderRadius: 17,
    shadowColor: '#32251E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 17,
  },
  sectionMark: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: '#FBF6EF',
    borderRadius: 11,
  },
  sectionMarkText: {
    ...textStyles.label,
    color: colors.brown
  },
  sectionHeadingCopy: { flex: 1, minWidth: 0 },
  sectionTitle: {
    ...textStyles.sectionTitle,
    color: colors.textMuted
  },
  sectionSubtitle: {
    ...textStyles.caption,
    marginTop: 2,
    color: colors.textGray
  },
  field: {
    marginBottom: 13,
  },
  fieldLabel: {
    ...textStyles.label,
    marginBottom: 6,
    color: colors.textMuted
  },
  required: {
    color: colors.primary,
  },
  input: {
    ...textStyles.body,
    minHeight: 46,
    paddingHorizontal: 12,
    color: colors.textMuted,
    backgroundColor: '#FCFBF9',
    borderWidth: 1,
    borderColor: '#E9E1D8',
    borderRadius: 11
  },
  inputError: {
    borderColor: colors.primary,
  },
  multilineInput: {
    minHeight: 82,
    paddingTop: 12,
  },
  errorText: {
    ...textStyles.caption,
    marginTop: 4,
    color: colors.primary
  },
  choiceRow: {
    flexDirection: 'row',
    columnGap: 9,
  },
  choice: {
    minHeight: 40,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCFBF9',
    borderWidth: 1,
    borderColor: '#E9E1D8',
    borderRadius: 11,
  },
  choiceSelected: {
    backgroundColor: '#FBF6EF',
    borderColor: colors.brown,
  },
  choiceText: {
    ...textStyles.caption,
    color: colors.textGray
  },
  choiceTextSelected: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
  },
  sectionDivider: {
    height: StyleSheet.hairlineWidth,
    marginTop: 4,
    marginBottom: 18,
    backgroundColor: '#EEE8E1',
  },
  fieldHint: {
    ...textStyles.caption,
    marginTop: -7,
    marginBottom: 13,
    color: colors.textGray
  },
  apiNotice: {
    marginTop: 14,
    padding: 14,
    backgroundColor: '#FBF6EF',
    borderWidth: 1,
    borderColor: '#EFE4D5',
    borderRadius: 13,
  },
  apiNoticeTitle: {
    ...textStyles.cardTitle,
    color: colors.textMuted
  },
  apiNoticeText: {
    ...textStyles.caption,
    marginTop: 4,
    color: colors.textGray
  },
  submitButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    backgroundColor: colors.primary,
    borderRadius: 13,
  },
  submitButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  submissionMessage: {
    ...textStyles.caption,
    marginTop: 10,
    padding: 12,
    color: colors.brown,
    backgroundColor: '#FBF6EF',
    borderRadius: 11
  },
  cancelButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  cancelButtonText: {
    ...textStyles.button,
    color: colors.textGray
  },
  pressed: {
    opacity: 0.85,
  },
}));

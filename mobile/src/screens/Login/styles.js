import { createResponsiveStyles } from '../../theme/textStyles';

import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export const useStyles = createResponsiveStyles((textStyles) => ({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 252,
    backgroundColor: colors.headerOverlay,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  onboardingHeader: {
    width: '100%',
    alignItems: 'flex-start',
    paddingTop: 10,
    paddingBottom: 4,
  },
  onboardingBack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  onboardingBackText: {
    ...textStyles.label,
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
  },
  formCard: {
    width: '100%',
    marginTop: spacing.formOverlap,
    paddingTop: spacing.card,
    paddingBottom: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: 6,
  },
  emailField: {
    marginTop: spacing.lg,
    paddingTop: spacing.xxs,
  },
  passwordField: {
    marginTop: spacing.title,
  },
  optionsRow: {
    minHeight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  rememberLabel: {
    ...textStyles.label,
    marginLeft: spacing.md,
    color: colors.textGray
  },
  optionsSpacer: {
    flex: 1,
  },
  forgotPasswordPressable: {
    minHeight: 20,
    justifyContent: 'center',
  },
  forgotPassword: {
    ...textStyles.button,
    color: colors.primary
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingVertical: spacing.xl,
  },
  signupCopy: {
    ...textStyles.body,
    color: colors.textMuted
  },
  signupLink: {
    ...textStyles.body,
    color: colors.primary
  },
  submitButton: {
    marginTop: spacing.button,
  },
  loginError: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
  },
  footerSpacer: {
    flex: 1,
    minHeight: spacing.xxl,
  },
}));

import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';

export const useStyles = createResponsiveStyles((textStyles, isDesktop) => ({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 18,
    backgroundColor: colors.background,
  },
  pageContent: {
    width: '100%',
    maxWidth: 390,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: -20,
    height: undefined,
    minHeight: 80,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8DED5',
  },
  headerIconButton: {
    width: 18,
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
  profileButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
  },
  logoutButton: {
    minHeight: 32,
    justifyContent: 'center',
    marginLeft: 10,
  },
  logoutLabel: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
    fontSize: 12,
  },
  greeting: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  greetingCopy: {
    flex: 1,
    minWidth: 0,
  },
  brandEyebrow: {
    ...textStyles.label,
    color: colors.brown
  },
  greetingTitle: {
    ...textStyles.pageTitle,
    marginTop: 4,
    color: colors.textDark
  },
  clientButton: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 8,
    marginLeft: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.primary,
    borderRadius: 16,
    shadowColor: '#4D2025',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 7,
    elevation: 3,
  },
  clientButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  financialCard: {
    minHeight: 156,
    overflow: 'hidden',
    marginTop: 18,
    padding: 20,
    backgroundColor: colors.primary,
    borderRadius: 16,
    shadowColor: '#4D2025',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.13,
    shadowRadius: 12,
    elevation: 4,
  },
  financialTopRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  financialLabel: {
    flexShrink: 1,
    ...textStyles.label,
    color: '#B58C63'
  },
  financialAmount: {
    ...textStyles.hero,
    marginTop: 10,
    color: colors.white
  },
  financialChange: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  financialChangeText: {
    ...textStyles.button,
    marginLeft: 6,
    color: '#F0D9A6'
  },
  financialDecoration: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  section: {
    marginTop: 27,
  },
  sectionHeading: {
    minHeight: 28,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  sectionTitle: {
    flexShrink: 1,
    ...textStyles.sectionTitle,
    color: colors.textDark
  },
  sectionAction: {
    ...textStyles.label,
    color: colors.primary
  },
  sectionActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 7,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 11,
  },
  summaryCard: {
    width: '48.4%',
    minHeight: 120,
    padding: isDesktop ? 15 : 12,
    backgroundColor: colors.surface,
    borderColor: '#F0ECE7',
    borderWidth: 1,
    borderRadius: 14,
    shadowColor: '#32251E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },
  summaryTopRow: {
    minHeight: 28,
    gap: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    flexShrink: 1,
    ...textStyles.label,
    color: '#B58C63',
    textTransform: 'uppercase'
  },
  summaryValue: {
    ...textStyles.metric,
    marginTop: 7,
    color: colors.textDark
  },
  summaryValue_green: { color: colors.primary },
  summaryValue_gold: { color: colors.textDark },
  summaryValue_red: { color: colors.primary },
  summaryValue_brown: { color: colors.textDark },
  summaryDetail: {
    ...(isDesktop ? textStyles.body : textStyles.caption),
    marginTop: 3,
    color: colors.textMuted
  },
  summaryDetail_green: { color: '#2D5A43' },
  summaryDetail_gold: { color: '#8A6237' },
  summaryDetail_red: { color: colors.primary },
  summaryDetail_brown: { color: colors.textMuted },
  loadingState: {
    marginTop: 18,
    paddingVertical: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderColor: '#F0ECE7',
    borderWidth: 1,
  },
  loadingText: {
    ...textStyles.body,
    color: colors.textDark
  },
  errorState: {
    marginTop: 18,
    padding: 18,
    backgroundColor: '#FAF1F2',
    borderColor: '#E9CDD0',
    borderWidth: 1,
    borderRadius: 14,
  },
  errorText: {
    ...textStyles.body,
    color: colors.primary
  },
  stateButton: {
    marginTop: 14,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.primary,
    borderRadius: 10,
  },
  stateButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  emptyStateCard: {
    padding: 18,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderColor: '#F0ECE7',
    borderWidth: 1,
  },
  emptyStateTitle: {
    ...textStyles.cardTitle,
    color: colors.textDark
  },
  emptyStateText: {
    ...textStyles.body,
    marginTop: 6,
    color: colors.textMuted
  },
  quickActions: {
    flexDirection: 'row',
    columnGap: 11,
  },
  quickAction: {
    flex: 1,
    minWidth: 0,
    minHeight: 52,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 8,
    paddingHorizontal: 8,
    backgroundColor: colors.surface,
    borderColor: '#EAD9C4',
    borderWidth: 1,
    borderRadius: 12,
  },
  quickActionPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: '#4D2025',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 2,
  },
  quickActionOutlined: {
    backgroundColor: colors.surface,
  },
  quickActionLabel: {
    ...textStyles.label,
    marginTop: 0,
    color: colors.textDark,
    flexShrink: 1,
    textAlign: 'center'
  },
  quickActionPrimaryLabel: {
    color: colors.white,
  },
  goalCard: {
    minHeight: 147,
    padding: 16,
    backgroundColor: colors.surface,
    borderColor: '#F0ECE7',
    borderWidth: 1,
    borderRadius: 14,
  },
  goalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goalPercent: {
    ...textStyles.button,
    color: '#78343B'
  },
  progressTrack: {
    height: 12,
    overflow: 'hidden',
    marginTop: 10,
    backgroundColor: '#F6F0E9',
    borderRadius: 6,
  },
  progressFill: {
    width: '84.5%',
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 6,
  },
  goalValues: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  goalCurrent: {
    ...textStyles.button,
    color: colors.textDark
  },
  goalOf: {
    ...textStyles.caption,
    color: colors.textDark
  },
  goalTarget: {
    ...textStyles.caption,
    color: colors.textGray
  },
  recentList: {
    rowGap: 11,
  },
  recentCharge: {
    minHeight: 84,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: colors.surface,
    borderRadius: 14,
    shadowColor: '#32251E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },
  recentChargeMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recentChargeText: {
    flex: 1,
    minWidth: 0,
    marginLeft: 10,
    paddingRight: 5,
  },
  customerName: {
    ...textStyles.cardTitle,
    color: colors.textDark
  },
  serviceName: {
    ...(isDesktop ? textStyles.cardTitle : textStyles.body),
    marginTop: 1,
    color: colors.textMuted
  },
  chargeDate: {
    ...textStyles.caption,
    marginTop: 2,
    color: colors.textGray
  },
  recentChargeAmount: {
    width: isDesktop ? 110 : '100%',
    alignItems: isDesktop ? 'flex-end' : 'center',
    ...(isDesktop ? {} : {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      gap: 8,
      paddingTop: 8,
    }),
  },
  recentChargeCompact: { flexDirection: 'column', alignItems: 'stretch' },
  amountText: {
    ...textStyles.amount,
    color: colors.textDark
  },
  statusBadge: {
    minHeight: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: isDesktop ? 7 : 0,
    paddingHorizontal: isDesktop ? 11 : 8,
    borderWidth: 1,
    borderRadius: 14,
  },
  statusText: {
    ...textStyles.label
  },
  statusBadge_gold: { backgroundColor: '#FAF5EE', borderColor: '#EAD9C4' },
  statusBadge_green: { backgroundColor: '#F2F7F4', borderColor: '#D0E1D6' },
  statusBadge_brown: { backgroundColor: '#FAF5EE', borderColor: '#EAD9C4' },
  statusText_gold: { color: '#8A6237' },
  statusText_green: { color: '#2D5A43' },
  statusText_brown: { color: '#B58C63' },
  statusText_red: { color: colors.primary },
  statusBadge_red: { backgroundColor: '#FAF1F2', borderColor: '#E9CDD0' },
  disabledActionLabel: {
    color: colors.textDark,
  },
  disabledAction: {
    opacity: 1,
  },
  primaryAction: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    shadowColor: '#4D2025',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryActionText: {
    ...textStyles.button,
    marginLeft: 8,
    color: colors.white
  },
  bottomNavigation: {
    width: '100%',
    maxWidth: 390,
    height: 64,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 13,
    paddingTop: 5,
    backgroundColor: colors.surface,
    borderTopColor: '#EEE8E1',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  bottomTab: {
    width: '25%',
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTabLabel: {
    marginTop: 5,
    color: colors.textGray,
    fontFamily: typography.fontFamily.medium,
    fontSize: 11,
    lineHeight: 15,
  },
  bottomTabLabelActive: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
  },
}));

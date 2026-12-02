import { createResponsiveStyles } from '../../theme/textStyles';

import { colors as themeColors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const colors = {
  ...themeColors,
  primary: '#722F37',
  brown: '#B58C63',
  textMuted: '#4A1F25',
  textDark: '#332522',
  background: '#FAF8F5',
};

export const useStyles = createResponsiveStyles((textStyles, desktop) => ({
  safeArea: {
    flex: 1,
    alignSelf: 'center',
    backgroundColor: colors.background,
    maxWidth: desktop ? 1440 : 600,
    width: '100%',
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoutButton: {
    minHeight: 32,
    justifyContent: 'center',
  },
  logoutLabel: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
    fontSize: 12,
  },
  bellButton: {
    width: 28,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.white,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 96,
  },
  intro: {
    backgroundColor: '#722F37',
    borderRadius: 22,
    padding: 20,
    marginBottom: 26,
  },
  introHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
  },
  greeting: {
    ...textStyles.pageTitle,
    color: '#FFFFFF',
  },
  vipPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: '#FBF6EF',
    borderWidth: 1,
    borderColor: '#EFE4D5',
  },
  vipText: {
    ...textStyles.label,
    color: '#E8C9A3',
    letterSpacing: 1,
  },
  introDescription: {
    ...textStyles.body,
    color: '#F5E5E5',
    marginTop: 8,
    maxWidth: 440,
  },
  petCard: {
    padding: 16,
    marginBottom: 18,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE2DA',
  },
  petAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4E8D8',
  },
  petEmoji: {
    ...textStyles.pageTitle
  },
  petInitial: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: 20,
  },
  petOnlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: colors.white,
  },
  petDetails: {
    minHeight: 58,
    marginLeft: 72,
    justifyContent: 'center',
  },
  petHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  petName: {
    flexShrink: 1,
    ...textStyles.cardTitle,
    color: colors.textDark
  },
  petDescription: {
    ...textStyles.body,
    marginTop: 2,
    color: colors.textMuted
  },
  petMeta: {
    ...textStyles.caption,
    marginTop: 2,
    color: colors.textGray
  },
  petDates: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  petDatesText: {
    ...textStyles.caption,
    color: colors.textGray
  },
  petActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0ECE7',
  },
  petActionSecondary: {
    flex: 1,
    minWidth: 106,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#722F37',
  },
  petActionSecondaryText: {
    ...textStyles.button,
    color: '#FFFFFF',
  },
  petActionSoft: {
    flex: 1,
    minWidth: 104,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FBF6EF',
    borderWidth: 1,
    borderColor: '#EFE4D5',
  },
  petActionSoftText: {
    ...textStyles.label,
    color: colors.textMuted
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    ...textStyles.sectionTitle,
    color: colors.textDark
  },
  inProgressLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  brownDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.brown,
  },
  inProgressText: {
    ...textStyles.caption,
    color: colors.brown
  },
  serviceCard: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    marginBottom: 8,
    borderRadius: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#F0ECE7',
  },
  serviceIconBath: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#F8F0F3',
  },
  serviceIconFood: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#FBF5E9',
  },
  serviceEmoji: {
    ...textStyles.body,
    color: colors.brown
  },
  serviceDetails: {
    flex: 1,
  },
  serviceTitle: {
    ...textStyles.cardTitle,
    color: colors.textDark
  },
  serviceDescription: {
    ...textStyles.body,
    marginTop: 1,
    color: colors.textGray
  },
  serviceChevron: {
    ...textStyles.sectionTitle,
    marginLeft: 6,
    color: colors.brown
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: '#F4F4F4',
  },
  statusPill_neutral: {
    backgroundColor: '#F1F1F1',
  },
  statusPill_warning: {
    backgroundColor: '#FFF8E8',
    borderWidth: 1,
    borderColor: '#F2E5BA',
  },
  statusPill_success: {
    backgroundColor: '#E8F8F2',
  },
  statusPill_danger: {
    backgroundColor: '#FFF0F0',
    borderWidth: 1,
    borderColor: '#F3D0D0',
  },
  statusPill_resort: {
    backgroundColor: '#F8F0F2',
  },
  statusText: {
    ...textStyles.label,
    color: '#5E5E5E'
  },
  statusText_neutral: {
    color: '#525252',
  },
  statusText_warning: {
    color: colors.brown,
  },
  statusText_success: {
    color: '#047857',
  },
  statusText_danger: {
    color: '#A12A35',
  },
  statusText_resort: {
    color: colors.primary,
  },
  currentChargeCard: {
    padding: 14,
    marginTop: 12,
    marginBottom: 24,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#F0ECE7',
  },
  currentChargeTop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  currentChargeLabel: {
    flexDirection: 'row',
    flexShrink: 1,
    alignItems: 'center',
    gap: 6,
  },
  primaryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  currentChargeTitle: {
    ...textStyles.label,
    flexShrink: 1,
    color: colors.textMuted,
    letterSpacing: 0.2
  },
  currentChargeDivider: {
    height: 1,
    marginTop: 12,
    marginBottom: 12,
    backgroundColor: '#F3F0EC',
  },
  totalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  amountCaption: {
    ...textStyles.caption,
    color: '#6E5B58',
    marginBottom: 3,
  },
  currentAmount: {
    ...textStyles.amount,
    color: colors.textDark
  },
  pdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  pdfText: {
    ...textStyles.caption,
    color: '#525252'
  },
  currentChargeDescription: {
    ...textStyles.body,
    maxWidth: 270,
    marginTop: 4,
    color: colors.textGray
  },
  boletoButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    borderRadius: 22,
    backgroundColor: colors.primary,
  },
  boletoText: {
    ...textStyles.button,
    color: colors.white
  },
  historyHeading: {
    marginBottom: 10,
  },
  filterList: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 12,
  },
  filterPill: {
    minHeight: 30,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 13,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#EDEBE8',
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...textStyles.label,
    color: colors.textGray
  },
  filterTextActive: {
    color: colors.white,
  },
  chargeCard: {
    padding: 14,
    marginBottom: 10,
    borderRadius: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#F0ECE7',
  },
  chargeCardTop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  chargeId: {
    ...textStyles.label,
    color: colors.brown
  },
  chargeTitle: {
    ...textStyles.cardTitle,
    color: colors.textDark
  },
  chargeDescription: {
    ...textStyles.body,
    marginTop: 4,
    color: colors.textGray
  },
  chargeDivider: {
    height: 1,
    marginTop: 16,
    marginBottom: 10,
    backgroundColor: '#F3F0EC',
  },
  chargeFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  chargeAmount: {
    ...textStyles.amount,
    color: colors.textDark
  },
  chargeAction: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    borderRadius: 11,
    backgroundColor: '#FBFBFB',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  chargeActionPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chargeActionText: {
    ...textStyles.button,
    color: '#525252'
  },
  chargeActionTextPrimary: {
    color: colors.white,
    fontFamily: typography.fontFamily.semibold,
  },
  downloadMark: {
    ...textStyles.cardTitle,
    color: '#737373'
  },

  heroContent: {
    flex: 1,
    minWidth: 0,
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#85434B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCount: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#85434B',
    marginTop: 18,
  },
  heroCountText: {
    ...textStyles.label,
    color: '#FFFFFF',
  },
  petPhoto: {
    position: 'absolute',
    top: 16,
    left: 16,
  },
  sectionLink: {
    ...textStyles.label,
    color: '#722F37',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 26,
  },
  quickCard: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 16,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE2DA',
    gap: 10,
  },
  quickIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F4E8D8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    ...textStyles.label,
    color: '#332522',
    textAlign: 'center',
  },
  servicesSection: {
    marginBottom: 16,
  },
  financeEmpty: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  financeEmptyTitle: {
    ...textStyles.cardTitle,
    color: '#332522',
    textAlign: 'center',
  },
  financeEmptyText: {
    ...textStyles.caption,
    color: '#6E5B58',
    textAlign: 'center',
  },
  footerSpacer: {
    height: 12,
  },
  loadingState: {
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    ...textStyles.body,
    color: colors.textGray
  },
  errorState: {
    paddingVertical: 18,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: '#FFF8F8',
    borderWidth: 1,
    borderColor: '#F7D5D5',
  },
  errorText: {
    ...textStyles.caption,
    color: colors.primary
  },
  retryButton: {
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginTop: 12,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: colors.primary,
  },
  retryButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  emptyStateCard: {
    padding: 18,
    marginBottom: 18,
    borderRadius: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#F0ECE7',
  },
  emptyStateText: {
    ...textStyles.caption,
    color: colors.textGray
  },
}));

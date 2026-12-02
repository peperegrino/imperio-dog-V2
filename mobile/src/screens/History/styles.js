import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const useStyles = createResponsiveStyles((textStyles) => ({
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
    maxWidth: 390,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 24,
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
    color: '#332522'
  },
  description: {
    ...textStyles.body,
    marginTop: 5,
    color: colors.textGray
  },
  summaryCard: {
    marginBottom: 20,
    minHeight: 90,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#F0ECE7',
    borderRadius: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    ...textStyles.metric,
    color: colors.primary
  },
  summaryPaid: {
    color: '#2D5A43',
  },
  summaryPending: {
    color: '#8A6237',
  },
  summaryLabel: {
    ...textStyles.label,
    marginTop: 3,
    color: colors.textGray
  },
  summaryDivider: {
    width: StyleSheet.hairlineWidth,
    height: 36,
    backgroundColor: '#E9E1D8',
  },
  notice: {
    marginTop: 14,
    padding: 14,
    backgroundColor: '#FBF6EF',
    borderWidth: 1,
    borderColor: '#EFE4D5',
    borderRadius: 14,
  },
  noticeTitle: {
    ...textStyles.cardTitle,
    color: colors.textMuted
  },
  noticeText: {
    ...textStyles.caption,
    marginTop: 4,
    color: colors.textGray
  },
  filterList: {
    columnGap: 8,
    paddingVertical: 17,
  },
  filterChip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#E9E1D8',
    borderRadius: 18,
  },
  filterChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...textStyles.label,
    color: colors.textMuted
  },
  filterTextSelected: {
    color: colors.white,
    fontFamily: typography.fontFamily.semibold,
  },
  chargeCard: {
    marginBottom: 14,
    padding: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#F0ECE7',
    borderRadius: 16,
    shadowColor: '#32251E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  receiptIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBF6EF',
    borderRadius: 12,
  },
  receiptMark: {
    ...textStyles.label,
    color: colors.primary
  },
  cardHeading: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 10,
  },
  chargeTitle: {
    ...textStyles.cardTitle,
    color: colors.textMuted
  },
  chargeId: {
    ...textStyles.caption,
    marginTop: 2,
    color: colors.textGray
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 14,
  },
  statusPill_paid: {
    backgroundColor: '#F2F7F4',
  },
  statusPill_pending: {
    backgroundColor: '#FAF5EE',
  },
  statusPill_progress: {
    backgroundColor: '#F1EEFA',
  },
  statusPill_overdue: {
    backgroundColor: '#FAF1F2',
  },
  statusPill_cancelled: {
    backgroundColor: '#F1F0EF',
  },
  statusPill_neutral: {
    backgroundColor: '#F1F0EF',
  },
  statusText: {
    ...textStyles.label
  },
  statusText_paid: {
    color: '#2D5A43',
  },
  statusText_pending: {
    color: '#8A6237',
  },
  statusText_progress: {
    color: '#63518A',
  },
  statusText_overdue: {
    color: colors.primary,
  },
  statusText_cancelled: {
    color: colors.textGray,
  },
  statusText_neutral: {
    color: colors.textGray,
  },
  cardDivider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 13,
    backgroundColor: '#EEE8E1',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    ...textStyles.label,
    color: colors.textGray
  },
  detailValue: {
    flexShrink: 1,
    ...textStyles.body,
    maxWidth: '68%',
    color: colors.textMuted,
    textAlign: 'right'
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  dateValue: {
    ...textStyles.caption,
    marginTop: 3,
    color: colors.textMuted
  },
  amount: {
    ...textStyles.amount,
    color: colors.primary
  },
  emptyState: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.surface,
    borderRadius: 16,
  },
  emptyTitle: {
    ...textStyles.cardTitle,
    color: colors.textMuted
  },
  emptyDescription: {
    ...textStyles.body,
    marginTop: 5,
    color: colors.textGray,
    textAlign: 'center'
  },
}));

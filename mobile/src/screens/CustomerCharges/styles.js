import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const useStyles = createResponsiveStyles((textStyles) => ({
  safeArea: { flex: 1, alignSelf: 'center', width: '100%', maxWidth: 390, backgroundColor: '#FAF8F5' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    height: undefined,
    minHeight: 80,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8DED5',
  },
  backButton: { width: 40, height: 40, justifyContent: 'center' },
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
  headerSpacer: { width: 40 },
  content: { width: '100%', maxWidth: 390, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 22, paddingBottom: 24 },
  heading: { marginBottom: 18 },
  eyebrow: {
    ...textStyles.label,
    color: '#B58C63',
    letterSpacing: 1
  },
  title: {
    ...textStyles.pageTitle,
    marginTop: 6,
    color: '#332522'
  },
  subtitle: {
    ...textStyles.body,
    marginTop: 4,
    color: '#776C67'
  },
  summary: { flexDirection: 'row', paddingVertical: 15, backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#F0ECE7', marginBottom: 15 },
  summaryItem: { flex: 1, minWidth: 0, paddingHorizontal: 2, alignItems: 'center' },
  summaryValue: {
    ...textStyles.metric,
    color: '#722F37'
  },
  summary_default: { color: '#722F37' },
  summary_pending: { color: '#A66D25' },
  summary_paid: { color: '#2D6A4F' },
  summary_overdue: { color: '#A12A35' },
  summaryLabel: {
    textAlign: 'center',
    ...textStyles.label,
    marginTop: 3,
    color: '#776C67'
  },
  searchBox: { minHeight: 48, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8DED2', borderRadius: 12 },
  searchIcon: { marginRight: 9, color: '#8A817D', fontSize: 21 },
  searchInput: {
    ...textStyles.body,
    flex: 1,
    paddingVertical: 10,
    color: '#332522'
  },
  filters: { columnGap: 8, paddingVertical: 15 },
  filterChip: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 13, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8DED2', borderRadius: 18 },
  filterChipSelected: { backgroundColor: '#722F37', borderColor: '#722F37' },
  filterText: {
    ...textStyles.label,
    color: '#594E4A'
  },
  filterTextSelected: { color: '#FFFFFF', fontFamily: typography.fontFamily.semibold },
  chargeCard: { marginBottom: 14, padding: 18, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0ECE7', borderRadius: 16, shadowColor: '#32251E', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 5, elevation: 1 },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  customerBadge: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F7EDE3', borderRadius: 21 },
  customerInitial: { color: '#722F37', fontFamily: typography.fontFamily.bold, fontSize: 16 },
  customerInfo: { flex: 1, minWidth: 0, marginHorizontal: 10 },
  customerName: {
    ...textStyles.cardTitle,
    color: '#332522'
  },
  chargeRef: {
    ...textStyles.caption,
    marginTop: 3,
    color: '#817873'
  },
  statusPill: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 14 },
  status_pending: { backgroundColor: '#FAF2E6' },
  status_progress: { backgroundColor: '#F1EEFA' },
  status_paid: { backgroundColor: '#EAF4EE' },
  status_overdue: { backgroundColor: '#FAECEC' },
  status_cancelled: { backgroundColor: '#F1F0EF' },
  status_neutral: { backgroundColor: '#F1F0EF' },
  statusText: {
    ...textStyles.label
  },
  statusText_pending: { color: '#8A6237' },
  statusText_progress: { color: '#63518A' },
  statusText_paid: { color: '#2D6A4F' },
  statusText_overdue: { color: '#A12A35' },
  statusText_cancelled: { color: '#776C67' },
  statusText_neutral: { color: '#776C67' },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: 12, backgroundColor: '#EEE8E1' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginBottom: 8 },
  caption: {
    ...textStyles.caption,
    color: '#817873'
  },
  infoValue: {
    flexShrink: 1,
    ...textStyles.body,
    maxWidth: '70%',
    color: '#443936',
    textAlign: 'right'
  },
  cardFooter: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 4 },
  dateValue: {
    ...textStyles.caption,
    marginTop: 3,
    color: '#443936'
  },
  amount: {
    ...textStyles.amount,
    color: '#722F37'
  },
  cardAction: {
    ...textStyles.button,
    alignSelf: 'flex-end',
    marginTop: 12,
    color: '#722F37'
  },
  emptyState: { alignItems: 'center', marginTop: 6, padding: 24, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0ECE7', borderRadius: 16 },
  emptyIcon: { color: '#B58C63', fontSize: 30 },
  emptyTitle: {
    ...textStyles.cardTitle,
    marginTop: 8,
    color: '#332522',
    textAlign: 'center'
  },
  emptyDescription: {
    ...textStyles.body,
    marginTop: 5,
    color: '#776C67',
    textAlign: 'center'
  },
  primaryButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: 8, backgroundColor: '#722F37', borderRadius: 14 },
  primaryButtonText: {
    ...textStyles.button,
    color: '#FFFFFF'
  },
}));

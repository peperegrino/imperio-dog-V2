import textStyles from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 430,
    backgroundColor: colors.background,
  },
  main: {
    flexGrow: 1,
    paddingTop: 20,
    paddingBottom: 96,
    paddingHorizontal: 24,
    backgroundColor: colors.background,
  },
  invoiceList: {
    gap: 12,
  },
  filterScroll: {
    height: 38,
    flexGrow: 0,
    flexShrink: 0,
    marginHorizontal: -24,
    marginBottom: 20,
  },
  filterRow: {
    height: 38,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 8,
  },
  filterChip: {
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingHorizontal: 15,
  },
  activeChip: {
    backgroundColor: colors.primary,
  },
  inactiveChip: {
    backgroundColor: colors.white,
    borderColor: '#EEDFDC',
    borderWidth: 1,
  },
  filterLabel: {
    ...textStyles.label
  },
  activeChipLabel: {
    color: colors.white,
  },
  inactiveChipLabel: {
    color: colors.textMuted,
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
  headerLeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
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
  notificationButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
  },
  emptyState: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    paddingVertical: 28,
  },
  illustration: {
    width: 108,
    height: 108,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 54,
    borderWidth: 1,
    borderColor: '#E8D8C8',
    backgroundColor: '#F3EBE2',
  },
  emptyCopy: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: {
    ...textStyles.cardTitle,
    color: '#332522',
    letterSpacing: -0.35,
    textAlign: 'center'
  },
  emptyDescription: {
    ...textStyles.body,
    color: '#534343',
    textAlign: 'center'
  },
  emptyHint: {
    ...textStyles.body,
    marginTop: 2,
    color: '#786A63',
    textAlign: 'center'
  },
  buttonWrap: {
    width: '100%',
    maxWidth: 300,
  },
  noFilteredInvoices: {
    ...textStyles.body,
    paddingVertical: 28,
    color: colors.textMuted,
    textAlign: 'center'
  },
});

import textStyles from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 430,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingTop: 80,
    paddingHorizontal: 16,
    gap: 24,
  },
  headerBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    height: 64,
    backgroundColor: 'rgba(250,248,245,0.9)',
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
  headerSideButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  backArrow: {
    ...textStyles.hero,
    color: '#332522'
  },
  headerTitle: {
    position: 'absolute',
    left: 80,
    right: 80,
    
    
    
    
    letterSpacing: -0.45,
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
    gap: 6,
  },
  notificationButton: {
    position: 'relative',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  intro: {
    paddingHorizontal: 4,
    gap: 5,
  },
  pageTitle: {
    ...textStyles.pageTitle,
    color: '#332522',
    letterSpacing: -0.6
  },
  pageSubtitle: {
    ...textStyles.cardTitle,
    color: '#737373'
  },
  section: {
    gap: 12,
  },
  sectionTitleRow: {
    minHeight: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitleMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    ...textStyles.sectionTitle,
    color: '#404040',
    letterSpacing: 0.6
  },
  registrationStatus: {
    ...textStyles.caption,
    color: '#A3A3A3'
  },
  customerCard: {
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.8)',
    borderRadius: 16,
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  customerAvatar: {
    width: 40,
    height: 40,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: colors.primary,
  },
  customerInitials: {
    color: colors.white,
    fontFamily: typography.fontFamily.bold,
    fontSize: 14,
  },
  customerDetails: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  customerNameRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 5,
  },
  customerName: {
    ...textStyles.cardTitle,
    color: '#262626'
  },
  activeBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: '#ECFDF5',
  },
  activeBadgeText: {
    ...textStyles.label,
    color: '#059669'
  },
  customerCpf: {
    ...textStyles.caption,
    color: '#737373'
  },
  outlineButton: {
    minWidth: 56,
    minHeight: 40,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  outlineButtonText: {
    ...textStyles.button,
    color: colors.primary
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
  },
  petCard: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.6)',
    borderRadius: 12,
    backgroundColor: 'rgba(250,250,250,0.8)',
  },
  petAvatar: {
    width: 48,
    height: 48,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  petEmoji: {
    ...textStyles.pageTitle
  },
  petDetails: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  petName: {
    ...textStyles.cardTitle,
    color: '#262626'
  },
  breedChip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#E8D8C5',
    borderRadius: 9999,
    backgroundColor: '#FAF5EE',
  },
  breedChipText: {
    ...textStyles.label,
    color: '#8A6237'
  },
  petMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 4,
  },
  petMeta: {
    ...textStyles.caption,
    color: '#737373'
  },
  petSeparator: {
    ...textStyles.caption,
    color: '#D4D4D4'
  },
  petSuite: {
    ...textStyles.label,
    color: colors.primary
  },
  swapButton: {
    minWidth: 40,
    minHeight: 40,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  swapButtonText: {
    ...textStyles.button,
    color: colors.primary,
    textAlign: 'center'
  },
  serviceSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  serviceSectionCopy: {
    flex: 1,
    gap: 3,
  },
  sectionSubtitle: {
    ...textStyles.cardTitle,
    color: '#A3A3A3'
  },
  addButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 9999,
    backgroundColor: 'rgba(114,47,55,0.10)',
  },
  addButtonText: {
    ...textStyles.button,
    color: colors.primary
  },
  serviceList: {
    gap: 14,
  },
  emptyServices: {
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  emptyServicesText: {
    ...textStyles.body,
    color: '#737373',
    textAlign: 'center'
  },
  whiteCard: {
    padding: 18,
    gap: 16,
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.8)',
    borderRadius: 16,
    backgroundColor: colors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  dueDateHeading: {
    marginBottom: 0,
  },
  beigeChip: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#E8D8C5',
    borderRadius: 9999,
    backgroundColor: '#FAF5EE',
  },
  beigeChipText: {
    ...textStyles.label,
    color: '#8A6237'
  },
  datePanel: {
    padding: 13,
    gap: 11,
    borderWidth: 1,
    borderColor: '#F5F5F5',
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
  },
  datePanelHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  fieldLabel: {
    ...textStyles.label,
    color: '#737373',
    letterSpacing: 0.5
  },
  dateHint: {
    ...textStyles.caption,
    color: '#A3A3A3'
  },
  dateButton: {
    height: 52,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  dateIconBox: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
  },
  dateValue: {
    ...textStyles.cardTitle,
    flex: 1,
    color: '#262626',
    letterSpacing: -0.375
  },
  quickDeadlineLabel: {
    ...textStyles.label,
    color: '#A3A3A3',
    letterSpacing: 0.4
  },
  quickDeadlineRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickDeadlineButton: {
    height: 36,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  quickDeadlineButtonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  quickDeadlineText: {
    ...textStyles.body,
    color: '#404040'
  },
  quickDeadlineTextActive: {
    color: colors.white,
    fontFamily: typography.fontFamily.semibold,
  },
  dueDateHelp: {
    ...textStyles.caption,
    marginTop: -7,
    color: '#A3A3A3'
  },
  itemCountPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: '#F5F5F5',
  },
  itemCountText: {
    ...textStyles.caption,
    color: '#525252'
  },
  summaryLines: {
    gap: 10,
  },
  summaryLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  summaryLabel: {
    ...textStyles.label,
    flex: 1,
    color: '#737373'
  },
  summaryValue: {
    ...textStyles.metric,
    color: '#262626',
    textAlign: 'right'
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  totalCaption: {
    flex: 1,
    gap: 4,
  },
  totalLabel: {
    ...textStyles.label,
    color: '#737373',
    letterSpacing: 0.45
  },
  totalHint: {
    ...textStyles.caption,
    color: '#A3A3A3'
  },
  totalAmount: {
    ...textStyles.amount,
    flexShrink: 1,
    color: colors.primary,
    letterSpacing: -0.75,
    textAlign: 'right'
  },
  finalActions: {
    gap: 14,
  },
  reviewNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  reviewNoteText: {
    ...textStyles.caption,
    color: '#A3A3A3',
    textAlign: 'center'
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  securityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9A9A9A',
  },
  securityText: {
    ...textStyles.label,
    color: '#9A9A9A'
  },
  bottomSpace: {
    height: 90,
  },
  modalBackdrop: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  dateModal: {
    width: '100%',
    maxWidth: 360,
    padding: 20,
    gap: 12,
    borderRadius: 16,
    backgroundColor: colors.white,
  },
  modalTitle: {
    ...textStyles.sectionTitle,
    color: '#332522'
  },
  modalSubtitle: {
    ...textStyles.cardTitle,
    color: '#737373'
  },
  dateInput: {
    ...textStyles.cardTitle,
    height: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    color: '#262626'
  },
  dateError: {
    ...textStyles.caption,
    color: '#B42318'
  },
  modalActions: {
    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  modalCancelButton: {
    minHeight: 40,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    ...textStyles.button,
    color: '#525252'
  },
  modalSaveButton: {
    minHeight: 40,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  modalSaveText: {
    ...textStyles.button,
    color: colors.white
  },
});

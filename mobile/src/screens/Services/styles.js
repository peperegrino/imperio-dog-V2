import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';

const wine = '#722F37';
const brown = '#8A6237';
const muted = '#655856';
const border = '#F0EAE7';

export const useStyles = createResponsiveStyles((textStyles) => ({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EFEAE7',
    shadowColor: '#332522',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  backButton: {
    width: 38,
    height: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    letterSpacing: -0.55,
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
    gap: 13,
  },
  notificationButton: {
    width: 28,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    right: 1,
    top: 7,
    backgroundColor: wine,
  },
  profileButton: {
    width: 37,
    height: 37,
    borderRadius: 19,
    backgroundColor: wine,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 28,
  },
  heroCard: {
    backgroundColor: '#FFFCF9',
    borderWidth: 1,
    borderColor: '#FFE3CF',
    borderRadius: 19,
    paddingHorizontal: 22,
    paddingTop: 21,
    paddingBottom: 20,
    marginBottom: 22,
  },
  heroTopline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 17,
  },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 37,
    borderRadius: 22,
    paddingHorizontal: 12,
    backgroundColor: '#FFF0E3',
  },
  heroPillText: {
    ...textStyles.label,
    color: '#80562F',
    letterSpacing: 0.2
  },
  managementYear: {
    ...textStyles.body,
    color: '#817674',
    textAlign: 'right'
  },
  heroTitle: {
    ...textStyles.pageTitle,
    color: '#1A1C1C',
    letterSpacing: -1.05,
    marginBottom: 6
  },
  heroDescription: {
    ...textStyles.body,
    color: '#554947'
  },
  heroDivider: {
    height: 1,
    backgroundColor: '#F3EBE6',
    marginTop: 16,
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: { minWidth: 75 },
  summaryLabel: {
    ...textStyles.label,
    color: '#928583',
    letterSpacing: 0.25,
    marginBottom: 6
  },
  summaryValue: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryNumber: {
    ...textStyles.sectionTitle,
    color: '#1C2020'
  },
  flexibleText: {
    ...textStyles.body,
    color: '#302A29'
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 4,
    marginBottom: 18,
  },
  activeServicesPill: {
    minHeight: 36,
    maxWidth: '55%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: '#CFE3D9',
    borderRadius: 20,
    paddingHorizontal: 12,
    backgroundColor: '#F5FAF7',
  },
  activeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2D5A43' },
  activeServicesText: {
    ...textStyles.button,
    color: '#2D5A43'
  },
  addButton: {
    minHeight: 36,
    borderRadius: 14,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: wine,
  },
  addButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  searchBox: {
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#F1EBE9',
    paddingHorizontal: 14,
    backgroundColor: colors.white,
    marginBottom: 17,
    shadowColor: '#493A38',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  searchInput: {
    ...textStyles.body,
    flex: 1,
    minWidth: 0,
    paddingVertical: 8,
    color: '#403635'
  },
  filterList: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 2,
    paddingRight: 18,
  },
  filterChip: {
    minHeight: 32,
    justifyContent: 'center',
    borderRadius: 19,
    paddingHorizontal: 15,
    backgroundColor: '#F2F0EF',
  },
  filterChipSelected: { backgroundColor: wine },
  filterText: {
    ...textStyles.label,
    color: '#5B5351'
  },
  filterTextSelected: { color: colors.white },
  servicesList: { gap: 21, marginTop: 25 },
  serviceCard: {
    width: '100%',
    borderRadius: 19,
    paddingHorizontal: 22,
    paddingTop: 21,
    paddingBottom: 22,
    backgroundColor: colors.white,
    shadowColor: '#352B28',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.055,
    shadowRadius: 11,
    elevation: 2,
  },
  serviceHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 12,
  },
  serviceIconBox: {
    flexShrink: 0,
    width: 49,
    height: 49,
    borderWidth: 1,
    borderColor: '#FFE1C8',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCF7F1',
    shadowColor: '#6B4331',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  serviceName: {
    ...textStyles.cardTitle,
    flex: 1,
    flexShrink: 1,
    color: '#1D2020',
    letterSpacing: -0.5
  },
  editButton: {
    width: 31,
    height: 29,
    flexShrink: 0,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#EEDFDC',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBF9F8',
    shadowColor: '#352B28',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  serviceDescription: {
    ...textStyles.body,
    color: muted,
    marginBottom: 14
  },
  ruleTag: {
    alignSelf: 'flex-start',
    minHeight: 29,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#FFE5D2',
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 5,
    backgroundColor: '#FCF6F0',
    marginBottom: 14,
  },
  ruleText: {
    ...textStyles.caption,
    color: brown
  },
  rateGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  gridRate: {
    flex: 1,
    minWidth: 0,
    minHeight: 76,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0EBE9',
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 10,
    backgroundColor: '#F8F7F6',
  },
  rateLabel: {
    ...textStyles.label,
    color: '#625957',
    marginBottom: 5
  },
  currencyLine: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'flex-end',
    flexShrink: 0,
    gap: 3,
  },
  currencyPrefix: {
    ...textStyles.label,
    color: brown
  },
  amount: {
    ...textStyles.amount,
    color: wine,
    letterSpacing: -0.45
  },
  unit: {
    ...textStyles.caption,
    color: '#514744',
    marginLeft: 1
  },
  rateRows: { gap: 11 },
  rateRow: {
    minHeight: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    borderWidth: 1,
    borderColor: '#F0EBE9',
    borderRadius: 15,
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: '#F8F7F6',
  },
  rateCopy: { flex: 1, minWidth: 0, paddingRight: 3 },
  rateName: {
    ...textStyles.button,
    color: '#242525'
  },
  rateDetail: {
    ...textStyles.caption,
    color: '#625957'
  },
  emptyState: {
    ...textStyles.body,
    color: muted,
    textAlign: 'center',
    paddingVertical: 35
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    borderWidth: 1,
    borderColor: '#FFE4D1',
    borderRadius: 16,
    paddingHorizontal: 17,
    paddingVertical: 18,
    marginTop: 25,
    backgroundColor: '#FCF7F1',
  },
  noticeIcon: { paddingTop: 1 },
  noticeCopy: { flex: 1, minWidth: 0 },
  noticeTitle: {
    ...textStyles.cardTitle,
    color: '#80562F',
    marginBottom: 5
  },
  noticeText: {
    ...textStyles.body,
    color: '#655856'
  },
  saveButton: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: 13,
    marginTop: 55,
    marginHorizontal: 30,
    backgroundColor: wine,
    shadowColor: '#311F20',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonText: {
    ...textStyles.button,
    color: colors.white
  },
  syncRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    marginTop: 9,
  },
  syncText: {
    ...textStyles.caption,
    color: '#827876'
  },
  savedMessage: {
    ...textStyles.body,
    color: '#2D5A43',
    textAlign: 'center',
    marginTop: 10
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(25, 20, 19, 0.48)',
  },
  modalCard: {
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 20,
    padding: 22,
    backgroundColor: colors.white,
  },
  modalHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalTitle: {
    flexShrink: 1,
    ...textStyles.sectionTitle,
    flex: 1,
    color: '#1D2020'
  },
  modalClose: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#F6F3F1',
  },
  fieldLabel: {
    ...textStyles.label,
    color: '#514744',
    marginBottom: 7
  },
  formInput: {
    ...textStyles.body,
    minHeight: 45,
    borderWidth: 1,
    borderColor: border,
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#322C2B',
    marginBottom: 15,
    backgroundColor: '#FDFBFA'
  },
  descriptionInput: { minHeight: 90 },
  formCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 15,
  },
  formCategory: {
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: '#F2F0EF',
  },
  formCategorySelected: { backgroundColor: wine },
  formCategoryText: {
    ...textStyles.caption,
    color: muted
  },
  formCategoryTextSelected: { color: colors.white },
  editRates: { gap: 2 },
  editRateRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
  },
  rateLabelInput: { flex: 1, minWidth: 100, marginBottom: 9 },
  rateAmountInput: { width: 68, textAlign: 'right', marginBottom: 9 },
  rateUnitInput: { width: 58, textAlign: 'center', marginBottom: 9, paddingHorizontal: 5 },
  removeRateButton: {
    width: 32,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  addRateButton: {
    minHeight: 39,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEDFDC',
    marginBottom: 15,
    backgroundColor: '#FBF9F8',
  },
  addRateText: {
    ...textStyles.button,
    color: wine
  },
  modalSaveButton: {
    minHeight: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: wine,
  },
  modalSaveText: {
    ...textStyles.button,
    color: colors.white
  },
  modalDisclaimer: {
    ...textStyles.caption,
    color: '#827876',
    textAlign: 'center',
    marginTop: 9
  },
}));

import { createResponsiveStyles } from '../../theme/textStyles';
import { Platform, StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const wrapLongText = Platform.select({ web: { overflowWrap: 'anywhere' }, default: {} });

export const useStyles = createResponsiveStyles((textStyles, isDesktop) => ({
  safeArea: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: undefined,
    minHeight: 80,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8DED5',
  },
  headerBack: { width: 34, height: 40, justifyContent: 'center' },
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
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  headerAction: { width: 27, height: 34, alignItems: 'center', justifyContent: 'center' },
  notificationDot: { position: 'absolute', right: 3, top: 5, width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary },
  headerAvatar: { width: 29, height: 29, alignItems: 'center', justifyContent: 'center', borderRadius: 15, backgroundColor: colors.primary },
  scrollContent: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: '5%', paddingTop: 15, paddingBottom: 20 },
  pageIntro: { marginBottom: 17, paddingHorizontal: 8 },
  pageTitle: {
    ...textStyles.pageTitle,
    color: colors.primary
  },
  pageDescription: {
    ...textStyles.body,
    marginTop: 1,
    color: '#817873'
  },
  identityCard: { marginBottom: 18, paddingHorizontal: 17, paddingTop: 13, paddingBottom: 17, borderWidth: 1, borderColor: '#EFDFDA', borderRadius: 15, backgroundColor: colors.surface, shadowColor: '#6E453B', shadowOpacity: 0.045, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  identityCardTop: { height: 23, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  vipBadge: { height: 23, paddingHorizontal: 7, flexDirection: 'row', alignItems: 'center', gap: 3, borderWidth: 1, borderColor: '#E9D5C4', borderRadius: 8, backgroundColor: '#FCF8F2' },
  vipText: {
    ...textStyles.label,
    color: '#946744'
  },
  smallEditButton: { width: 24, height: 23, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#F0E3E0', borderRadius: 7, backgroundColor: '#FAF6F5' },
  identityCenter: { alignItems: 'center' },
  avatarGraphic: { width: 106, height: 107, marginTop: -7, alignItems: 'center', justifyContent: 'center' },
  identityName: {
    ...textStyles.cardTitle,
    marginTop: 11,
    color: '#332522'
  },
  memberSince: {
    ...textStyles.caption,
    marginTop: 5,
    color: '#645652'
  },
  memberBullet: { color: '#B58C63' },
  identityDivider: { height: StyleSheet.hairlineWidth, marginTop: 10, marginBottom: 10, backgroundColor: '#F1E8E4' },
  contactPill: { minHeight: 34, marginBottom: 7, paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#F3ECE9', borderRadius: 11, backgroundColor: '#FCFAF9' },
  contactValue: {
    flexShrink: 1,
    ...textStyles.caption,
    ...wrapLongText,
    color: '#5E514E'
  },
  section: { marginBottom: 19 },
  sectionHeading: { minHeight: 17, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  petsHeading: { marginBottom: 10 },
  sectionTitle: {
    ...textStyles.sectionTitle,
    flex: 1,
    minWidth: 0,
    color: colors.primary,
    letterSpacing: 0.2
  },
  personalDataTitle: isDesktop ? { textTransform: 'uppercase' } : textStyles.cardTitle,
  petCard: { minHeight: 88, marginBottom: 14, paddingHorizontal: 16, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#EFDFDA', borderRadius: 15, backgroundColor: colors.surface, shadowColor: '#6E453B', shadowOpacity: 0.035, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  pressed: { opacity: 0.78 },
  petIconBox: { width: 48, height: 48, marginRight: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#EED8C4', borderRadius: 12, backgroundColor: '#FCF8F2' },
  petText: { flex: 1, minWidth: 0 },
  petName: {
    ...textStyles.cardTitle,
    color: '#332522'
  },
  petDetail: {
    ...textStyles.caption,
    color: '#71635F'
  },
  addPetButton: { minHeight: 44, marginTop: -2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, borderWidth: 1, borderColor: '#A9696B', borderStyle: 'dashed', borderRadius: 11, backgroundColor: 'transparent' },
  addPetText: {
    ...textStyles.label,
    color: colors.primary
  },
  protectedLabel: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  protectedText: {
    ...textStyles.caption,
    color: '#2D5A43'
  },
  detailsCard: { paddingHorizontal: 17, paddingVertical: 7, borderWidth: 1, borderColor: '#EFDFDA', borderRadius: 15, backgroundColor: colors.surface },
  profileField: { minHeight: 55, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#F1E8E4' },
  profileFieldLast: { borderBottomWidth: 0 },
  profileFieldText: { flex: 1, minWidth: 0, paddingRight: 8 },
  fieldLabel: {
    ...textStyles.label,
    color: '#B58C63'
  },
  fieldValue: {
    ...textStyles.body,
    ...wrapLongText,
    minHeight: 24,
    marginTop: 1,
    color: '#332522'
  },
  fieldInput: {
    ...textStyles.body,
    width: '100%',
    minHeight: 24,
    marginTop: 1,
    padding: 0,
    color: '#332522'
  },
  editDataButton: { minHeight: 44, marginTop: 21, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: colors.primary, borderRadius: 11 },
  editDataText: {
    ...textStyles.button,
    color: colors.primary
  },
  protectedSection: { flexDirection: 'row', alignItems: 'center' },
  preferenceRow: { minHeight: 57, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#F2EAE7' },
  lastPreferenceRow: { borderBottomWidth: 0 },
  preferenceIcon: { width: 31, height: 31, marginRight: 10, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: '#FAF5EF' },
  preferenceText: { flex: 1, paddingRight: 7 },
  preferenceTitle: {
    ...textStyles.cardTitle,
    color: '#332522'
  },
  preferenceSubtitle: {
    ...textStyles.cardTitle,
    marginTop: 1,
    color: '#756763'
  },
  preferencesCard: { overflow: 'hidden', borderWidth: 1, borderColor: '#EFDFDA', borderRadius: 14, backgroundColor: colors.surface },
  logoutButton: { minHeight: 44, marginTop: 8, marginBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#EFDFDA', borderRadius: 11, backgroundColor: colors.surface },
  logoutText: { color: colors.primary, fontFamily: typography.fontFamily.semibold, fontSize: 12 },
  footer: { alignItems: 'center', paddingBottom: 5 },
  footerTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerTitle: {
    ...textStyles.footer,
    flexShrink: 1,
    textAlign: 'center',
    color: '#534343'
  },
  footerDescription: {
    ...textStyles.footer,
    textAlign: 'center',
    marginTop: 5,
    color: '#756763'
  },
  bottomBar: { minHeight: 55, paddingTop: 7, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-around', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#F0E7E3', backgroundColor: colors.surface },
  tabItem: { minWidth: 54, alignItems: 'center', justifyContent: 'center', gap: 2 },
  tabLabel: { color: '#6E5B58', fontFamily: typography.fontFamily.medium, fontSize: 8 },
  activeTabLabel: { color: colors.primary, fontFamily: typography.fontFamily.semibold, fontSize: 8 },
}));

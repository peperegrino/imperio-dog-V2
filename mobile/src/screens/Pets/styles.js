import { createResponsiveStyles } from '../../theme/textStyles';

import { colors } from '../../theme/colors';

export const useStyles = createResponsiveStyles((textStyles, isDesktop) => ({
  petIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isDesktop ? 16 : 12,
    paddingVertical: 8,
  },
  petIdentityText: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  petAvatar: {
    borderRadius: 48,
    backgroundColor: '#F5EBE0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  petName: {
    ...textStyles.cardTitle,
    ...(isDesktop ? { fontSize: 20, lineHeight: 28 } : {}),
    color: '#332522',
    textTransform: 'capitalize',
  },
  petBreed: {
    ...textStyles.body,
    color: '#786B65',
  },
  speciesBadge: {
    maxWidth: '100%',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: '#F3E7E8',
  },
  speciesText: {
    ...textStyles.label,
    color: '#722F37',
  },
  petDivider: {
    height: 1,
    backgroundColor: '#E8DED5',
    marginVertical: 16,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  infoItem: {
    width: '46%',
    flexGrow: 1,
    backgroundColor: '#FAF8F5',
    padding: 12,
    borderRadius: 10,
    gap: 5,
  },
  infoLabel: {
    ...textStyles.label,
    color: '#786B65',
  },
  infoValue: {
    ...textStyles.body,
    color: '#332522',
  },
  notesBox: {
    backgroundColor: '#FAF8F5',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
    gap: 6,
  },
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
    maxWidth: 560,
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
    color: colors.textMuted
  },
  description: {
    ...textStyles.body,
    marginTop: 5,
    color: colors.textGray
  },
  emptyCard: {
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 30,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#F0ECE7',
    borderRadius: 18,
  },
  pawBadge: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FBF6EF',
    borderRadius: 29,
  },
  paw: {
    ...textStyles.pageTitle,
    color: colors.brown
  },
  emptyTitle: {
    ...textStyles.cardTitle,
    marginTop: 16,
    color: colors.textMuted
  },
  emptyDescription: {
    ...textStyles.body,
    marginTop: 8,
    color: colors.textGray,
    textAlign: 'center'
  },
  addButton: {
    minHeight: 46,
    maxWidth: '100%',
    minWidth: isDesktop ? 190 : undefined,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 13,
  },
  addButtonText: {
    textAlign: 'center',
    ...textStyles.button,
    color: colors.white
  },
  pressed: {
    opacity: 0.85,
  },
}));

import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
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
  formCard: {
    width: '100%',
    maxWidth: 480,
    marginTop: spacing.formOverlap,
    paddingTop: spacing.card,
    paddingBottom: spacing.lg,
    backgroundColor: colors.background,
    borderRadius: 6,
  },
  title: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: 20,
    lineHeight: 28,
  },
  description: {
    marginTop: 8,
    marginBottom: 12,
    color: colors.textMuted,
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
    lineHeight: 20,
  },
  field: {
    marginTop: 12,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    columnGap: 10,
  },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 4,
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
    fontSize: 13,
  },

  pickerLabel: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: 14,
    marginBottom: 8,
  },
  pickerField: {
    height: 50,
    backgroundColor: colors.inputBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  pickerValue: {
    flex: 1,
    color: colors.textDark,
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
  },
  pickerError: {
    color: '#A63D40',
    fontSize: 12,
    marginTop: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    height: '82%',
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: '#FAF8F5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 32,
  },
  modalHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D8C9C2',
    alignSelf: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  modalTitle: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: 18,
  },
  ufChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#D8C9C2',
    borderRadius: 20,
    marginRight: 8,
  },
  ufChipActive: {
    backgroundColor: '#722F37',
    borderColor: '#722F37',
  },

  searchBox: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#D8C9C2',
    borderRadius: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  searchBoxFocused: {
    borderColor: '#722F37',
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    height: 48,
    color: colors.textDark,
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
  },
  resultsCount: {
    color: colors.textMuted,
    fontSize: 12,
    marginVertical: 14,
    textAlign: 'center',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 52,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DED5',
  },
  optionText: {
    flex: 1,
    color: colors.textDark,
    fontFamily: typography.fontFamily.medium,
    fontSize: 14,
    marginRight: 12,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#B58B63',
  },
  radioSelected: {
    borderWidth: 6,
    borderColor: '#722F37',
  },
  submitButton: {
    marginTop: 32,
  },
  cancelButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  cancelLabel: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
    fontSize: 13,
  },
});

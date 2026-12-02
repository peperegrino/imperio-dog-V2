import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    minHeight: 57,
    gap: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 5,
    paddingBottom: 4,
    paddingHorizontal: 3.5,
    backgroundColor: colors.inputBg,
    borderTopWidth: 1,
    borderTopColor: colors.inputBorderTop,
    borderRadius: radius.md,
  },
  tab: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    paddingHorizontal: 5,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  activeTab: {
    backgroundColor: colors.surface,
    borderColor: colors.tabActiveBorder,
    borderRadius: radius.md,
  },
  inactiveTab: {
    backgroundColor: 'transparent',
    borderColor: colors.tabInactiveBorder,
    borderRadius: 16,
  },
  label: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  activeLabel: {
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
  },
  inactiveLabel: {
    color: colors.brown,
    fontFamily: typography.fontFamily.semibold,
  },
});

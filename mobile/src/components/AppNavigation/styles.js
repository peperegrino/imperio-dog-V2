import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  blur: {
    backgroundColor: colors.white,
    borderTopColor: 'rgba(237,213,208,0.4)',
    borderTopWidth: 1,
  },
  container: {
    minHeight: 64,
    paddingVertical: 6,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  item: {
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    textAlign: 'center',
    fontSize: 11,
    letterSpacing: 0.25,
    lineHeight: 15,
  },
  activeLabel: {
    color: colors.primary,
    fontFamily: typography.fontFamily.medium,
  },
  inactiveLabel: {
    color: '#6E5B58',
    fontFamily: typography.fontFamily.medium,
  },
  profileButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
});

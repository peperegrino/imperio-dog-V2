import { StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: 8,
    color: colors.primary,
    fontFamily: typography.fontFamily.semibold,
    fontSize: 14,
    lineHeight: 19.5,
  },
  inputWrap: {
    position: 'relative',
    width: '100%',
    minHeight: 50,
    justifyContent: 'center',
  },
  input: {
    width: '100%',
    minHeight: 50,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.textDark,
    backgroundColor: colors.inputBg,
    borderTopWidth: 1,
    borderTopColor: colors.inputBorderTop,
    borderRadius: radius.md,
    fontFamily: typography.fontFamily.regular,
    fontSize: 14,
  },
  inputWithIcon: {
    paddingRight: 46,
  },
  placeholder: {
    color: colors.brown,
  },
  iconButton: {
    position: 'absolute',
    right: 12,
    width: 22,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

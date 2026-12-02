import { StyleSheet } from 'react-native';

import useResponsive from '../hooks/useResponsive';
import { typography } from './typography';

const desktopTextStyles = {
  "pageTitle": {
    "fontFamily": "PlusJakartaSans_700Bold",
    "fontSize": 26,
    "lineHeight": 34
  },
  "sectionTitle": {
    "fontFamily": "PlusJakartaSans_600SemiBold",
    "fontSize": 20,
    "lineHeight": 28
  },
  "cardTitle": {
    "fontFamily": "PlusJakartaSans_600SemiBold",
    "fontSize": 18,
    "lineHeight": 26
  },
  "body": {
    "fontFamily": "PlusJakartaSans_400Regular",
    "fontSize": 15,
    "lineHeight": 23
  },
  "button": {
    "fontFamily": "PlusJakartaSans_600SemiBold",
    "fontSize": 15,
    "lineHeight": 22
  },
  "label": {
    "fontFamily": "PlusJakartaSans_600SemiBold",
    "fontSize": 13,
    "lineHeight": 19
  },
  "caption": {
    "fontFamily": "PlusJakartaSans_400Regular",
    "fontSize": 13,
    "lineHeight": 19
  },
  "amount": {
    "fontFamily": "PlusJakartaSans_700Bold",
    "fontSize": 20,
    "lineHeight": 28
  },
  "metric": {
    "fontFamily": "PlusJakartaSans_700Bold",
    "fontSize": 24,
    "lineHeight": 32
  },
  "hero": {
    "fontFamily": "PlusJakartaSans_700Bold",
    "fontSize": 36,
    "lineHeight": 44
  }
};

const { regular, medium, semibold, bold } = typography.fontFamily;
const mobileTextStyles = {
  pageTitle: { fontFamily: bold, fontSize: 23, lineHeight: 30 },
  sectionTitle: { fontFamily: semibold, fontSize: 18, lineHeight: 24 },
  cardTitle: { fontFamily: semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: regular, fontSize: 14, lineHeight: 20 },
  button: { fontFamily: semibold, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: semibold, fontSize: 12, lineHeight: 17 },
  caption: { fontFamily: regular, fontSize: 12, lineHeight: 17 },
  amount: { fontFamily: semibold, fontSize: 16, lineHeight: 22 },
  metric: { fontFamily: semibold, fontSize: 19, lineHeight: 25 },
  hero: { fontFamily: bold, fontSize: 27, lineHeight: 34 },
  footer: { fontFamily: medium, fontSize: 12, lineHeight: 17 },
};

desktopTextStyles.footer = mobileTextStyles.footer;

export function useTextStyles() {
  return useResponsive().isDesktop ? desktopTextStyles : mobileTextStyles;
}

export function createResponsiveStyles(createStyles) {
  const mobile = StyleSheet.create(createStyles(mobileTextStyles, false));
  const desktop = StyleSheet.create(createStyles(desktopTextStyles, true));

  return function useStyles() {
    return useResponsive().isDesktop ? desktop : mobile;
  };
}

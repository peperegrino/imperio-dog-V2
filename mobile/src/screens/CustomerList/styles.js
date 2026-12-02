import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

export const useStyles = createResponsiveStyles((textStyles) => ({
  heading: {
    gap: 6,
  },
  title: {
    ...textStyles.pageTitle,
    color: '#332522'
  },
  description: {
    ...textStyles.body,
    color: '#694B42'
  },
  count: {
    ...textStyles.cardTitle,
    color: '#722F37'
  },
  customerButton: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  customerCopy: {
    flex: 1,
    gap: 4,
  },
  customerName: {
    ...textStyles.cardTitle,
    color: '#332522'
  },
  customerEmail: {
    ...textStyles.body,
    color: '#694B42'
  },
  expandLabel: {
    ...textStyles.label,
    color: '#722F37'
  },
  details: {
    borderTopColor: '#E8DED2',
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 6,
    marginTop: 12,
    paddingTop: 12,
  },
  detail: {
    ...textStyles.body,
    color: '#694B42'
  },
  detailsLink: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
  },
  detailsLinkText: {
    ...textStyles.button,
    color: '#722F37'
  },
}));

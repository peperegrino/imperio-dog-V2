import { createResponsiveStyles } from '../../theme/textStyles';
import { StyleSheet } from 'react-native';

export const useStyles = createResponsiveStyles((textStyles) => ({
  heading: { gap: 5, marginBottom: 8 },
  eyebrow: {
    ...textStyles.label,
    color: '#B58C63',
    letterSpacing: 1
  },
  title: {
    ...textStyles.pageTitle,
    color: '#332522'
  },
  subtitle: {
    ...textStyles.cardTitle,
    color: '#776C67'
  },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  sectionTitle: {
    ...textStyles.sectionTitle,
    color: '#332522'
  },
  count: {
    ...textStyles.button,
    color: '#722F37'
  },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 9, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#EEE8E1' },
  detailRowLast: { borderBottomWidth: 0, paddingBottom: 0 },
  label: {
    ...textStyles.label,
    color: '#776C67'
  },
  value: {
    ...textStyles.body,
    flex: 1,
    minWidth: 0,
    color: '#332522',
    textAlign: 'right'
  },
  itemTitle: {
    ...textStyles.cardTitle,
    color: '#332522'
  },
  notes: {
    ...textStyles.body,
    color: '#776C67',
    marginTop: 8
  },
  chargeHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  chargeCopy: { flex: 1, minWidth: 0, gap: 3 },
  muted: {
    ...textStyles.caption,
    color: '#776C67'
  },
  amount: {
    ...textStyles.amount,
    color: '#722F37'
  },
  linkButton: { alignSelf: 'flex-end', paddingVertical: 8 },
  linkText: {
    ...textStyles.button,
    color: '#722F37'
  },
}));

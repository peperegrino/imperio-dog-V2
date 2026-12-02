import ScreenHeader from '../../components/ScreenHeader';

import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SvgXml } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createResponsiveStyles } from '../../theme/textStyles';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';

import { colors, fonts, shadows } from './theme';
import {
  copySmallXml,
  copyWhiteXml,
  eyeXml,
  lockXml,
  receiptXml,
  warningXml,
} from './svgIcons';
import AppNavigation from '../../components/AppNavigation';

/* ------------------------------------------------------------------ */
/* Ícone: moldura com o tamanho do Figma + SVG no tamanho nativo       */
/* (o path do SVG começa em 0,0, então fica idêntico ao design)         */
/* ------------------------------------------------------------------ */
const Icon = ({ xml, frameW, frameH, svgW, svgH }) => (
  <View style={{ width: frameW, height: frameH }}>
    <View style={{ position: 'absolute', left: 0, top: 0 }}>
      <SvgXml xml={xml} width={svgW} height={svgH} />
    </View>
  </View>
);

/* ------------------------------------------------------------------ */
/* Tela                                                                */
/* ------------------------------------------------------------------ */
function formatCode(value) {
  return value ? String(value).replace(/(\d{6})(?=\d)/g, '$1\u200B') : 'Indisponível';
}

export default function PagamentoScreen({
  data,
  onCopy,
  downloadBusy,
  message,
  onBack,
  onProfilePress,
  onNavigate,
  onViewFullBoleto,
  onBackToCharges,
  homeRoute = 'Home',
}) {
  const styles = useStyles();
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  if (!fontsLoaded) return null;

  const copy = onCopy;

  return (
    <SafeAreaView style={styles.root}>
      <ScreenHeader title="Pagamento" onBack={onBack} onProfile={onProfilePress} />
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Texto introdutório */}
          <View style={styles.introWrap}>
            <Text style={styles.intro}>
              Confira os dados e detalhes da cobrança antes de realizar o pagamento.
            </Text>
          </View>

          {/* ---------- Card principal da cobrança ---------- */}
          <View style={[styles.chargeCard, shadows.card]}>
            {/* Badge + vencimento */}
            <View style={styles.statusRow}>
              <View style={[styles.badge, shadows.small]}>
                <Text style={styles.badgeText}>{data.status}</Text>
              </View>
              <Text style={styles.dueText}>{data.dueLabel}</Text>
            </View>

            {/* Valor */}
            <View style={styles.valueBlock}>
              <View style={styles.valueLabelWrap}>
                <Text style={styles.valueLabel}>VALOR DA COBRANÇA</Text>
              </View>
              <View style={styles.valueWrap}>
                <Text style={styles.valueText}>{data.amount}</Text>
              </View>
            </View>

            {/* Detalhes */}
            <View style={styles.detailsMargin}>
              <View style={styles.detailsBorder}>
                {data.details.map(([label, value]) => (
                  <View key={label} style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{label}</Text>
                    <Text style={styles.detailValue}>{value}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* ---------- Pagamento via boleto ---------- */}
          <View style={styles.boletoSection}>
            {message ? <Text accessibilityRole="alert">{message}</Text> : null}
            <View style={styles.boletoHeading}>
              <Icon xml={receiptXml} frameW={16.5} frameH={18.333} svgW={17} svgH={19} />
              <Text style={styles.boletoHeadingText}>Pagamento via boleto</Text>
            </View>

            {/* Linha digitável */}
            <View style={styles.digitableCard}>
              <View style={styles.digitableLabelWrap}>
                <Text style={styles.digitableLabel}>Linha digitável</Text>
              </View>

              <View style={[styles.codeBox, shadows.card]}>
                <Text style={styles.codeText}>
                  {formatCode(data.digitableLine)}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Copiar código"
                disabled={!data.digitableLine}
                onPress={() => copy(data.digitableLine)}
                style={({ pressed }) => [
                  styles.primaryButton,
                  shadows.button,
                  !data.digitableLine && { opacity: 0.5 },
                  pressed && styles.pressed,
                ]}
              >
                <Icon xml={copyWhiteXml} frameW={12.75} frameH={15} svgW={13} svgH={15} />
                <Text style={styles.primaryButtonText}>Copiar código</Text>
              </Pressable>
            </View>

            {/* Visualizar boleto completo */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Visualizar boleto completo"
              disabled={downloadBusy || !data.ticketUrl}
              onPress={onViewFullBoleto}
              style={({ pressed }) => [
                styles.secondaryButton,
                shadows.small,
                (downloadBusy || !data.ticketUrl) && { opacity: 0.5 },
                pressed && styles.pressed,
              ]}
            >
              <Icon xml={eyeXml} frameW={18.333} frameH={12.5} svgW={19} svgH={13} />
              <Text style={styles.secondaryButtonText}>{downloadBusy ? 'Baixando…' : data.ticketUrl ? 'Baixar boleto PDF' : 'PDF do boleto indisponível'}</Text>
            </Pressable>

            {/* Código de barras */}
            <View style={[styles.barcodeCard, shadows.small]}>
              <Text style={styles.barcodeTitle}>CÓDIGO DE BARRAS</Text>


              <View style={styles.barcodeCodeMargin}>
                <View style={styles.barcodeCodeBox}>
                  <Text style={styles.barcodeCodeText}>
                    {formatCode(data.barcode)}
                  </Text>
                </View>
              </View>

              <View style={styles.smallCopyMargin}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Copiar código de barras"
                  disabled={!data.barcode}
                  onPress={() => copy(data.barcode)}
                  style={({ pressed }) => [styles.smallCopyButton, !data.barcode && { opacity: 0.5 }, pressed && styles.pressed]}
                >
                  <Icon xml={copySmallXml} frameW={10.625} frameH={12.5} svgW={11} svgH={13} />
                  <Text style={styles.smallCopyText}>Copiar código</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* ---------- Como pagar ---------- */}
          <View style={styles.howCard}>
            <Text style={styles.howTitle}>Como pagar</Text>

            <View style={styles.howList}>
              <Text style={styles.howLine}>Copie a linha digitável ou abra o boleto completo.</Text>
              <Text style={styles.howLine}>Acesse o aplicativo do seu banco ou internet banking.</Text>
              <Text style={styles.howLine}>Selecione a opção de pagamento com código de barras ou linha digitável.</Text>
              <Text style={styles.howLine}>Cole o código e confirme o pagamento.</Text>
            </View>
          </View>

          {/* ---------- Aviso de vencimento ---------- */}
          <View style={styles.warningCard}>
            <View style={styles.warningHeading}>
              <Icon xml={warningXml} frameW={18.333} frameH={15.833} svgW={19} svgH={16} />
              <Text style={styles.warningTitle}>Fique atento ao vencimento</Text>
            </View>
            <Text style={styles.warningText}>
              O boleto pode sofrer alterações após a data de vencimento.
            </Text>
          </View>

          {/* ---------- Pagamento seguro ---------- */}
          <View style={styles.secureRow}>
            <Icon xml={lockXml} frameW={10.667} frameH={14} svgW={11} svgH={14} />
            <View style={styles.secureTextWrap}>
              <Text style={styles.secureText}>Pagamento seguro — Banco C6 Bank</Text>
            </View>
          </View>

          {/* ---------- Link voltar ---------- */}
          <View style={styles.backLinkRow}>
            <Pressable
              accessibilityRole="link"
              onPress={onBackToCharges}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <Text style={styles.backLinkText}>← Voltar às cobranças</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <AppNavigation
        activeRoute="Charges"
        homeRoute={homeRoute}
        navigation={{ navigate: onNavigate }}
      />
    </SafeAreaView>
  );
}

/* ------------------------------------------------------------------ */
/* Estilos — valores 1:1 com o Figma                                   */
/* ------------------------------------------------------------------ */
const text = (family, size, lineHeight, color, extra = {}) => ({
  fontFamily: family,
  fontSize: size,
  lineHeight,
  color,
  includeFontPadding: false,
  ...extra,
});

const hairline = { borderWidth: 1, borderColor: colors.border };

const useStyles = createResponsiveStyles((textStyles, isDesktop) => ({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1, backgroundColor: colors.background },
  pressed: { opacity: 0.85 },

  /* Container principal: pt24 pb96 px20 gap25 */
  container: {
    paddingTop: 24,
    paddingBottom: 24,
    paddingHorizontal: 20,
    gap: 25,
    alignItems: 'stretch',
  },

  /* Intro */
  introWrap: { paddingLeft: 10 },
  intro: text(fonts.regular, 14, 22, colors.muted),

  /* Card da cobrança: p25 gap16 radius12 */
  chargeCard: {
    ...hairline,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: isDesktop ? 25 : 18,
    gap: 16,
  },
  statusRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' },
  badge: {
    backgroundColor: colors.beige,
    borderRadius: 9999,
    paddingHorizontal: 16,
    paddingVertical: 6,
    justifyContent: 'center',
  },
  badgeText: text(fonts.semibold, 12, 16, colors.brown, { letterSpacing: 0.6 }),
  dueText: text(fonts.regular, 14, 22, colors.muted),

  valueBlock: { gap: 7 },
  valueLabelWrap: { paddingBottom: 3 },
  valueLabel: text(fonts.regular, 14, 22, colors.wine, { letterSpacing: 0.7 }),
  valueWrap: { paddingBottom: 8 },
  valueText: { ...textStyles.hero, color: colors.wine },

  detailsMargin: { paddingTop: 8 },
  detailsBorder: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
    gap: 4,
  },
  detailRow: { flexDirection: 'row', gap: 10, justifyContent: 'space-between', alignItems: 'flex-start' },
  detailLabel: text(fonts.regular, 12, 18, colors.muted),
  detailValue: text(fonts.semibold, 12, 18, colors.text, { flexShrink: 1, textAlign: 'right' }),

  boletoSection: { gap: 16, alignItems: 'stretch' },
  boletoHeading: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 8 },
  boletoHeadingText: text(fonts.regular, 14, 22, colors.text),

  digitableCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },
  digitableLabelWrap: { paddingLeft: 6 },
  digitableLabel: text(fonts.regular, 14, 22, colors.muted),
  codeBox: {
    ...hairline,
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeText: text(fonts.regular, 12, 16, colors.text, { textAlign: 'center', flexShrink: 1 }),

  primaryButton: {
    minHeight: 44,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: colors.wine,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: text(fonts.bold, 14, 22, colors.white, { textAlign: 'center', flexShrink: 1 }),

  secondaryButton: {
    ...hairline,
    minHeight: 48,
    borderRadius: 8,
    backgroundColor: colors.surface,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryButtonText: text(fonts.regular, 14, 22, colors.text, { textAlign: 'center', flexShrink: 1 }),

  /* Código de barras: h181 gap3 pt15 pb13 px8 radius12 */
  barcodeCard: {
    minHeight: 181,
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingTop: 15,
    paddingBottom: 13,
    paddingHorizontal: 8,
    gap: 3,
    alignItems: 'center',
  },
  barcodeTitle: text(fonts.semibold, 12, 16, colors.muted, {
    letterSpacing: 1.2,
    textAlign: 'center',
  }),
  barcodeCodeMargin: { alignSelf: 'stretch', paddingTop: 10 },
  barcodeCodeBox: {
    borderWidth: 1,
    borderColor: colors.barcodeBorder,
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: 17,
    paddingVertical: 9,
    alignItems: 'center',
  },
  barcodeCodeText: text(fonts.regular, 12, 18, colors.text, {
    letterSpacing: 0.3,
    textAlign: 'center',
  }),
  smallCopyMargin: { paddingTop: 10 },
  smallCopyButton: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingTop: 2 },
  smallCopyText: text(fonts.semibold, 12, 16, colors.wine, {
    letterSpacing: 0.48,
    textAlign: 'center',
  }),

  /* Como pagar: p17 gap8 radius12 */
  howCard: {
    ...hairline,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 17,
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  howTitle: { ...textStyles.cardTitle, color: colors.text, alignSelf: 'stretch' },
  howList: { alignSelf: 'stretch', gap: 6 },
  howLine: { ...textStyles.caption, color: colors.muted },

  /* Aviso: p17 gap4 radius12 */
  warningCard: {
    backgroundColor: colors.beige,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    borderRadius: 12,
    padding: 17,
    gap: 4,
  },
  warningHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  warningTitle: { ...textStyles.body, color: colors.brown, flexShrink: 1 },
  warningText: text(fonts.regular, 12, 18, colors.muted),

  /* Pagamento seguro: gap4 */
  secureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  secureTextWrap: { paddingLeft: 4, flexShrink: 1 },
  secureText: text(fonts.regular, 13, 22, colors.muted),

  /* Link voltar: h22 */
  backLinkRow: { minHeight: 22, alignItems: 'center', justifyContent: 'flex-start' },
  backLinkText: text(fonts.semibold, 14, 22, colors.wine),

}));

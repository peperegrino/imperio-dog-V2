import { useState } from 'react';
import {
  View, Text, StyleSheet, Pressable, Image,
  ScrollView, useWindowDimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

const slides = [
  {
    tag: '01 / BEM-VINDO',
    title: 'Um ref\u00fagio para quem voc\u00ea ama.',
    description: 'Uma experi\u00eancia exclusiva de cuidado, conforto e carinho para o seu melhor amigo.',
    icon: 'paw',
    detail: 'CUIDADO EM CADA DETALHE'
  },
  {
    tag: '02 / SEUS COMPANHEIROS',
    title: 'Seu pet, sempre por perto.',
    description: 'Gerencie seus pets, acompanhe os servi\u00e7os e compartilhe suas experi\u00eancias.',
    icon: 'heart',
    detail: 'MAIS PROXIMIDADE E CARINHO'
  },
  {
    tag: '03 / FACILIDADE',
    title: 'Tudo sob controle.',
    description: 'Consulte cobran\u00e7as, boletos e hist\u00f3rico em um s\u00f3 lugar, com praticidade.',
    icon: 'wallet',
    detail: 'SIMPLICIDADE NO SEU DIA A DIA'
  }
];

function Illustration({ type }) {
  return (
    <Svg width={112} height={112} viewBox="0 0 100 100">
      {type === 'paw' ? (
        <>
          <Circle cx="20" cy="38" r="9" fill="#E6C8A5" />
          <Circle cx="39" cy="23" r="10" fill="#E6C8A5" />
          <Circle cx="62" cy="23" r="10" fill="#E6C8A5" />
          <Circle cx="81" cy="38" r="9" fill="#E6C8A5" />
          <Path d="M50 40 C36 40 31 54 23 66 C12 86 35 91 50 81 C65 91 88 86 77 66 C69 54 64 40 50 40Z" fill="#E6C8A5" />
        </>
      ) : type === 'heart' ? (
        <Path d="M50 83 L17 50 C-5 20 32 3 50 30 C68 3 105 20 83 50 Z" fill="#E6C8A5" />
      ) : (
        <>
          <Rect x="10" y="24" width="80" height="59" rx="12" stroke="#E6C8A5" strokeWidth="5" fill="none" />
          <Path d="M16 24 L70 10 L78 24" stroke="#E6C8A5" strokeWidth="5" strokeLinejoin="round" fill="none" />
          <Rect x="60" y="43" width="34" height="23" rx="7" fill="#E6C8A5" />
          <Circle cx="72" cy="54" r="3" fill="#722F37" />
        </>
      )}
    </Svg>
  );
}

export default function OnboardingScreen({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [finishing, setFinishing] = useState(false);
  const { width } = useWindowDimensions();
  const desktop = width >= 850;
  const slide = slides[index];

  async function finish() {
    if (finishing) return;
    setFinishing(true);
    try {
      await onFinish();
    } catch {
      setFinishing(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.container, desktop && styles.desktop]}>
          <View style={styles.header}>
            <Image
              source={require('../../assets/images/logo-imperio-dog.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Pressable onPress={finish} disabled={finishing} style={styles.skip}>
              <Text style={styles.skipText}>Pular</Text>
            </Pressable>
          </View>

          <View style={[styles.card, desktop && styles.desktopCard]}>
            <View style={[styles.visual, desktop && styles.desktopVisual]}>
              <View style={styles.outerCircle}>
                <View style={styles.innerCircle}>
                  <Illustration type={slide.icon} />
                </View>
              </View>
              <Text style={styles.detail}>{slide.detail}</Text>
            </View>

            <View style={[styles.content, desktop && styles.desktopContent]}>
              <Text style={styles.tag}>{slide.tag}</Text>
              <Text style={[styles.title, desktop && styles.desktopTitle]}>
                {slide.title}
              </Text>
              <Text style={styles.description}>{slide.description}</Text>

              <View style={styles.dots}>
                {slides.map((item, i) => (
                  <Pressable
                    key={item.tag}
                    onPress={() => setIndex(i)}
                    accessibilityLabel={'Etapa ' + (i + 1)}
                    hitSlop={10}
                    style={[styles.dot, i === index && styles.activeDot]}
                  />
                ))}
              </View>

              <Pressable
                disabled={finishing}
                style={styles.button}
                onPress={() => index === 2 ? finish() : setIndex(index + 1)}
              >
                <Text style={styles.buttonText}>
                  {index === 2 ? 'Come\u00e7ar' : 'Continuar'}
                </Text>
                <Text style={styles.arrow}>{'\u2192'}</Text>
              </Pressable>

              <Pressable
                style={styles.back}
                onPress={() => index > 0 && setIndex(index - 1)}
                disabled={index === 0}
              >
                <Text style={[styles.backText, index === 0 && { opacity: 0 }]}>
                  Voltar
                </Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.footer}>
            {'IMP\u00c9RIO DOG RESORT'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FAF8F5' },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 460, alignSelf: 'center' },
  desktop: { maxWidth: 960 },
  header: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 20
  },
  logo: { width: 135, height: 65 },
  skip: { paddingVertical: 12, paddingHorizontal: 16 },
  skipText: {
    color: '#722F37', fontSize: 14,
    fontFamily: 'PlusJakartaSans_600SemiBold'
  },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 28,
    overflow: 'hidden', borderWidth: 1, borderColor: '#E8DED3'
  },
  desktopCard: { flexDirection: 'row', minHeight: 490 },
  visual: {
    minHeight: 230, padding: 24,
    backgroundColor: '#722F37',
    alignItems: 'center', justifyContent: 'center'
  },
  desktopVisual: { flex: 1, minHeight: 490 },
  outerCircle: {
    width: 174, height: 174, borderRadius: 87,
    borderWidth: 1, borderColor: '#B58B63',
    alignItems: 'center', justifyContent: 'center'
  },
  innerCircle: {
    width: 146, height: 146, borderRadius: 73,
    backgroundColor: '#61262E',
    alignItems: 'center', justifyContent: 'center'
  },
  detail: {
    color: '#E6C8A5', fontSize: 9, letterSpacing: 2,
    marginTop: 20, textAlign: 'center',
    fontFamily: 'PlusJakartaSans_600SemiBold'
  },
  content: { padding: 26 },
  desktopContent: { flex: 1, padding: 40, justifyContent: 'center' },
  tag: {
    fontSize: 10, letterSpacing: 2, color: '#92704C',
    fontFamily: 'PlusJakartaSans_700Bold', marginBottom: 12
  },
  title: {
    fontSize: 29, lineHeight: 38, color: '#4A1F25',
    fontFamily: 'PlusJakartaSans_700Bold'
  },
  desktopTitle: { fontSize: 38, lineHeight: 48 },
  description: {
    fontSize: 14, lineHeight: 24, color: '#66564E',
    fontFamily: 'PlusJakartaSans_400Regular', marginTop: 14
  },
  dots: {
    flexDirection: 'row', gap: 8,
    alignItems: 'center', marginVertical: 25
  },
  dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: '#E1D5C8' },
  activeDot: { width: 28, backgroundColor: '#722F37' },
  button: {
    backgroundColor: '#722F37', borderRadius: 14,
    minHeight: 54, paddingHorizontal: 20,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between'
  },
  buttonText: {
    color: '#FFFFFF', fontSize: 15,
    fontFamily: 'PlusJakartaSans_600SemiBold'
  },
  arrow: { color: '#FFFFFF', fontSize: 23 },
  back: { alignItems: 'center', paddingTop: 16 },
  backText: {
    color: '#722F37', fontSize: 13,
    fontFamily: 'PlusJakartaSans_500Medium'
  },
  footer: {
    textAlign: 'center', color: '#92704C',
    fontSize: 10, letterSpacing: 3, marginTop: 22,
    fontFamily: 'PlusJakartaSans_600SemiBold'
  }
});

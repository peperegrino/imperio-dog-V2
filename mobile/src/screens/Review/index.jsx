import { useState } from 'react';
import { useResource, ResourceState } from '../../components/ConnectedUI';
import {
  View, Text, TextInput, Pressable, ScrollView,
  StyleSheet, Image, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import ScreenHeader from '../../components/ScreenHeader';

export default function ReviewScreen({ navigation, route }) {
  const resource = useResource('/charges/my-charges');
  const account = useResource('/account/me');
  const charges = Array.isArray(resource.data)
    ? resource.data.filter(c => c.status !== 'CANCELED')
    : [];
  const [selectedId, setSelectedId] = useState(route.params?.charge?.id ?? null);
  const charge = charges.find(c => c.id === selectedId);
  const [rating, setRating] = useState(null);
  const [liked, setLiked] = useState(null);
  const [comment, setComment] = useState('');
  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function pickPhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.4,
        base64: true,
        allowsEditing: true,
        aspect: [4, 3],
      });

      if (!result.canceled) {
        const asset = result.assets[0];
        if (!asset.base64 || asset.base64.length > 1000000) {
          setMessage('Escolha uma foto menor.');
          return;
        }
        setPhoto('data:image/jpeg;base64,' + asset.base64);
        setMessage('');
      }
    } catch {
      setMessage('N\u00e3o foi poss\u00edvel selecionar a foto.');
    }
  }

  async function submit() {
    if (!charge?.id || !account.data?.id || charge.status === 'CANCELED') {
      setMessage('Servi\u00e7o indispon\u00edvel para avalia\u00e7\u00e3o.');
      return;
    }

    if (rating === null || liked === null) {
      setMessage('Selecione uma nota e sua opini\u00e3o.');
      return;
    }

    setSaving(true);
    setMessage('');

    try {
      await AsyncStorage.setItem(
        '@imperio-dog/review/' + account.data.id + '/' + charge.id,
        JSON.stringify({
          chargeId: charge.id,
          rating,
          liked,
          comment: comment.trim(),
          photo,
          createdAt: new Date().toISOString(),
        })
      );
      setSaved(true);
    } catch {
      setMessage('N\u00e3o foi poss\u00edvel salvar. Tente novamente.');
    } finally {
      setSaving(false);
    }
  }

  const back = () => navigation.canGoBack()
    ? navigation.goBack()
    : navigation.navigate('Home');

  return (
    <SafeAreaView style={s.safe}>
      <ScreenHeader
        title={'Avaliar servi\u00e7o'}
        onBack={back}
      />

      <ScrollView
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {saved ? (
          <View style={s.card}>
            <Text style={s.success}>{'\u2713'}</Text>
            <Text style={s.title}>{'Obrigado pela avalia\u00e7\u00e3o!'}</Text>
            <Text style={s.body}>
              Sua opini\u00e3o foi salva neste dispositivo.
            </Text>
            <Pressable style={s.button} onPress={back}>
              <Text style={s.buttonText}>Voltar</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={s.hero}>
              <Text style={s.eyebrow}>{'IMP\u00c9RIO DOG RESORT'}</Text>
              <Text style={s.heroTitle}>{'Sua opini\u00e3o importa!'}</Text>
              <Text style={s.heroBody}>
                Conte como foi a experi&ecirc;ncia do seu pet conosco.
              </Text>
            </View>

            <View style={s.card}>
              <Text style={s.label}>{'SERVI\u00c7O CONTRATADO'}</Text>
              <Text style={s.body}>{'Selecione o servi\u00e7o que deseja avaliar.'}</Text>
              <ResourceState resource={resource} />
              <ResourceState resource={account} />
              {!resource.loading && !resource.error && charges.length === 0 && (
                <Text style={s.body}>{'Nenhum servi\u00e7o dispon\u00edvel para avalia\u00e7\u00e3o.'}</Text>
              )}
              {charges.map(item => (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selectedId === item.id }}
                  onPress={() => {
                    setSelectedId(item.id);
                    setMessage('');
                  }}
                  style={[
                    s.serviceOption,
                    selectedId === item.id && s.selected
                  ]}
                >
                  <Text style={s.choiceText}>
                    {selectedId === item.id ? '\u25CF ' : '\u25CB '}
                    {item.serviceName || 'Servico'}
                  </Text>
                  <Text style={s.body}>
                    {item.petName || 'Seu pet'} {'\u00b7'} #{item.id}
                  </Text>
                  {item.issuanceState === 'SIMULATED' && (
                    <Text style={s.body}>{'Servi\u00e7o de demonstra\u00e7\u00e3o'}</Text>
                  )}
                </Pressable>
              ))}
            </View>

            <View style={s.card}>
              <Text style={s.title}>{'Como foi sua experi\u00eancia?'}</Text>

              <View style={s.stars}>
                {[1, 2, 3, 4, 5].map(n => (
                  <Pressable
                    key={n}
                    accessibilityRole="button"
                    accessibilityLabel={n + ' estrelas'}
                    onPress={() => setRating(rating === n ? 0 : n)}
                    style={s.starButton}
                  >
                    <Text style={[
                      s.star,
                      { color: rating >= n ? '#B58B63' : '#DDD3C8' }
                    ]}>{'\u2605'}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={s.rating}>
                {rating === null
                  ? 'Selecione sua nota'
                  : rating + '/5 - ' + [
                    'Pessima', 'Ruim', 'Regular',
                    'Boa', 'Muito boa', 'Excelente'
                  ][rating]}
              </Text>

              <View style={s.choices}>
                {[true, false].map(value => (
                  <Pressable
                    key={String(value)}
                    accessibilityRole="button"
                    onPress={() => setLiked(value)}
                    style={[s.choice, liked === value && s.selected]}
                  >
                    <Text style={s.choiceText}>
                      {value ? 'Gostei' : 'N\u00e3o gostei'}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={s.title}>Conte mais</Text>

              <TextInput
                multiline
                maxLength={1000}
                value={comment}
                onChangeText={setComment}
                placeholder={'O que voc\u00ea achou do nosso servi\u00e7o?'}
                placeholderTextColor="#91847D"
                style={s.input}
              />

              <Text style={s.counter}>{comment.length}/1000</Text>

              <Pressable
                accessibilityRole="button"
                style={s.photoButton}
                onPress={pickPhoto}
              >
                {photo ? (
                  <Image source={{ uri: photo }} style={s.photo} />
                ) : (
                  <Text style={s.photoIcon}>{'\uD83D\uDCF7'}</Text>
                )}
                <Text style={s.choiceText}>
                  {photo ? 'Alterar foto' : 'Adicionar foto'}
                </Text>
                <Text style={s.body}>Opcional</Text>
              </Pressable>

              {photo && (
                <Pressable onPress={() => setPhoto(null)}>
                  <Text style={s.remove}>Remover foto</Text>
                </Pressable>
              )}
            </View>

            {!!message && <Text style={s.error}>{message}</Text>}

            <Pressable
              accessibilityRole="button"
              disabled={saving}
              onPress={submit}
              style={s.button}
            >
              {saving
                ? <ActivityIndicator color="#FFFFFF" />
                : <Text style={s.buttonText}>{'Enviar avalia\u00e7\u00e3o'}</Text>}
            </Pressable>

            <Text style={s.footer}>
              {'Avalia\u00e7\u00e3o armazenada localmente neste dispositivo.'}
            </Text>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FAF8F5' },
  content: {
    width: '100%', maxWidth: 720, alignSelf: 'center',
    padding: 16, paddingBottom: 40, gap: 16,
  },
  hero: {
    backgroundColor: '#722F37', borderRadius: 20,
    padding: 24, gap: 10,
  },
  eyebrow: {
    color: '#DFC3A4', fontSize: 11,
    letterSpacing: 1.5, fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  heroTitle: {
    color: '#FFFFFF', fontSize: 25, lineHeight: 34,
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  heroBody: {
    color: '#F5E6E6', fontSize: 14, lineHeight: 22,
    fontFamily: 'PlusJakartaSans_400Regular',
  },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 18,
    borderWidth: 1, borderColor: '#EAE2DB',
    padding: 18, gap: 14,
  },
  label: {
    color: '#B58B63', fontSize: 11,
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  title: {
    color: '#332522', fontSize: 17, lineHeight: 24,
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  body: {
    color: '#80736C', fontSize: 13, lineHeight: 20,
    fontFamily: 'PlusJakartaSans_400Regular',
  },
  stars: {
    flexDirection: 'row', justifyContent: 'center', gap: 4,
  },
  starButton: { paddingHorizontal: 3, paddingVertical: 5 },
  star: { fontSize: 36 },
  rating: {
    textAlign: 'center', color: '#722F37',
    fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14,
  },
  choices: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  choice: {
    flex: 1, borderWidth: 1, borderColor: '#E4DAD2',
    borderRadius: 12, padding: 14, alignItems: 'center',
  },
  selected: { borderColor: '#722F37', backgroundColor: '#F5E8E9' },
  choiceText: {
    color: '#722F37', fontSize: 14,
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  input: {
    borderWidth: 1, borderColor: '#E4DAD2',
    backgroundColor: '#FAF8F5', borderRadius: 12,
    minHeight: 110, padding: 14, textAlignVertical: 'top',
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14, color: '#332522',
  },
  serviceOption: {
    borderWidth: 1,
    borderColor: '#E4DAD2',
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  counter: { textAlign: 'right', fontSize: 11, color: '#80736C' },
  photoButton: {
    borderWidth: 1, borderStyle: 'dashed',
    borderColor: '#B58B63', borderRadius: 14,
    alignItems: 'center', padding: 20, gap: 8,
  },
  photoIcon: { fontSize: 28 },
  photo: { width: '100%', height: 180, borderRadius: 10 },
  remove: { textAlign: 'center', color: '#722F37', fontSize: 13 },
  button: {
    backgroundColor: '#722F37', padding: 16,
    borderRadius: 12, alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF', fontSize: 15,
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  error: { color: '#A63D40', fontSize: 13 },
  footer: {
    color: '#91847D', textAlign: 'center', fontSize: 11,
  },
  success: {
    color: '#39865A', fontSize: 48, textAlign: 'center',
  },
});

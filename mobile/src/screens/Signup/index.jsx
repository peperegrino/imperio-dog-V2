import { useState, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  FlatList,
  TextInput,
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SvgXml } from 'react-native-svg';

import Button from '../../components/Button';
import Input from '../../components/Input';
import LogoHeader from '../../components/LogoHeader';
import { api } from '../../services/api';
import { showConfirm } from '../../utils/alert';
import { useStyles } from './styles';

const addressFields = [
  ['phone', 'Telefone'], ['cpf', 'CPF'], ['zipCode', 'CEP'],
  ['streetName', 'Rua'], ['streetNumber', 'Número'], ['neighborhood', 'Bairro'],
  ['city', 'Cidade'], ['federalUnit', 'UF'],
];

function isValidCpf(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (!/^\d{11}$/.test(digits) || /^([0-9])\1{10}$/.test(digits)) return false;

  const digitAt = (length) => {
    const sum = digits
      .slice(0, length)
      .split('')
      .reduce((total, digit, index) => total + Number(digit) * (length + 1 - index), 0);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  return digitAt(9) === Number(digits[9]) && digitAt(10) === Number(digits[10]);
}

export default function SignupScreen({ navigation }) {
  const styles = useStyles();
  const [errors, setErrors] = useState({});
  const clearError = key => setErrors(previous => ({ ...previous, [key]: undefined, form: undefined }));
  const [address, setAddress] = useState({});
  const [cities, setCities] = useState([]);
  const [picker, setPicker] = useState(null);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedUf, setSelectedUf] = useState('');
  const [citiesLoading, setCitiesLoading] = useState(true);
  const states = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

  const [cityError, setCityError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome')
      .then(response => {
        if (!response.ok) throw new Error('IBGE');
        return response.json();
      })
      .then(data => {
        if (active) setCities(data.map(city => ({
          id: city.id,
          name: city.nome,
          uf: city.microrregiao?.mesorregiao?.UF?.sigla ||
              city['regiao-imediata']?.['regiao-intermediaria']?.UF?.sigla
        })).filter(city => city.uf));
      })
      .catch(() => { if (active) setCityError(true); })
      .finally(() => { if (active) setCitiesLoading(false); });
    return () => { active = false; };
  }, []);

  const normalize = text => String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();


  const matchingCities = cities.filter(city =>
    (!selectedUf || city.uf === selectedUf) &&
    normalize(city.name).includes(normalize(query.trim()))
  );

  function openPicker(type) {
    setQuery('');
    setSelectedUf(address.federalUnit || '');
    setPicker(type);
  }

  function selectCity(city) {
    setAddress(previous => ({ ...previous, city: city.name, federalUnit: city.uf }));
    setErrors(previous => ({ ...previous, city: undefined, federalUnit: undefined, form: undefined }));
    setPicker(null);
  }

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasChanges = Boolean(name || email || password || confirmPassword || Object.values(address).some(Boolean));

  async function discardSignup() {
    if (hasChanges && !(await showConfirm(
      'Descartar cadastro?',
      'Os dados preenchidos serão perdidos.',
    ))) {
      return;
    }
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace('Login');
    }
  }

  async function updateAddress(key, value) {
    clearError(key);
    if (key === 'cpf') {
      value = value.replace(/\D/g, '').slice(0, 11)
        .replace(/^(\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
        .replace(/(\.\d{3})(\d)/, '$1-$2');
    }
    if (key === 'phone') {
      const d = value.replace(/\D/g, '').slice(0, 11);
      value = d.length <= 2 ? d : '(' + d.slice(0, 2) + ') ' +
        d.slice(2, d.length === 11 ? 7 : 6) +
        (d.length > 6 ? '-' + d.slice(d.length === 11 ? 7 : 6) : '');
    }
    if (key === 'zipCode') {
      value = value.replace(/\D/g, '').slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2');
    }
    if (key === 'federalUnit') {
      value = value.replace(/[^a-z]/gi, '').toUpperCase().slice(0, 2);
      setAddress(previous => ({ ...previous, federalUnit: value, city: previous.federalUnit === value ? previous.city : '' }));
      return;
    }
    if (key === 'streetNumber') value = value.replace(/\D/g, '').slice(0, 7);

    if (key === 'city') {
      setAddress(previous => ({ ...previous, city: value }));
      return;
    }
    setAddress(previous => ({ ...previous, [key]: value }));

    if (key === 'zipCode' && value.length === 9) {
      try {
        const response = await fetch('https://viacep.com.br/ws/' + value.replace(/\D/g, '') + '/json/');
        const data = await response.json();
        if (data.erro) return;
        setAddress(previous => previous.zipCode !== value ? previous : ({
          ...previous,
          streetName: data.logradouro || previous.streetName || '',
          neighborhood: data.bairro || previous.neighborhood || '',
          city: data.localidade || '',
          federalUnit: data.uf || '',
        }));
      } catch {
        // Manual address entry remains available.
      }
    }
  }

  async function createAccount() {
    if (isSubmitting) {
      return;
    }

    const normalizedEmail = email.trim();
    const next = {};
    const phoneDigits = String(address.phone || '').replace(/\D/g, '');

    if (!name.trim() || name.trim().length > 40)
      next.name = 'Informe seu nome (ate 40 caracteres).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 200)
      next.email = 'Informe um e-mail valido.';
    if (password.length < 12 || password.length > 72)
      next.password = 'Use entre 12 e 72 caracteres.';
    if (!confirmPassword || password !== confirmPassword)
      next.confirmPassword = 'As senhas devem ser iguais.';
    if (![10, 11].includes(phoneDigits.length))
      next.phone = 'Informe o telefone com DDD.';
    if (!isValidCpf(address.cpf))
      next.cpf = 'CPF invalido. Confira os numeros.';
    if (!/^\d{8}$/.test(String(address.zipCode || '').replace(/\D/g, '')))
      next.zipCode = 'Informe os 8 digitos do CEP.';
    if (!address.streetName?.trim() || address.streetName.trim().length > 33)
      next.streetName = 'Informe a rua (ate 33 caracteres).';
    if (!/^\d{1,7}$/.test(String(address.streetNumber || '').trim()))
      next.streetNumber = 'Informe o numero.';
    if (!address.neighborhood?.trim() || address.neighborhood.trim().length > 100)
      next.neighborhood = 'Informe o bairro.';
    if (!address.city?.trim() || address.city.trim().length > 40)
      next.city = 'Informe a cidade.';
    if (!states.includes(String(address.federalUnit || '').trim()))
      next.federalUnit = 'Informe a UF.';

    setErrors(next);
    if (Object.keys(next).length) return;

    setIsSubmitting(true);
    try {
      await api.post('/auth/register', {
        name: name.trim(),
        email: normalizedEmail,
        password,
        ...address,
        phone: phoneDigits,
        cpf: address.cpf.replace(/\D/g, ''),
        zipCode: address.zipCode.replace(/\D/g, ''),
      });
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login', params: { registrationComplete: true } }],
      });
    } catch (error) {
      const message = error.message || 'Tente novamente mais tarde.';
      const normalized = message.toLowerCase();
      const duplicate = error.status === 409 || /cadastrad|duplicad|existente|em uso/.test(normalized);
      if (duplicate && normalized.includes('cpf')) {
        setErrors({ cpf: 'Este CPF ja possui cadastro.' });
      } else if (duplicate && /email|e-mail/.test(normalized)) {
        setErrors({ email: 'Este e-mail ja possui cadastro.' });
      } else {
        setErrors({ form: message });
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.safeArea}>
      <View pointerEvents="none" style={styles.headerOverlay} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <LogoHeader />

          <View style={styles.formCard}>
            <Text style={styles.title}>Criar conta</Text>
            <Text style={styles.description}>Preencha seus dados para começar.</Text>
<Text style={styles.sectionTitle}>01 - Dados de acesso</Text>

            <View style={styles.field}>
              <Input
                label="Nome completo"
                value={name}
                error={errors.name}
                onChangeText={value => { setName(value); clearError("name"); }}
                placeholder="Digite seu nome"
                autoCapitalize="words"
              />
            </View>
            <View style={styles.field}>
              <Input
                label="E-mail"
                value={email}
                error={errors.email}
                onChangeText={value => { setEmail(value); clearError("email"); }}
                placeholder="ex: mariana@exemplo.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.field}>
              <Input
                label="Senha"
                value={password}
                error={errors.password}
                onChangeText={value => { setPassword(value); clearError("password"); }}
                placeholder="Crie uma senha"
                secureTextEntry={!showPassword}
                onToggleSecure={() => setShowPassword((visible) => !visible)}
              />
            </View>
            <View style={styles.field}>
              <Input
                label="Confirmar senha"
                value={confirmPassword}
                error={errors.confirmPassword}
                onChangeText={value => { setConfirmPassword(value); clearError("confirmPassword"); }}
                placeholder="Digite a senha novamente"
                secureTextEntry={!showConfirmPassword}
                onToggleSecure={() => setShowConfirmPassword((visible) => !visible)}
              />
            </View>

            

            <Text style={styles.sectionTitle}>02 - Dados pessoais</Text>
            <View style={styles.fieldRow}>
              {addressFields.slice(0, 2).map(([key, label]) => (
                <View key={key} style={[styles.field, { flex: 1, minWidth: 0 }]}>
                  <Input label={label} error={errors[key]} value={address[key] || ''}
                    keyboardType="number-pad"
                    onChangeText={value => updateAddress(key, value)} />
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>03 - Endereço</Text>
            {[addressFields.slice(2, 4), addressFields.slice(4, 6)].map((group, index) => (
              <View key={index} style={styles.fieldRow}>
                {group.map(([key, label]) => (
                  <View key={key} style={[styles.field, { flex: ['zipCode', 'streetNumber'].includes(key) ? 0.65 : 1, minWidth: 0 }]}>
                    <Input label={label} error={errors[key]} value={address[key] || ''}
                      keyboardType={['zipCode', 'streetNumber'].includes(key) ? 'number-pad' : 'default'}
                      onChangeText={value => updateAddress(key, value)} />
                  </View>
                ))}
              </View>
            ))}

            <View style={styles.fieldRow}>
              {[['city', 'Cidade'], ['federalUnit', 'UF']].map(([key, label]) => (
                <View key={key} style={[styles.field, { flex: key === 'city' ? 1 : 0.4, minWidth: 0 }]}>
                  {cityError ? (
                    <Input label={label} error={errors[key]} value={address[key] || ''}
                      onChangeText={value => updateAddress(key, value)} />
                  ) : (
                    <>
                      <Text style={styles.pickerLabel}>{label}</Text>
                      <Pressable accessibilityRole="button" onPress={() => openPicker(key)}
                        style={[styles.pickerField, errors[key] && { borderWidth: 1, borderColor: '#A63D40' }]}>
                        <Text numberOfLines={1} style={styles.pickerValue}>
                          {address[key] || 'Selecionar'}
                        </Text>
                        <Text style={{ color: '#722F37' }}>{'\u2304'}</Text>
                      </Pressable>
                      {errors[key] ? <Text style={styles.pickerError}>{errors[key]}</Text> : null}
                    </>
                  )}
                </View>
              ))}
            </View>
            {cityError && <Text style={styles.pickerError}>Consulta indisponível. Informe a cidade e UF manualmente.</Text>}

{errors.form ? <Text accessibilityLiveRegion="polite" style={{ color: '#A63D40', padding: 12, marginTop: 16, backgroundColor: '#FCEEEE', borderRadius: 10 }}>{errors.form}</Text> : null}
<View style={styles.submitButton}>
              <Button
                label={isSubmitting ? 'Criando conta...' : 'Criar conta'}
                onPress={createAccount}
                disabled={isSubmitting}
              />
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={discardSignup}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelLabel}>Voltar para o login</Text>
            </Pressable>
          </View>
        </ScrollView>

      </KeyboardAvoidingView>

      <Modal visible={Boolean(picker)} transparent animationType="slide"
        onRequestClose={() => setPicker(null)}>
        <View style={styles.modalOverlay}>
          <Pressable style={{ flex: 1 }} onPress={() => setPicker(null)} accessibilityLabel="Fechar seletor" />
          <View style={[styles.modalSheet, picker === 'city' && !citiesLoading && matchingCities.length <= 5 && { height: undefined, minHeight: 320, maxHeight: '82%' }]}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{picker === 'federalUnit' ? 'Estado' : 'Cidade'}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={() => setPicker(null)} style={{ padding: 12 }}>
                <SvgXml width={22} height={22} xml={'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#722F37" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>'} />
              </Pressable>
            </View>

            {picker === 'federalUnit' ? (
              <FlatList data={states} keyExtractor={item => item}
                renderItem={({ item }) => (
                  <Pressable style={styles.optionRow} onPress={() => {
                    setAddress(previous => ({ ...previous, federalUnit: item, city: previous.federalUnit === item ? previous.city : '' }));
                    clearError('federalUnit');
                    setSelectedUf(item);
                    setQuery('');
                    setPicker('city');
                  }}>
                    <Text style={styles.optionText}>{item}</Text>
                    <View style={[styles.radio, address.federalUnit === item && styles.radioSelected]} />
                  </Pressable>
                )} />
            ) : (
              <>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}
                  style={{ flexGrow: 0, marginBottom: 16 }}
                  keyboardShouldPersistTaps="handled">
                  {['', ...(selectedUf ? [selectedUf] : []), ...states.filter(uf => uf !== selectedUf)].map(uf => (
                    <Pressable key={uf || 'all'} onPress={() => setSelectedUf(uf)}
                      style={[styles.ufChip, selectedUf === uf && styles.ufChipActive]}>
                      <Text style={{ color: selectedUf === uf ? '#FFFFFF' : '#722F37' }}>
                        {uf || 'Todos'}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>

                <View style={[styles.searchBox, searchFocused && styles.searchBoxFocused]}>
                  <SvgXml width={20} height={20} xml={'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#722F37" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></svg>'} />
                  <TextInput style={[styles.searchInput, Platform.OS === 'web' && { outlineStyle: 'none' }]}
                    value={query} onChangeText={setQuery}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    placeholder="Buscar cidade..."
                    placeholderTextColor="#8A7772" />
                  {query ? <Pressable accessibilityLabel="Limpar pesquisa" onPress={() => setQuery('')}>
                    <Text style={{ color: '#722F37', fontSize: 20 }}>{'\u00d7'}</Text>
                  </Pressable> : null}
                </View>

                <Text style={styles.resultsCount}>{matchingCities.length} cidades encontradas</Text>

                {citiesLoading ? (
                  <ActivityIndicator color="#722F37" style={{ margin: 24 }} />
                ) : (
                  <FlatList data={matchingCities}
                    keyExtractor={item => String(item.id)}
                    keyboardShouldPersistTaps="handled"
                    initialNumToRender={20}
                    renderItem={({ item }) => (
                      <Pressable style={styles.optionRow} onPress={() => selectCity(item)}>
                        <Text style={styles.optionText}>{item.name} - {item.uf}</Text>
                        <View style={[styles.radio, address.city === item.name && address.federalUnit === item.uf && styles.radioSelected]} />
                      </Pressable>
                    )}
                    ListEmptyComponent={
                      <View style={{ padding: 24, alignItems: 'center' }}>
                        <Text style={styles.modalTitle}>Nenhuma cidade encontrada</Text>
                        <Text style={styles.resultsCount}>Confira a pesquisa ou selecione outro estado.</Text>
                      </View>
                    } />
                )}
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

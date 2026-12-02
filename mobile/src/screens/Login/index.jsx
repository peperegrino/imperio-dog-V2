import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../../components/Button';
import Svg, { Path } from 'react-native-svg';
import Checkbox from '../../components/Checkbox';
import Input from '../../components/Input';
import LogoHeader from '../../components/LogoHeader';
import RoleTabs from '../../components/RoleTabs';
import SecurityFooter from '../../components/SecurityFooter';
import { useAuth } from '../../contexts/AuthContext';
import { ApiError } from '../../services/api';
import { showAlert } from '../../utils/alert';
import { useStyles } from './styles';

export default function LoginScreen({ navigation, route, onOpenOnboarding }) {
  const styles = useStyles();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [perfilAtivo, setPerfilAtivo] = useState('tutor');
  const [lembrar, setLembrar] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');
  const { signIn } = useAuth();

  useEffect(() => {
    if (route.params?.registrationComplete) {
      showAlert('Cadastro realizado', 'Sua conta foi criada. Entre com seu e-mail e senha.');
      navigation.setParams({ registrationComplete: false });
    }
  }, [navigation, route.params?.registrationComplete]);

  async function entrar() {
    if (isSubmitting) {
      return;
    }

    setLoginError('');
    if (!email.trim() || !senha) {
      setLoginError('Informe seu e-mail e sua senha.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setLoginError('Digite um endereço de e-mail válido.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signIn(email.trim(), senha, lembrar, perfilAtivo === 'equipe' ? 'ADMIN' : 'CLIENT');
    } catch (error) {
      const message = error instanceof ApiError && error.status === 401
        ? 'Confira o e-mail e a senha e tente novamente.'
        : error.message || 'Tente novamente mais tarde.';
      setLoginError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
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
          <View style={styles.onboardingHeader}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar para a apresentacao"
              disabled={isSubmitting}
              onPress={onOpenOnboarding}
              style={styles.onboardingBack}
            >
              <Svg width={21} height={21} viewBox="0 0 24 24">
                <Path
                  d="M19 12H5M12 19L5 12L12 5"
                  stroke="#722F37"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </Svg>
              <Text style={styles.onboardingBackText}>Voltar</Text>
            </Pressable>
          </View>

          <LogoHeader />

          <View style={styles.formCard}>
            <RoleTabs
              activeRole={perfilAtivo}
              disabled={isSubmitting}
              onChange={(role) => {
                setPerfilAtivo(role);
                setLoginError('');
              }}
            />
            <View style={styles.emailField}>
              <Input
                label="E-mail cadastrado"
                value={email}
                onChangeText={setEmail}
                placeholder="ex: mariana98@exemplo.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.passwordField}>
              <Input
                label="Senha de acesso"
                value={senha}
                onChangeText={setSenha}
                placeholder="Digite sua senha"
                secureTextEntry={!mostrarSenha}
                onToggleSecure={() => setMostrarSenha((visible) => !visible)}
              />
            </View>
            <View style={styles.optionsRow}>
              <Checkbox checked={lembrar} onPress={() => setLembrar((value) => !value)} />
              <Text style={styles.rememberLabel}>Manter sessão</Text>
            </View>
            {!!loginError && (
              <Text accessibilityRole="alert" style={styles.loginError}>{loginError}</Text>
            )}
            <View style={styles.submitButton}>
              <Button
                label={isSubmitting ? 'Entrando...' : 'Entrar no Resort'}
                onPress={entrar}
                disabled={isSubmitting}
              />
            </View>
            <Pressable
              accessibilityRole="link"
              onPress={() => navigation.navigate('Signup')}
              style={styles.signupRow}
            >
              <Text style={styles.signupCopy}>Ainda não tem uma conta? </Text>
              <Text style={styles.signupLink}>Cadastre-se</Text>
            </Pressable>
          </View>

          <View style={styles.footerSpacer} />
          <SecurityFooter />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

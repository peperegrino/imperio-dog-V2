import { createResponsiveStyles, useTextStyles } from '../../theme/textStyles';
import ScreenHeader from '../ScreenHeader';
import useResponsive from '../../hooks/useResponsive';
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppNavigation from "../AppNavigation";
import { useAuth } from "../../contexts/AuthContext";
import { api } from "../../services/api";

export const money = (value) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
export const date = (value) =>
  value ? value.slice(0, 10).split("-").reverse().join("/") : "Não informado";
export const statusLabel = {
  PENDING: "Pendente",
  PAYMENT_IN_PROCESS: "Em processamento",
  PAID: "Pago",
  OVERDUE: "Vencido",
  CANCELED: "Cancelado",
};
export function useResource(path) {
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(Boolean(path));
  const reload = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    setError("");
    try {
      setData(await api.get(path));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [path]);
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );
  return { data, error, loading, reload };
}
export function Action({ title, onPress, disabled = false }) {
  const s = useConnectedStyles();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[s.button, disabled && { opacity: 0.5 }]}
    >
      <Text style={s.buttonText}>{title}</Text>
    </Pressable>
  );
}
export function Field({
  label,
  value,
  onChangeText,
  secret = false,
  ...props
}) {
  const s = useConnectedStyles();
  return (
    <View style={s.field}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={String(value ?? "")}
        onChangeText={onChangeText}
        secureTextEntry={secret}
        style={s.input}
        {...props}
      />
    </View>
  );
}
export function Card({ children }) {
  const s = useConnectedStyles();
  return <View style={s.card}>{children}</View>;
}
export function Message({ children }) {
  const s = useConnectedStyles();
  return (
    <Text accessibilityLiveRegion="polite" style={s.message}>
      {children}
    </Text>
  );
}
export function ResourceState({ resource }) {
  const s = useConnectedStyles();
  return resource.loading ? (
    <ActivityIndicator color="#722F37" />
  ) : resource.error ? (
    <View style={s.errorState}>
      <Text style={s.errorTitle}>Não foi possível carregar os dados</Text>
      <Text accessibilityLiveRegion="polite" style={s.errorMessage}>{resource.error}</Text>
      <Action title="Tentar novamente" onPress={resource.reload} />
    </View>
  ) : null;
}
export function Choose({ label, items, value, onChange }) {
  const textStyles = useTextStyles();
  const s = useConnectedStyles();
  return (
    <Card>
      <Text style={s.label}>{label}</Text>
      {items.length ? (
        items.map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityState={{ selected: value === item.id }}
            onPress={() => onChange(item.id)}
            style={s.option}
          >
            <Text
              style={{
                color: value === item.id ? "#722F37" : "#333",
                ...(value === item.id ? textStyles.button : textStyles.body),
              }}
            >
              {value === item.id ? "● " : "○ "}
              {item.name}
            </Text>
          </Pressable>
        ))
      ) : (
        <Message>Nenhum cadastro disponível.</Message>
      )}
    </Card>
  );
}
export function Page({ title, navigation, children, presentation }) {
  const s = useConnectedStyles();
  const { isDesktop } = useResponsive();
  const { session } = useAuth();
  const homeRoute = session?.role === "ADMIN" ? "Admin" : "Home";
  return (
    <SafeAreaView style={[s.page, presentation?.screen, isDesktop && { maxWidth: '100%', backgroundColor: '#FAF8F5' }]}>
      <ScreenHeader
    title={title}
    onBack={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate(session ? homeRoute : 'Login')}
    onProfile={session ? () => navigation.navigate('Profile', { homeRoute }) : undefined}
  />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[s.content, presentation?.content, isDesktop && { width: '100%', maxWidth: 1440, alignSelf: 'center', padding: 32, paddingBottom: 40 }]}
      >
        {children}
      </ScrollView>
      {session && (
        <AppNavigation homeRoute={homeRoute} navigation={navigation} />
      )}
    </SafeAreaView>
  );
}
export const useConnectedStyles = createResponsiveStyles((textStyles) => ({
  page: { flex: 1, alignSelf: "center", width: "100%", maxWidth: 390, backgroundColor: "#F8F5F0" },
  header: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  title: { ...textStyles.cardTitle, color: "#722F37" },
  content: { padding: 20, gap: 16, paddingBottom: 24 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: "#E8DED2",
  },
  label: { ...textStyles.label, color: "#722F37" },
  field: { gap: 6, marginBottom: 10 },
  input: {
    ...textStyles.body,
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#D9C2A6",
    padding: 13,
    borderRadius: 10,
    color: "#332522",
    backgroundColor: "#fff",
  },
  button: {
    minHeight: 48,
    justifyContent: "center",
    backgroundColor: "#722F37",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 4,
  },
  buttonText: { ...textStyles.button, color: "#fff", textAlign: "center" },
  message: { ...textStyles.body, color: "#694B42" },
  errorState: {
    padding: 16,
    gap: 8,
    backgroundColor: "#FFF8F8",
    borderWidth: 1,
    borderColor: "#F3D0D0",
    borderRadius: 14,
  },
  errorTitle: { ...textStyles.button, color: "#722F37" },
  errorMessage: { ...textStyles.caption, color: "#694B42" },
  option: {
    minHeight: 48,
    justifyContent: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
}));

import { SvgXml } from 'react-native-svg';

import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { typography } from '../../theme/typography';

const logo = require('../../assets/images/logo-imperio-dog.png');

const adminItems = [
  ['Admin', 'Visão geral', 'home'],
  ['CustomersList', 'Clientes', 'quickCustomers'],
  ['Pets', 'Pets', 'profile'],
  ['Services', 'Serviços', 'invoices'],
  ['CustomerCharges', 'Faturas', 'invoices'],
  ['Charges', 'Emitir cobrança', 'addCircle'],
  ['History', 'Histórico', 'history'],
  ['Profile', 'Meu perfil', 'profile'],
];

const tutorItems = [
  ['Home', 'Início', 'home'],
  ['Pets', 'Meus pets', 'profile'],
  ['Charges', 'Minhas cobranças', 'invoices'],
  ['History', 'Histórico', 'history'],
  ['Profile', 'Meu perfil', 'profile'],
];

export default function DesktopSidebar({ role, activeRoute, onNavigate, onLogout }) {
  const admin = role === 'ADMIN';
  const items = admin ? adminItems : tutorItems;

  return (
    <View style={styles.sidebar}>
      <View style={styles.brand}>
        <Image source={logo} resizeMode="contain" style={styles.logo} />
        <Text style={styles.brandName}>IMPÉRIO DOG</Text>
        <Text style={styles.brandSubtitle}>RESORT VIP</Text>
      </View>

      <View style={styles.roleBox}>
        <Text style={styles.roleText}>
          {admin ? 'Equipe & Gestão' : 'Tutor & Família'}
        </Text>
      </View>

      <ScrollView style={{ flex: 1, minHeight: 0 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>MENU PRINCIPAL</Text>
        {items.map(([route, label]) => {
          const selected = activeRoute === route;
          return (
            <Pressable
              key={route}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onNavigate(route)}
              style={({ hovered, pressed }) => [
                styles.item,
                (hovered || pressed) && styles.hovered,
                selected && styles.selected,
              ]}
            >
              <View style={styles.icon}>
                <SvgXml width={21} height={21} xml={
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="' +
    (selected ? '#722F37' : '#796762') +
    '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    ({
      Admin: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
      Home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
      CustomersList: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v2"/>',
      Pets: '<ellipse cx="6" cy="8" rx="2" ry="3"/><ellipse cx="11" cy="5" rx="2" ry="3"/><ellipse cx="17" cy="6" rx="2" ry="3"/><ellipse cx="21" cy="11" rx="2" ry="3"/><path d="M5 18c0-3 4-7 7-7s7 4 7 7c0 5-5 2-7 2s-7 3-7-2Z"/>',
      Services: '<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V3h6v4M4 12h16M10 12v3h4v-3"/>',
      CustomerCharges: '<path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8M8 16h4"/>',
      Charges: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
      History: '<path d="M3 12a9 9 0 1 0 3-7M3 3v6h6M12 7v5l3 2"/>',
      Profile: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2z"/>'
    }[route] || '') + '</svg>'
  } />
              </View>
              <Text style={[styles.label, selected && styles.selectedLabel]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable accessibilityRole="button" onPress={onLogout} style={styles.logout}>
          <Text style={styles.logoutText}>Sair da conta</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 224,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderRightColor: '#E8DED5',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  brand: {
    alignItems: 'center',
    paddingBottom: 16,
  },
  logo: { width: 64, height: 64 },
  brandName: {
    color: '#722F37',
    fontFamily: typography.fontFamily.bold,
    fontSize: 17,
    letterSpacing: 1,
  },
  brandSubtitle: {
    color: '#B58B63',
    fontFamily: typography.fontFamily.semibold,
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 4,
  },
  roleBox: {
    backgroundColor: '#FAF8F5',
    padding: 10,
    borderRadius: 12,
    marginBottom: 16,
  },
  roleText: {
    color: '#722F37',
    fontFamily: typography.fontFamily.semibold,
    fontSize: 13,
    textAlign: 'center',
  },
  sectionLabel: {
    color: '#8A7772',
    fontFamily: typography.fontFamily.semibold,
    fontSize: 10,
    marginBottom: 10,
    marginLeft: 10,
    letterSpacing: 1,
  },
  item: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 10,
    gap: 12,
    marginBottom: 3,
  },
  hovered: { backgroundColor: '#FAF8F5' },
  selected: { backgroundColor: '#F0E1E2' },
  icon: {
    width: 24,
    alignItems: 'center',
  },
  label: {
    flex: 1,
    color: '#332522',
    fontFamily: typography.fontFamily.medium,
    fontSize: 13,
  },
  selectedLabel: {
    color: '#722F37',
    fontFamily: typography.fontFamily.bold,
  },
  footer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E8DED5',
  },
  logout: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#722F37',
  },
  logoutText: {
    color: '#722F37',
    textAlign: 'center',
    fontFamily: typography.fontFamily.semibold,
    fontSize: 13,
  },
});

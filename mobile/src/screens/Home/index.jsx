import ScreenHeader from '../../components/ScreenHeader';
import useResponsive from '../../hooks/useResponsive';
import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { SvgXml } from 'react-native-svg';

import AppNavigation from '../../components/AppNavigation';
import ProfilePhoto from '../../components/ProfilePhoto';
import SideMenu from '../../components/SideMenu';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import { useStyles } from './styles';
import { showAlert } from '../../utils/alert';
import {
  bellXml,
  calendarXml,
  historyXml,
  receiptXml,
  viewBoletoXml,
} from './svgIcons';


const pawXml = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#B58B63"><ellipse cx="4" cy="9" rx="2.3" ry="3.2"/><ellipse cx="9" cy="5" rx="2.3" ry="3.2"/><ellipse cx="15" cy="5" rx="2.3" ry="3.2"/><ellipse cx="20" cy="9" rx="2.3" ry="3.2"/><path d="M5 18c0-3 4-7 7-7s7 4 7 7c0 5-5 2-7 2s-7 3-7-2Z"/></svg>';

const filters = [
  { key: 'all', label: 'Todas' },
  { key: 'pending', label: 'Pendentes' },
  { key: 'overdue', label: 'Vencidas' },
  { key: 'paid', label: 'Pagas' },
];

function Icon({ xml, size = 16 }) {
  return <SvgXml height={size} width={size} xml={xml} />;
}

function StatusPill({ children, tone = 'neutral' }) {
  const styles = useStyles();
  return (
    <View style={[styles.statusPill, styles[`statusPill_${tone}`]]}>
      <Text style={[styles.statusText, styles[`statusText_${tone}`]]}>
        {children}
      </Text>
    </View>
  );
}

function toCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function formatDate(value) {
  if (typeof value !== 'string') return '';
  const date = value.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return '';
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

function getChargeStatus(status) {
  const value = String(status || '').toUpperCase();
  if (value === 'PAID') return { filter: 'paid', label: 'Pago', tone: 'success' };
  if (value === 'OVERDUE') return { filter: 'overdue', label: 'Vencido', tone: 'danger' };
  if (value === 'PAYMENT_IN_PROCESS') {
    return { filter: 'pending', label: 'Em processamento', tone: 'warning' };
  }
  if (value === 'PENDING') return { filter: 'pending', label: 'Pendente', tone: 'warning' };
  if (value === 'CANCELED') return { filter: 'cancelled', label: 'Cancelado', tone: 'neutral' };
  return { filter: 'unknown', label: 'Status não identificado', tone: 'neutral' };
}

function filterCharges(charges, filter) {
  if (filter === 'all') return charges;
  return charges.filter((charge) => getChargeStatus(charge.status).filter === filter);
}

function ChargeCard({ charge, onOpenCharges, onReview }) {
  const styles = useStyles();
  const status = getChargeStatus(charge.status);
  const dueDate = formatDate(charge.dueDate);

  return (
    <View style={styles.chargeCard}>
      <View style={styles.chargeCardTop}>
        <Text style={styles.chargeId}>#{charge.id}</Text>
        <StatusPill tone={status.tone}>{status.label}</StatusPill>
      </View>
      <Text style={styles.chargeTitle}>{charge.issuanceState === 'SIMULATED' && 'Simulação · '}{charge.serviceName || 'Cobrança'}</Text>
      <Text style={styles.chargeDescription}>
        {charge.petName ? `${charge.petName} · ` : ''}
        {dueDate ? `Vencimento ${dueDate}` : 'Vencimento não informado'}
      </Text>
      <View style={styles.chargeDivider} />
      <View style={styles.chargeFooter}>
        <View>
          <Text style={styles.amountCaption}>Total</Text>
          <Text style={styles.chargeAmount}>{toCurrency(charge.amount)}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => onOpenCharges(charge.id)}
          style={styles.chargeAction}
        >
          <Text style={styles.chargeActionText}>Ver cobrança</Text>
        </Pressable>
      </View>
      {charge.status !== 'CANCELED' && (
        <Pressable
          accessibilityRole="button"
          onPress={onReview}
          style={{
            marginTop: 14,
            padding: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#B58B63',
            alignItems: 'center',
            backgroundColor: '#FAF8F5',
          }}
        >
          <Text style={{
            color: '#722F37',
            fontFamily: 'PlusJakartaSans_600SemiBold',
            fontSize: 13,
          }}>
            {'\u2605 Avaliar servi\u00e7o'}
          </Text>
        </Pressable>
      )}

    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const styles = useStyles();
  const { signOut } = useAuth();
  const { isDesktop, isTablet } = useResponsive();
  const [activeFilter, setActiveFilter] = useState('all');
  const [profile, setProfile] = useState(null);
  const [pets, setPets] = useState([]);
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isFocused = useRef(false);

  const load = useCallback(async () => {
    if (!isFocused.current) return;
    setLoading(true);
    setError('');
    try {
      const [profileData, petsData, chargesData] = await Promise.all([
        api.get('/account/me'),
        api.get('/account/pets'),
        api.get('/charges/my-charges'),
      ]);

      if (!profileData || typeof profileData !== 'object' || Array.isArray(profileData)) {
        throw new Error('A API retornou um perfil inválido.');
      }
      if (!Array.isArray(petsData) || !Array.isArray(chargesData)) {
        throw new Error('A API retornou uma lista de pets ou cobranças inválida.');
      }

      if (!isFocused.current) return;
      setProfile(profileData);
      setPets(petsData);
      setCharges(chargesData);
    } catch (e) {
      if (isFocused.current) {
        setError(e.message || 'Não foi possível carregar os dados do tutor.');
      }
    } finally {
      if (isFocused.current) setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      isFocused.current = true;
      void load();
      return () => {
        isFocused.current = false;
      };
    }, [load]),
  );

  const openChargesForTutor = charges.filter((charge) => (
    charge.issuanceState !== 'SIMULATED'
    && ['PENDING', 'PAYMENT_IN_PROCESS', 'OVERDUE'].includes(charge.status)
  ));
  const visibleCharges = useMemo(() => {
    return filterCharges(charges, activeFilter);
  }, [activeFilter, charges]);
  const billedServices = useMemo(() => {
    const byName = new Map();
    charges.forEach((charge) => {
      if (charge.issuanceState === 'SIMULATED') return;
      const name = charge.serviceName?.trim();
      if (!name) return;
      const entry = byName.get(name) || { name, count: 0, pets: new Set(), chargeId: charge.id };
      entry.count += 1;
      if (charge.petName) entry.pets.add(charge.petName);
      byName.set(name, entry);
    });
    return [...byName.values()];
  }, [charges]);

  const hasPendingCharges = openChargesForTutor.length > 0;
  const currentCharge = openChargesForTutor[0] || charges.find((charge) => charge.issuanceState !== 'SIMULATED') || null;
  const currentChargeStatus = currentCharge ? getChargeStatus(currentCharge.status) : null;
  const currentChargeDueDate = currentCharge ? formatDate(currentCharge.dueDate) : '';

  const openCharges = (chargeId) => {
    if (chargeId != null) {
      navigation.navigate('Pagamento', { chargeId });
    } else {
      navigation.navigate('Charges', { homeRoute: 'Home' });
    }
  };

  async function sair() {
    try {

      await signOut();
    } catch (error) {
      showAlert('Não foi possível sair', error.message || 'Tente novamente.');
    }
  }

  return (
    <SafeAreaView edges={['left', 'right', 'top', 'bottom']} style={styles.safeArea}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <ScreenHeader
    title="Painel do Tutor"
    leading={!isDesktop && <SideMenu navigation={navigation} currentRoute="Home" onLogout={sair} buttonStyle={styles.bellButton} />}
    onProfile={() => navigation.navigate('Profile', { homeRoute: 'Home' })}
    actions={<>
      <Pressable accessibilityRole="button" accessibilityLabel="Notificações" onPress={() => openCharges()} style={styles.bellButton}>
        <Icon xml={bellXml} size={18} />
        {hasPendingCharges ? <View style={styles.notificationDot} /> : null}
      </Pressable>
      <Pressable accessibilityRole="button" onPress={sair} style={styles.logoutButton}>
        <Text style={styles.logoutLabel}>Sair</Text>
      </Pressable>
    </>}
  />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, (isDesktop || isTablet) && { maxWidth: 1200, width: "100%", paddingHorizontal: 28 }]}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator color="#722F37" />
            <Text style={styles.loadingText}>Carregando dados do tutor...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorState}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => void load()}
              style={styles.retryButton}
            >
              <Text style={styles.retryButtonText}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.intro}>
    <Text style={styles.vipText}>IMPÉRIO DOG RESORT VIP</Text>
    <View style={styles.introHeading}>
      <View style={styles.heroContent}>
        <Text style={styles.greeting}>
          Olá, {profile?.name?.trim().split(/\s+/)[0] || 'Tutor'}!
        </Text>
        <Text style={styles.introDescription}>
          Acompanhe seus pets e gerencie suas cobranças em um só lugar.
        </Text>
      </View>
      <View style={styles.heroIcon}>
        <Icon xml={pawXml} size={36} />
      </View>
    </View>
    <View style={styles.heroCount}>
      <Icon xml={pawXml} size={16} />
      <Text style={styles.heroCountText}>
        {pets.length} {pets.length === 1 ? 'pet cadastrado' : 'pets cadastrados'}
      </Text>
    </View>
  </View>

            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Meus pets</Text>
              
<Pressable
  accessibilityRole="button"
  onPress={() => navigation.navigate('Pets', { homeRoute: 'Home' })}
>
  <Text style={styles.sectionLink}>Ver todos →</Text>
</Pressable>
            </View>

            {pets.length ? pets.map((pet) => (
              <View key={pet.id} style={styles.petCard}>
                <View style={styles.petPhoto}>
    <ProfilePhoto
      path={`/account/pets/${pet.id}/photo`}
      label={`Foto de ${pet.name}`}
      size={56}
      compact
      readOnly
      fallback={
        <View style={styles.petAvatar}>
          <Icon xml={pawXml} size={28} />
        </View>
      }
    />
  </View>

            <View style={styles.petDetails}>
                  <Text style={styles.petName}>{pet.name || 'Pet sem nome'}</Text>
                  <Text style={styles.petDescription}>
                    {[pet.species, pet.breed].filter(Boolean).join(' · ') || 'Espécie não informada'}
                  </Text>
                  {pet.sex || pet.weight != null ? (
                    <Text style={styles.petMeta}>
                      {[pet.sex, pet.weight != null ? `${pet.weight} kg` : null].filter(Boolean).join(' · ')}
                    </Text>
                  ) : null}
                  {formatDate(pet.birthDate) ? (
                    <View style={styles.petDates}>
                      <Icon xml={calendarXml} size={11} />
                      <Text style={styles.petDatesText}>Nascimento: {formatDate(pet.birthDate)}</Text>
                    
    <Text style={{
      fontFamily: 'PlusJakartaSans_500Medium',
      fontSize: 12,
      lineHeight: 18,
      color: '#722F37',
      marginTop: 4,
    }}>
      Meu companheiro
    </Text>
  </View>
                  ) : null}
                </View>
                <View style={styles.petActions}>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('Pets', { homeRoute: 'Home' })}
                    style={styles.petActionSecondary}
                  >
                    <Text style={styles.petActionSecondaryText}>Ver detalhes</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => navigation.navigate('History', { homeRoute: 'Home' })}
                    style={styles.petActionSoft}
                  >
                    <Icon xml={historyXml} size={12} />
                    <Text style={styles.petActionSoftText}>Histórico</Text>
                  </Pressable>
                </View>
              </View>
            )) : (
              <View style={styles.emptyStateCard}>
                <Text style={styles.emptyStateText}>Nenhum pet cadastrado no momento.</Text>
              </View>
            )}

            
<View style={styles.sectionHeading}>
  <Text style={styles.sectionTitle}>Acesso rápido</Text>
</View>

<View style={styles.quickActions}>
  {[
    { label: 'Meus pets', icon: pawXml, route: 'Pets' },
    { label: 'Faturas', icon: receiptXml, route: 'Charges' },
    { label: 'Histórico', icon: historyXml, route: 'History' },
  ].map(item => (
    <Pressable
      key={item.route}
      accessibilityRole="button"
      onPress={() => navigation.navigate(item.route, { homeRoute: 'Home' })}
      style={styles.quickCard}
    >
      <View style={styles.quickIcon}>
        <Icon xml={item.icon} size={22} />
      </View>
      <Text style={styles.quickLabel}>{item.label}</Text>
    </Pressable>
  ))}
</View>

{billedServices.length > 0 && (
  <View style={styles.servicesSection}>
    <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Serviços nas cobranças</Text>
              <Text style={styles.inProgressText}>{billedServices.length} serviços</Text>
            </View>
            {billedServices.length ? billedServices.map((service) => (
              <Pressable
                key={service.name}
                accessibilityRole="button"
                onPress={() => openCharges(service.chargeId)}
                style={styles.serviceCard}
              >
                <View style={styles.serviceIconBath}><Icon xml={receiptXml} size={16} /></View>
                <View style={styles.serviceDetails}>
                  <Text style={styles.serviceTitle}>{service.name}</Text>
                  <Text style={styles.serviceDescription}>
                    {service.count} cobrança{service.count === 1 ? '' : 's'}
                    {service.pets.size ? ` · ${[...service.pets].join(', ')}` : ''}
                  </Text>
                </View>
                <Text style={styles.serviceChevron}>›</Text>
              </Pressable>
            )) : (
              <View style={styles.emptyStateCard}>
                <Text style={styles.emptyStateText}>Não há serviços descritos nas cobranças carregadas.</Text>
              </View>
            )}
  </View>
)}

{currentCharge ? (
              <View style={styles.currentChargeCard}>
                <View style={styles.currentChargeTop}>
                  <View style={styles.currentChargeLabel}>
                    <View style={styles.primaryDot} />
                    <Text style={styles.currentChargeTitle}>COBRANÇA ATUAL</Text>
                  </View>
                  <StatusPill tone={currentChargeStatus.tone}>{currentChargeStatus.label}</StatusPill>
                </View>
                <View style={styles.currentChargeDivider} />
                <View style={styles.totalRow}>
                  <View>
                    <Text style={styles.amountCaption}>VALOR TOTAL</Text>
                    <Text style={styles.currentAmount}>{toCurrency(currentCharge.amount)}</Text>
                  </View>
                  <Pressable onPress={() => openCharges(currentCharge.id)} style={styles.pdfButton}>
                    <Icon xml={receiptXml} size={12} />
                    <Text style={styles.pdfText}>Detalhes</Text>
                  </Pressable>
                </View>
                <Text style={styles.currentChargeDescription}>
                  {currentCharge.serviceName || 'Cobrança'}
                  {currentChargeDueDate ? ` · vencimento ${currentChargeDueDate}` : ''}
                </Text>
                <Pressable onPress={() => openCharges(currentCharge.id)} style={styles.boletoButton}>
                  <Icon xml={viewBoletoXml} size={15} />
                  <Text style={styles.boletoText}>Ver cobranças</Text>
                </Pressable>
              </View>
            ) : null}

<View style={styles.historyHeading}>
              <Text style={styles.sectionTitle}>Minhas cobranças</Text>
            </View>
            <ScrollView
              horizontal
              contentContainerStyle={styles.filterList}
              showsHorizontalScrollIndicator={false}
            >
              {filters.map((filter) => {
                const selected = filter.key === activeFilter;

                return (
                  <Pressable
                    accessibilityRole="button"
                    key={filter.key}
                    onPress={() => setActiveFilter(filter.key)}
                    style={[styles.filterPill, selected && styles.filterPillActive]}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        selected && styles.filterTextActive,
                      ]}
                    >
                      {filter.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {visibleCharges.length ? (
              visibleCharges.map((charge) => (
                <ChargeCard
                  charge={charge}
                  key={charge.id}
                  onOpenCharges={openCharges}
                  onReview={() => navigation.navigate('Review', { charge })}
                />
              ))
            ) : (
              <View style={styles.emptyStateCard}>
                <View style={styles.financeEmpty}>
    <Icon xml={receiptXml} size={28} />
    <Text style={styles.financeEmptyTitle}>
      {charges.length ? 'Nenhum resultado' : 'Suas cobranças em um só lugar'}
    </Text>
    <Text style={styles.financeEmptyText}>
      {charges.length
        ? 'Nenhuma cobrança para este filtro.'
        : 'Consulte aqui seus pagamentos e vencimentos.'}
    </Text>
  </View>
              </View>
            )}

            
<View testID="reviewHomeCard" style={{
  backgroundColor: '#FFFFFF',
  borderRadius: 18,
  borderWidth: 1,
  borderColor: '#E4DAD2',
  padding: 20,
  marginTop: 24,
  marginBottom: 20,
  gap: 12,
}}>
  <Text style={{
    color: '#B58B63',
    fontSize: 25,
    textAlign: 'center',
  }}>{'\u2605 \u2605 \u2605 \u2605 \u2605'}</Text>

  <Text style={{
    color: '#722F37',
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 19,
    textAlign: 'center',
  }}>{'Sua opini\u00e3o importa!'}</Text>

  <Text style={{
    color: '#80736C',
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  }}>{'Conte como foi a experi\u00eancia do seu pet no Imp\u00e9rio Dog Resort.'}</Text>

  <Pressable
    accessibilityRole="button"
    onPress={() => navigation.navigate('Review')}
    style={{
      backgroundColor: '#722F37',
      borderRadius: 12,
      padding: 14,
      alignItems: 'center',
    }}
  >
    <Text style={{
      color: '#FFFFFF',
      fontFamily: 'PlusJakartaSans_600SemiBold',
      fontSize: 14,
    }}>{'Avaliar servi\u00e7o'}</Text>
  </Pressable>
</View>
<View style={styles.footerSpacer} />
          </>
        )}
      </ScrollView>

      {!isDesktop && <AppNavigation activeRoute="Home" navigation={navigation} />}
    </SafeAreaView>
  );
}

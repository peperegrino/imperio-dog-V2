import { SvgXml } from 'react-native-svg';
import ScreenHeader from '../../components/ScreenHeader';
import useResponsive from '../../hooks/useResponsive';
import { useState } from 'react';
import { api } from '../../services/api';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppNavigation from '../../components/AppNavigation';
import { useAuth } from '../../contexts/AuthContext';
import { Card, Message, ResourceState, date, useResource } from '../../components/ConnectedUI';
import ProfilePhoto from '../../components/ProfilePhoto';
import { colors } from '../../theme/colors';
import { useStyles } from './styles';

function PetInfo({ label, value }) {
  const styles = useStyles();
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || 'N\u00e3o informado'}</Text>
    </View>
  );
}

export default function PetsScreen({ navigation }) {
  const styles = useStyles();
  const { isDesktop: desktopLayout, isSmallMobile } = useResponsive();
  const photoSize = desktopLayout ? 96 : isSmallMobile ? 72 : 80;
  const { session } = useAuth();
  const admin = session.role === 'ADMIN';
  const homeRoute = admin ? 'Admin' : 'Home';
  const [selectedPet, setSelectedPet] = useState(null);
const [deleting, setDeleting] = useState(false);
const [deleteError, setDeleteError] = useState('');

const removePet = async () => {
  if (!selectedPet || deleting) return;

  setDeleting(true);
  setDeleteError('');

  try {
    await api.delete(`/account/pets/${selectedPet.id}`);
    setSelectedPet(null);
    navigation.replace('Pets');
  } catch (error) {
    setDeleteError(
      error.status === 409
        ? 'Este pet possui histórico de cobranças e não pode ser removido.'
        : error.message
    );
  } finally {
    setDeleting(false);
  }
};
  const resource = useResource(admin ? '/admin/pets' : '/account/pets');

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(homeRoute, { homeRoute });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
      <StatusBar backgroundColor={colors.background} barStyle="dark-content" />
      <ScreenHeader title={admin ? 'Pets' : 'Meus Pets'} onBack={goBack} onProfile={() => navigation.navigate('Profile', { homeRoute })} />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, desktopLayout && { width: '100%', maxWidth: 1440, paddingHorizontal: 32, paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.eyebrow}>CUIDADO E ACOMPANHAMENTO</Text>
          <Text style={styles.title}>Pets cadastrados</Text>
          <Text style={styles.description}>
            Acompanhe os dados dos pets vinculados ao responsável.
          </Text>
        </View>

        <ResourceState resource={resource} />
        <View style={desktopLayout ? { flexDirection: 'row', flexWrap: 'wrap', gap: 20 } : undefined}>
        {resource.data?.map((pet) => (
          <View key={pet.id} style={desktopLayout ? { width: '48%', flexGrow: 1, maxWidth: '49%' } : { width: '100%' }}>
          <Card>
            <View style={styles.petIdentity}>
              <ProfilePhoto
                path={`/account/pets/${pet.id}/photo`}
                label={`Foto de ${pet.name}`}
                size={photoSize}
                compact
                fallback={
                  <View style={[styles.petAvatar, { width: photoSize, height: photoSize, borderRadius: photoSize / 2 }]}>
                    <SvgXml width={32} height={32} xml={'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#B58B63" stroke-width="1.5"><ellipse cx="5" cy="9" rx="2" ry="3"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="16" cy="5" rx="2" ry="3"/><ellipse cx="21" cy="10" rx="2" ry="3"/><path d="M5 18c0-3 4-7 7-7s7 4 7 7c0 5-5 2-7 2s-7 3-7-2Z"/></svg>'} />
                  </View>
                }
              />
              <View style={styles.petIdentityText}>
                <Text style={styles.petName}>{pet.name}</Text>
                <Text style={styles.petBreed}>{pet.breed || 'Ra\u00e7a n\u00e3o informada'}</Text>
                <View style={styles.speciesBadge}>
                  <Text style={styles.speciesText}>{pet.species || 'Pet'}</Text>
                </View>
              </View>
            </View>

            <View style={styles.petDivider} />

            <View style={styles.infoGrid}>
              <PetInfo label="Nascimento" value={pet.birthDate ? date(pet.birthDate) : null} />
              <PetInfo label="Peso" value={pet.weight != null ? pet.weight + ' kg' : null} />
              <PetInfo label="Sexo" value={pet.sex} />
              <PetInfo label="Espécie" value={pet.species} />
            </View>

            {!!pet.notes && (
              <View style={styles.notesBox}>
                <Text style={styles.infoLabel}>Observações</Text>
                <Text style={styles.infoValue}>{pet.notes}</Text>
              </View>
            )}
            {!admin && (
  <Pressable
    accessibilityRole="button"
    onPress={() => navigation.navigate('NewPet', { homeRoute, pet })}
    style={[styles.addButton, { marginTop: 12 }]}
  >
    <Text style={styles.addButtonText}>
      Editar pet
    </Text>
  </Pressable>
)}
{!admin && (
  <Pressable
    accessibilityRole="button"
    onPress={() => {
      setDeleteError('');
      setSelectedPet(pet);
    }}
    style={{
      padding: 12,
      marginTop: 14,
      marginBottom: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#722F37',
      borderRadius: 10,
    }}
  >
    <Text style={{ color: '#722F37', fontWeight: '600' }}>
      Remover pet
    </Text>
  </Pressable>
)}

{selectedPet?.id === pet.id && (
  <View style={{ padding: 12, marginTop: 12 }}>
    <Text style={{ fontWeight: '600' }}>
      Deseja realmente remover {pet.name}?
    </Text>

    <Text>Esta ação não poderá ser desfeita.</Text>

    {deleteError ? (
      <Text style={{ color: '#B91C1C', marginTop: 8 }}>
        {deleteError}
      </Text>
    ) : null}

    <Pressable
      disabled={deleting}
      onPress={removePet}
      style={[styles.addButton, { marginTop: 12 }]}
    >
      <Text style={styles.addButtonText}>
        {deleting ? 'Removendo...' : 'Confirmar exclusão'}
      </Text>
    </Pressable>

    <Pressable
      disabled={deleting}
      onPress={() => setSelectedPet(null)}
      style={{ padding: 12, alignItems: 'center' }}
    >
      <Text>Cancelar</Text>
    </Pressable>
  </View>
)}
          </Card>
          </View>
        ))}
        </View>
        <View style={[styles.emptyCard, { marginTop: 24 }]}>
          <View style={styles.pawBadge}>
            <Text style={styles.paw}>✦</Text>
          </View>
          {!resource.loading && !resource.error && !resource.data?.length && (
            <Message>Nenhum pet cadastrado.</Message>
          )}
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('NewPet', { homeRoute })}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          >
            <Text style={styles.addButtonText}>Adicionar Pet</Text>
          </Pressable>
        </View>
      </ScrollView>

      <AppNavigation
        activeRoute="Home"
        homeRoute={homeRoute}
        navigation={navigation}
      />
    </SafeAreaView>
  );
}

import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import FontLoading from './src/components/FontLoading';
import { AuthProvider } from './src/contexts/AuthContext';
import Navigation from './src/navigation';
import AppDialog from './src/components/AppDialog';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIntroFinished(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular: require(
      '@expo-google-fonts/plus-jakarta-sans/400Regular/PlusJakartaSans_400Regular.ttf',
    ),
    PlusJakartaSans_500Medium: require(
      '@expo-google-fonts/plus-jakarta-sans/500Medium/PlusJakartaSans_500Medium.ttf',
    ),
    PlusJakartaSans_600SemiBold: require(
      '@expo-google-fonts/plus-jakarta-sans/600SemiBold/PlusJakartaSans_600SemiBold.ttf',
    ),
    PlusJakartaSans_700Bold: require(
      '@expo-google-fonts/plus-jakarta-sans/700Bold/PlusJakartaSans_700Bold.ttf',
    ),
  });

  if (!fontsLoaded || !introFinished) {
    return <FontLoading />;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Navigation />
        <AppDialog />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

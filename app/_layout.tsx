import { Stack } from 'expo-router';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { createSupabaseClient } from '../src/infrastructure/services/supabaseClient';
import { createSupabaseReports } from '../src/infrastructure/services/supabaseReports';
import { createSupabaseSession } from '../src/infrastructure/services/supabaseSession';
import { AppProvider } from '../src/presentation/context/AppContext';
import { SetupScreen } from '../src/presentation/screens/setup/SetupScreen';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
const client =
  url?.startsWith('https://') &&
  key?.startsWith('sb_publishable_') &&
  url  !== 'https://tu-proyecto.supabase.co' &&
  key  !== 'sb_publishable_reemplazar'
    ? createSupabaseClient(url, key)
    : undefined;

const repository = client ? createSupabaseReports(client) : undefined;
const session    = client ? createSupabaseSession(client)  : undefined;

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="light-content" />
        {repository && session && client ? (
          <AppProvider repository={repository} session={session} client={client}>
            <Stack screenOptions={{ headerShown: false }} />
          </AppProvider>
        ) : (
          <SetupScreen />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#1F3A2E' },
});

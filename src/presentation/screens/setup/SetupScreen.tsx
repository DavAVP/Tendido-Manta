import { StyleSheet, Text, View } from 'react-native';

export function SetupScreen() {
  return (
    <View style={styles.setup}>
      <Text accessibilityRole="header" style={styles.title}>Tendido</Text>
      <Text style={styles.help}>
        Configura la URL del proyecto y su clave pública de Supabase en .env.local.
        Luego reinicia Expo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  setup: { padding: 24, gap: 12 },
  title: { color: '#18352A', fontSize: 38, fontWeight: '800' },
  help: { color: '#52675B', fontSize: 16, lineHeight: 23 },
});

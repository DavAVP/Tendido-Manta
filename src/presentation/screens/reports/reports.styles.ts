import { StyleSheet } from 'react-native';

const colors = {
  background: '#F3F5EF',
  surface: '#FFFFFF',
  ink: '#18352A',
  secondary: '#52675B',
  primary: '#205D46',
  tint: '#E0EFE6',
  border: '#CDD9D0',
  error: '#963C39',
};

export const styles = StyleSheet.create({
  background: { backgroundColor: colors.background },
  page: { gap: 14, padding: 16, paddingBottom: 30, width: '100%', maxWidth: 640, alignSelf: 'center' },
  hero: { backgroundColor: colors.ink, borderRadius: 22, padding: 20, gap: 10 },
  location: { color: '#C4DECE', fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  connection: { color: '#C4DECE', fontSize: 13, flexShrink: 1 },
  title: { color: colors.surface, fontSize: 46, fontWeight: '800', letterSpacing: -2 },
  subtitle: { color: '#E0EFE6', fontSize: 16, lineHeight: 22 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  rowBetween: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 16, padding: 14, gap: 8 },
  heading: { color: colors.ink, fontSize: 20, fontWeight: '800' },
  label: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  reportTitle: { color: colors.ink, fontSize: 22, fontWeight: '800' },
  body: { color: colors.secondary, fontSize: 15, lineHeight: 21 },
  error: { color: colors.error, fontSize: 15, lineHeight: 21 },
  match: { backgroundColor: colors.tint, borderRadius: 10, padding: 12, gap: 4 },
  button: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 11, minHeight: 44, paddingHorizontal: 13, paddingVertical: 8, justifyContent: 'center' },
  primary: { backgroundColor: colors.primary, borderColor: colors.primary },
  selected: { backgroundColor: colors.tint, borderColor: colors.primary },
  dimmed: { opacity: 0.55 },
  buttonText: { color: colors.ink, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  primaryText: { color: colors.surface },
});

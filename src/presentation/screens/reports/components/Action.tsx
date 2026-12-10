import { Pressable, StyleSheet, Text } from 'react-native';
import { C } from '../../../lib/constants';
import type { ActionProps } from '../types/components';

export function Action({ label, onPress, primary, selected, disabled }: ActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.base,
        primary  && s.primary,
        selected && s.selected,
        (disabled || pressed) && s.dimmed,
      ]}
    >
      <Text style={[s.text, primary && s.textPrimary]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  base:        { borderColor: C.border, borderWidth: 1, borderRadius: C.radiusPill, minHeight: C.touchMin, paddingHorizontal: 14, justifyContent: 'center', backgroundColor: C.surface },
  primary:     { backgroundColor: C.inkMid, borderColor: C.inkMid },
  selected:    { backgroundColor: C.tint, borderColor: C.inkMid },
  dimmed:      { opacity: 0.45 },
  text:        { color: C.ink, fontSize: C.fontBase, fontWeight: '700', textAlign: 'center' },
  textPrimary: { color: C.onDark },
});

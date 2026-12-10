import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, Text, StyleSheet } from 'react-native';
import { C } from '../../../lib/constants';

type ActionType = 'need' | 'offer' | 'safe';

interface BigActionButtonProps {
  type:      ActionType;
  label:     string;
  onPress:   () => void;
  disabled?: boolean;
  loading?:  boolean;
}

const CONFIG: Record<ActionType, {
  icon: keyof typeof Ionicons.glyphMap;
  bg:   string;
  border: string;
  text: string;
}> = {
  need:  { icon: 'alert-circle-outline', bg: C.need,  border: C.need,    text: C.onDark },
  offer: { icon: 'hand-left-outline',    bg: C.offer, border: C.offer,   text: C.onDark },
  safe:  { icon: 'checkmark-circle-outline', bg: C.safe, border: C.safe, text: C.onDark },
};

export function BigActionButton({ type, label, onPress, disabled, loading }: BigActionButtonProps) {
  const cfg = CONFIG[type];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        btn.base,
        { backgroundColor: cfg.bg, borderColor: cfg.border },
        (disabled || pressed) && btn.dimmed,
      ]}
    >
      {loading
        ? <ActivityIndicator color={cfg.text} size="small" />
        : <Ionicons name={cfg.icon} size={22} color={cfg.text} />}
      <Text style={[btn.label, { color: cfg.text }]}>{label}</Text>
    </Pressable>
  );
}

const btn = StyleSheet.create({
  base: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: C.touchMin,
    borderRadius: C.radiusPill,
    borderWidth: 1,
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '900',
  },
  dimmed: { opacity: 0.45 },
});

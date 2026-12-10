import { Pressable, Text } from 'react-native';
import { styles } from '../reports.styles';
import type { ActionProps } from '../types/components';

export function Action({
  label, onPress, primary, selected, disabled,
}: ActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button, primary && styles.primary, selected && styles.selected,
        (disabled || pressed) && styles.dimmed,
      ]}
    >
      <Text style={[styles.buttonText, primary && styles.primaryText]}>{label}</Text>
    </Pressable>
  );
}

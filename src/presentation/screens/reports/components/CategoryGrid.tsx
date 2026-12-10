import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { categories } from '../../../../domain/constants/reportCatalog';
import type { Category } from '../../../../domain/types/report';
import { C } from '../../../lib/constants';
import { styles } from '../reports.styles';

const ICONS: Record<Category, keyof typeof Ionicons.glyphMap> = {
  water:     'water-outline',
  food:      'nutrition-outline',
  medical:   'medkit-outline',
  rescue:    'megaphone-outline',
  shelter:   'home-outline',
  transport: 'car-outline',
  energy:    'flash-outline',
  other:     'add-circle-outline',
};

interface CategoryGridProps {
  selected: Category;
  onSelect: (c: Category) => void;
  color:    string;
}

export function CategoryGrid({ selected, onSelect, color }: CategoryGridProps) {
  return (
    <View style={styles.categoryGrid}>
      {(Object.entries(categories) as [Category, { label: string }][]).map(([key, { label }]) => {
        const isSelected = selected === key;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(key)}
            style={({ pressed }) => [
              styles.categoryChip,
              isSelected && styles.categoryChipSelected,
              isSelected && { borderColor: color },
              pressed && { opacity: 0.6 },
            ]}
          >
            <Ionicons
              name={ICONS[key]}
              size={22}
              color={isSelected ? color : C.secondary}
              style={{ marginBottom: 4 }}
            />
            <Text style={[styles.categoryChipText, isSelected && { color }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

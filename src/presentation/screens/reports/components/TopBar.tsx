import { Text, View } from 'react-native';
import { C } from '../../../lib/constants';
import { styles } from '../reports.styles';

interface TopBarProps {
  live: boolean;
  pending: number;
}

export function TopBar({ live, pending }: TopBarProps) {
  const dotColor = live ? C.safe : C.warning;
  const label    = live
    ? 'En vivo'
    : pending > 0
      ? `Sin conexión · ${pending} pendiente${pending !== 1 ? 's' : ''}`
      : 'Sin conexión';

  return (
    <View style={styles.hero}>
      <View style={styles.heroTop}>
        <Text style={styles.heroTag}>MANTA, ECUADOR</Text>
        <View style={styles.heroLiveWrap}>
          <View style={[styles.heroLiveDot, { backgroundColor: dotColor }]} />
          <Text style={styles.heroLiveText}>{label}</Text>
        </View>
      </View>
      <Text accessibilityRole="header" style={styles.heroTitle}>Tendido</Text>
      <Text style={styles.heroSubtitle}>Encuentra y comparte suministros cerca de ti.</Text>
    </View>
  );
}

import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { meetingPoints } from '../../../../domain/constants/reportCatalog';
import type { MeetingPoint, ReportDraft } from '../../../../domain/types/report';
import { C } from '../../../lib/constants';
import { styles } from '../reports.styles';

interface LocationStepProps {
  draft:       ReportDraft;
  gpsLoading:  boolean;
  gpsMessage?: string;
  onUseGps:    () => void;
  onPickPoint: (point: MeetingPoint) => void;
}

export function LocationStep({ draft, gpsLoading, gpsMessage, onUseGps, onPickPoint }: LocationStepProps) {
  const hasGps = draft.latitude !== undefined && draft.longitude !== undefined;

  return (
    <View style={{ gap: 10 }}>
      {/* Botón GPS principal */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={hasGps ? 'Ubicación obtenida' : 'Usar mi ubicación actual'}
        onPress={onUseGps}
        disabled={gpsLoading}
        style={({ pressed }) => [
          styles.locationMainButton,
          hasGps && { backgroundColor: C.safe, borderColor: C.safe },
          (pressed || gpsLoading) && { opacity: 0.6 },
        ]}
      >
        {gpsLoading
          ? <ActivityIndicator color={C.onDark} size="small" />
          : <Ionicons name={hasGps ? 'checkmark-circle' : 'locate-outline'} size={20} color={C.onDark} />}
        <Text style={styles.locationMainButtonText}>
          {hasGps ? 'Ubicación obtenida' : 'Usar mi ubicación'}
        </Text>
      </Pressable>

      {/* Mensaje de error de GPS */}
      {!!gpsMessage && (
        <Text style={styles.locationHint}>{gpsMessage}</Text>
      )}

      {/* Lista de puntos de encuentro */}
      <View style={styles.locationList}>
        <Text style={styles.label}>O elige un punto de encuentro</Text>
        {(Object.entries(meetingPoints) as [MeetingPoint, { name: string }][]).map(([key, { name }]) => {
          const isSelected = !hasGps && draft.meetingPoint === key;
          return (
            <Pressable
              key={key}
              accessibilityRole="radio"
              accessibilityLabel={name}
              accessibilityState={{ selected: isSelected }}
              onPress={() => onPickPoint(key)}
              style={({ pressed }) => [
                styles.locationChip,
                isSelected && styles.locationChipSelected,
                pressed && { opacity: 0.6 },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons
                  name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                  size={18}
                  color={isSelected ? C.inkMid : C.secondary}
                />
                <Text style={[styles.locationChipText, isSelected && { color: C.inkMid }]}>
                  {name}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

import { Text, View } from 'react-native';
import { categories, meetingPoints } from '../../../../domain/constants/reportCatalog';
import type { Category, MeetingPoint } from '../../../../domain/types/report';
import { styles } from '../reports.styles';
import type { ReportFormProps } from '../types/components';
import { Action } from './Action';

export function ReportForm({ draft, busy, onChange, onCancel, onPublish }: ReportFormProps) {
  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>
        {draft.type === 'need' ? 'Nuevo pedido' : 'Nueva oferta'}
      </Text>
      <Text style={styles.label}>Suministro</Text>
      <View style={styles.options}>
        {(Object.keys(categories) as Category[]).map((category) => (
          <Action key={category} label={categories[category]} selected={draft.category === category}
            disabled={busy} onPress={() => onChange({ ...draft, category })} />
        ))}
      </View>
      <Text style={styles.label}>Punto de encuentro</Text>
      <View style={styles.options}>
        {(Object.keys(meetingPoints) as MeetingPoint[]).map((meetingPoint) => (
          <Action key={meetingPoint} label={meetingPoints[meetingPoint].name}
            selected={draft.meetingPoint === meetingPoint} disabled={busy}
            onPress={() => onChange({ ...draft, meetingPoint })} />
        ))}
      </View>
      <View style={styles.actions}>
        <Action label="Cancelar" disabled={busy} onPress={onCancel} />
        <Action label={busy ? 'Guardando…' : 'Publicar'} primary disabled={busy} onPress={onPublish} />
      </View>
    </View>
  );
}

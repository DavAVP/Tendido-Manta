import { Text, TextInput, View } from 'react-native';
import type { ReportDraft } from '../../../../domain/types/report';
import { C } from '../../../lib/constants';
import { styles } from '../reports.styles';

const MAX_CHARS = 280;

interface NoteStepProps {
  draft:    ReportDraft;
  onChange: (draft: ReportDraft) => void;
}

export function NoteStep({ draft, onChange }: NoteStepProps) {
  const note  = draft.note ?? '';
  const count = note.length;
  const over  = count > MAX_CHARS;

  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>Nota adicional (opcional)</Text>
      <TextInput
        accessibilityLabel="Nota adicional"
        accessibilityHint={`Máximo ${MAX_CHARS} caracteres`}
        multiline
        maxLength={MAX_CHARS}
        value={note}
        onChangeText={(text) => onChange({ ...draft, note: text })}
        placeholder="Detalles que ayuden a quienes vayan a asistir…"
        placeholderTextColor={C.muted}
        style={styles.noteInput}
        returnKeyType="default"
      />
      <Text style={[styles.noteCounter, over && { color: C.error }]}>
        {count}/{MAX_CHARS}
      </Text>
    </View>
  );
}

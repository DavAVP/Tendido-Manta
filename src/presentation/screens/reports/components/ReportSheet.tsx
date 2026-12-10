import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
  type ScrollViewInstance,
} from 'react-native';
import type { MeetingPoint, ReportDraft } from '../../../../domain/types/report';
import { C } from '../../../lib/constants';
import { styles } from '../reports.styles';
import type { ReportSheetProps } from '../types/components';
import { CategoryGrid } from './CategoryGrid';
import { LocationStep } from './LocationStep';
import { NoteStep } from './NoteStep';

type Step = 1 | 2 | 3;

const TYPE_LABEL: Record<ReportDraft['type'], string> = {
  need:  'Nuevo pedido',
  offer: 'Nueva oferta',
  safe:  'Estoy bien',
};

const TYPE_COLOR: Record<ReportDraft['type'], string> = {
  need:  C.need,
  offer: C.offer,
  safe:  C.safe,
};

const STEP_LABEL: Record<Step, string> = {
  1: 'Tipo de suministro',
  2: 'Ubicación',
  3: 'Nota y envío',
};

export function ReportSheet({
  visible,
  draft,
  busy,
  gpsLoading,
  gpsMessage,
  onChange,
  onCancel,
  onPublish,
  onRequestGps,
}: ReportSheetProps & { visible: boolean }) {
  const [step, setStep] = useState<Step>(1);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const color = TYPE_COLOR[draft.type];
  const totalSteps: Step = draft.type === 'safe' ? 2 : 3;

  useEffect(() => {
    if (visible) setStep(draft.type === 'safe' ? 2 : 1);
  }, [visible, draft.type]);

  function scrollTop() {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }

  function next() {
    Keyboard.dismiss();
    setStep((s) => Math.min(s + 1, totalSteps) as Step);
    scrollTop();
  }

  function back() {
    Keyboard.dismiss();
    if (step === 1) { onCancel(); return; }
    setStep((s) => (s - 1) as Step);
    scrollTop();
  }

  function handlePickPoint(point: MeetingPoint) {
    onChange({ ...draft, meetingPoint: point, latitude: undefined, longitude: undefined });
  }

  const isLast = step === totalSteps;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <Pressable style={styles.modalOverlay} onPress={onCancel} accessibilityLabel="Cerrar formulario">
        <Pressable style={styles.modalCard} onPress={() => {}} accessibilityRole="none">
          {/* Barra de arrastre */}
          <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: C.border, alignSelf: 'center' }} />

          {/* Encabezado */}
          <View style={styles.modalHeader}>
            <Text accessibilityRole="header" style={[styles.modalTitle, { color }]}>
              {TYPE_LABEL[draft.type]}
            </Text>
            <Text style={{ color: C.secondary, fontSize: C.fontSm, fontWeight: '700', flex: 1 }}>
              {STEP_LABEL[step]}
            </Text>
            <Pressable
              style={styles.closeButton}
              onPress={onCancel}
              accessibilityRole="button"
              accessibilityLabel="Cancelar formulario"
            >
              <Ionicons name="close" size={20} color={C.inkSoft} />
            </Pressable>
          </View>

          {/* Indicador de pasos */}
          <View
            style={styles.stepDots}
            accessibilityLabel={`Paso ${step} de ${totalSteps}`}
          >
            {Array.from({ length: totalSteps }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.stepDot,
                  i < step && styles.stepDotActive,
                  i < step && { backgroundColor: color },
                ]}
              />
            ))}
          </View>

          <ScrollView
            ref={scrollRef}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {step === 1 && draft.type !== 'safe' && (
              <CategoryGrid
                selected={draft.category}
                onSelect={(category) => onChange({ ...draft, category })}
                color={color}
              />
            )}

            {step === 2 && (
              <LocationStep
                draft={draft}
                gpsLoading={gpsLoading}
                gpsMessage={gpsMessage}
                onUseGps={onRequestGps}
                onPickPoint={handlePickPoint}
              />
            )}

            {step === 3 && draft.type !== 'safe' && (
              <NoteStep draft={draft} onChange={onChange} />
            )}

            {/* Navegación */}
            <View style={styles.formActions}>
              <Pressable
                style={[styles.formActionButton, styles.formActionCancel]}
                onPress={back}
                accessibilityRole="button"
                accessibilityLabel={step === 1 ? 'Cancelar' : 'Paso anterior'}
                disabled={busy}
              >
                <Text style={styles.formActionTextCancel}>
                  {step === 1 ? 'Cancelar' : 'Atrás'}
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.formActionButton,
                  styles.formActionPrimary,
                  { backgroundColor: color, borderColor: color },
                  (busy || pressed) && { opacity: 0.5 },
                ]}
                onPress={isLast ? onPublish : next}
                accessibilityRole="button"
                accessibilityLabel={isLast ? 'Publicar reporte' : 'Siguiente paso'}
                disabled={busy}
              >
                {busy
                  ? <ActivityIndicator color={C.onDark} />
                  : <Text style={styles.formActionTextPrimary}>
                      {isLast ? 'Publicar' : 'Siguiente'}
                    </Text>}
              </Pressable>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

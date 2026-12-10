import * as Location from 'expo-location';
import { useRef, useState } from 'react';
import type { ReportRepository } from '../../../../application/types/reportRepository';
import { meetingPoints } from '../../../../domain/constants/reportCatalog';
import type { Report, ReportDraft, ReportType } from '../../../../domain/types/report';
import { OfflineQueuedError } from '../../../../infrastructure/services/offlineQueue';

export function useReportActions(repository: ReportRepository, reload: () => void) {
  const [draft, setDraft] = useState<ReportDraft>();
  const [busy, setBusy] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsMessage, setGpsMessage] = useState<string>();
  const [feedback, setFeedback] = useState<{ message: string; kind: 'success' | 'error' | 'offline' }>();
  const writing = useRef(false);

  async function save(action: () => Promise<void>, success: string, failure: string) {
    if (writing.current) return;
    writing.current = true;
    setBusy(true);
    setFeedback(undefined);
    try {
      await action();
      setFeedback({ message: success, kind: 'success' });
      reload();
    } catch (error) {
      if (error instanceof OfflineQueuedError) {
        setFeedback({
          message: 'Guardado sin conexión. Se enviará cuando vuelva la señal.',
          kind: 'offline',
        });
        reload();
      } else {
        setFeedback({ message: failure, kind: 'error' });
      }
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }

  function publish() {
    if (!draft) return;
    void save(async () => {
      await repository.publish(draft);
      setDraft(undefined);
      setGpsMessage(undefined);
    }, 'Publicado.', 'Error al publicar. Revisa la conexión.');
  }

  async function resolve(report: Report) {
    await save(
      () => repository.resolve(report.id),
      report.type === 'need' ? 'Marcado como atendido.' : 'Oferta cerrada.',
      'No se pudo actualizar el estado. Reintenta.',
    );
  }

  async function claim(report: Report) {
    await save(
      () => repository.claim(report.id),
      'Confirmado. Te dirigirás a ayudar.',
      'No se pudo confirmar. Intenta de nuevo.',
    );
  }

  async function getLocation(): Promise<{ latitude: number; longitude: number } | undefined> {
    setGpsLoading(true);
    setGpsMessage(undefined);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        setGpsMessage('Sin permiso de ubicación. Elige un punto de encuentro.');
        return undefined;
      }
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      return { latitude: position.coords.latitude, longitude: position.coords.longitude };
    } catch {
      setGpsMessage('No se pudo obtener la ubicación. Elige un punto de encuentro.');
      return undefined;
    } finally {
      setGpsLoading(false);
    }
  }

  async function reportSafe() {
    if (writing.current) return;
    const coords = await getLocation();
    const fallback = meetingPoints.centro;
    const safeDraft: ReportDraft = {
      type:         'safe',
      category:     'other',
      meetingPoint: 'centro',
      latitude:     coords?.latitude  ?? fallback.latitude,
      longitude:    coords?.longitude ?? fallback.longitude,
    };
    void save(
      () => repository.publish(safeDraft),
      'Estado publicado.',
      'No se pudo enviar. Reintenta.',
    );
  }

  function startDraft(type: ReportType) {
    setFeedback(undefined);
    setGpsMessage(undefined);
    setDraft({ type, category: 'water', meetingPoint: 'tarqui' });
  }

  function cancelDraft() {
    setDraft(undefined);
    setGpsMessage(undefined);
  }

  async function requestGps() {
    if (!draft) return;
    const coords = await getLocation();
    if (coords) setDraft({ ...draft, ...coords });
  }

  return {
    draft,
    busy,
    gpsLoading,
    gpsMessage,
    feedback,
    startDraft,
    cancelDraft,
    setDraft,
    publish,
    reportSafe,
    requestGps,
    resolve,
    claim,
  };
}

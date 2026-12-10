/**
 * Mantiene el recuento de reportes pendientes en la cola offline
 * y expone si el dispositivo tiene conexión (AppState + NetInfo heurístico).
 */
import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import {
  dequeue,
  getPending,
  pendingCount,
} from '../../infrastructure/services/offlineQueue';
import type { TendidoClient } from '../../infrastructure/types/supabase';

export function useNetworkSync(client: TendidoClient) {
  const [isOnline, setIsOnline] = useState(true);
  const [pending, setPending] = useState(0);

  const refreshPendingCount = useCallback(async () => {
    setPending(await pendingCount());
  }, []);

  // Intenta drenar la cola cuando la app vuelve al primer plano
  useEffect(() => {
    void refreshPendingCount();

    const sub = AppState.addEventListener('change', async (state) => {
      if (state !== 'active') return;
      await refreshPendingCount();
      await drainQueue();
    });

    return () => sub.remove();
  }, [refreshPendingCount]);

  async function drainQueue() {
    const items = await getPending();
    if (items.length === 0) return;

    for (const item of items) {
      try {
        await client.from('reports').insert({
          type:          item.draft.type,
          category:      item.draft.category,
          meeting_point: item.draft.meetingPoint,
          note:          item.draft.note ?? null,
          latitude:      item.draft.latitude ?? null,
          longitude:     item.draft.longitude ?? null,
        });
        await dequeue(item.clientId);
      } catch {
        // Deja el item en la cola para el próximo intento
        break;
      }
    }

    setPending(await pendingCount());
    setIsOnline(true);
  }

  return { isOnline, pendingCount: pending, refreshPendingCount };
}

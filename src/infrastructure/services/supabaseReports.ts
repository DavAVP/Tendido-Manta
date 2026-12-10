import { AppState } from 'react-native';
import type { ReportRepository } from '../../application/types/reportRepository';
import type { Report, ReportDraft } from '../../domain/types/report';
import { OfflineQueuedError, enqueue } from './offlineQueue';
import type { TendidoClient } from '../types/supabase';

export function createSupabaseReports(client: TendidoClient): ReportRepository {
  return {
    async list() {
      const { data, error } = await client.from('reports')
        .select('id, user_id, type, category, meeting_point, status, created_at, note, latitude, longitude')
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return data.map((row): Report => ({
        id:           row.id,
        authorId:     row.user_id,
        type:         row.type,
        category:     row.category,
        meetingPoint: row.meeting_point,
        status:       row.status,
        createdAt:    row.created_at,
        note:         row.note ?? undefined,
        latitude:     row.latitude ?? undefined,
        longitude:    row.longitude ?? undefined,
      }));
    },

    async publish(draft: ReportDraft) {
      try {
        const { error } = await client.from('reports').insert({
          type:          draft.type,
          category:      draft.category,
          meeting_point: draft.meetingPoint,
          note:          draft.note ?? null,
          latitude:      draft.latitude ?? null,
          longitude:     draft.longitude ?? null,
        });
        if (error) throw error;
      } catch (err) {
        // Si es error de red, guardar en cola offline en vez de fallar
        const isNetwork =
          err instanceof TypeError ||
          (err instanceof Error && /network|fetch|connect/i.test(err.message));
        if (isNetwork) {
          await enqueue(draft);
          throw new OfflineQueuedError();
        }
        throw err;
      }
    },

    async resolve(id: string) {
      const { error } = await client.from('reports')
        .update({ status: 'resolved' })
        .eq('id', id)
        .select('id')
        .single();
      if (error) throw error;
    },

    async claim(id: string) {
      const { error } = await client.from('reports')
        .update({ status: 'claimed' })
        .eq('id', id)
        .eq('status', 'open')
        .select('id')
        .single();
      if (error) throw error;
    },

    subscribe(onChange, onStatus) {
      const channel = client.channel('tendido-reports')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'reports' }, onChange)
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'reports' }, onChange)
        .subscribe((status) => {
          onStatus(status === 'SUBSCRIBED' ? 'live' : 'disconnected');
          if (status === 'SUBSCRIBED') onChange();
        });

      const lifecycle = AppState.addEventListener('change', (state) => {
        if (state === 'active') {
          void client.auth.startAutoRefresh();
          onChange();
        } else {
          void client.auth.stopAutoRefresh();
        }
      });

      return () => {
        lifecycle.remove();
        void client.removeChannel(channel);
      };
    },
  };
}

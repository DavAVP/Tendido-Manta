import { AppState } from 'react-native';
import type { ReportRepository } from '../../application/types/reportRepository';
import type { Report, ReportDraft } from '../../domain/types/report';
import type { TendidoClient } from '../types/supabase';

export function createSupabaseReports(client: TendidoClient): ReportRepository {
  return {
    async list() {
      const { data, error } = await client.from('reports')
        .select('id, user_id, type, category, meeting_point, status, created_at')
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      return data.map((row): Report => ({
        id: row.id,
        authorId: row.user_id,
        type: row.type,
        category: row.category,
        meetingPoint: row.meeting_point,
        status: row.status,
        createdAt: row.created_at,
      }));
    },

    async publish(draft: ReportDraft) {
      const { error } = await client.from('reports').insert({
        type: draft.type,
        category: draft.category,
        meeting_point: draft.meetingPoint,
      });
      if (error) throw error;
    },

    async resolve(id: string) {
      const { error } = await client.from('reports').update({ status: 'resolved' })
        .eq('id', id).select('id').single();
      if (error) throw error;
    },

    subscribe(onChange, onStatus) {
      const channel = client.channel('tendido-reports')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, onChange)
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

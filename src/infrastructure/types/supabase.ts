import type { SupabaseClient } from '@supabase/supabase-js';
import type { Report } from '../../domain/types/report';

type ReportRow = {
  id: string;
  user_id: string;
  type: Report['type'];
  category: Report['category'];
  meeting_point: Report['meetingPoint'];
  status: Report['status'];
  created_at: string;
  note: string | null;
  latitude: number | null;
  longitude: number | null;
};

export type Database = {
  public: {
    Tables: {
      reports: {
        Row: ReportRow;
        Insert: Pick<ReportRow, 'type' | 'category' | 'meeting_point'>
          & { note?: string | null; latitude?: number | null; longitude?: number | null };
        Update: Pick<ReportRow, 'status'>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};

export type TendidoClient = SupabaseClient<Database>;

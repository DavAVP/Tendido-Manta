import type { Report, ReportDraft } from '../../domain/types/report';

export type ConnectionStatus = 'connecting' | 'live' | 'disconnected';

export interface ReportRepository {
  list(): Promise<Report[]>;
  publish(draft: ReportDraft): Promise<void>;
  resolve(id: string): Promise<void>;
  claim(id: string): Promise<void>;
  subscribe(onChange: () => void, onStatus: (status: ConnectionStatus) => void): () => void;
}

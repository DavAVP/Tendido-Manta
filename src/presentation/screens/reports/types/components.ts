import type { Report, ReportDraft } from '../../../../domain/types/report';
import type { findNearestOffer } from '../../../../domain/services/findNearestOffer';

export type ActionProps = {
  label: string;
  onPress: () => void;
  primary?: boolean;
  selected?: boolean;
  disabled?: boolean;
};

export interface ReportFormProps {
  draft: ReportDraft;
  busy: boolean;
  onChange: (draft: ReportDraft) => void;
  onCancel: () => void;
  onPublish: () => void;
}

export interface ReportCardProps {
  report: Report;
  match: ReturnType<typeof findNearestOffer>;
  canResolve: boolean;
  busy: boolean;
  onResolve: () => void;
}

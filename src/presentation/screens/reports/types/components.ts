import type { Report, ReportDraft } from '../../../../domain/types/report';

export type FilterType = 'all' | 'need' | 'offer';

export interface ActionProps {
  label:     string;
  onPress:   () => void;
  primary?:  boolean;
  selected?: boolean;
  disabled?: boolean;
}

export interface ReportSheetProps {
  visible:      boolean;
  draft:        ReportDraft;
  busy:         boolean;
  gpsLoading:   boolean;
  gpsMessage?:  string;
  onChange:     (draft: ReportDraft) => void;
  onCancel:     () => void;
  onPublish:    () => void;
  onRequestGps: () => void;
}

export interface ReportCardProps {
  report:      Report;
  distanceKm?: number;
  isMine:      boolean;
  busy:        boolean;
  onHelp:      () => void;
  onResolve:   () => void;
}

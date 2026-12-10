import type { categories, meetingPoints } from '../constants/reportCatalog';

export type Category     = keyof typeof categories;
export type MeetingPoint = keyof typeof meetingPoints;
export type ReportType   = 'need' | 'offer' | 'safe';

export interface ReportDraft {
  type:        ReportType;
  category:    Category;
  meetingPoint: MeetingPoint;
  note?:       string;
  latitude?:   number;
  longitude?:  number;
}

export interface Report extends ReportDraft {
  id:        string;
  authorId:  string;
  status:    'open' | 'claimed' | 'resolved';
  createdAt: string;
}

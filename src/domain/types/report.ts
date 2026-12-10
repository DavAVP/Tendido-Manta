import type { categories, meetingPoints } from '../constants/reportCatalog';

export type Category = keyof typeof categories;
export type MeetingPoint = keyof typeof meetingPoints;
export type ReportType = 'need' | 'offer';

export interface ReportDraft {
  type: ReportType;
  category: Category;
  meetingPoint: MeetingPoint;
}

export interface Report extends ReportDraft {
  id: string;
  authorId: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

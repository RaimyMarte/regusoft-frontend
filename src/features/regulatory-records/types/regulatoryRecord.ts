export type RegulatoryRecordStatus = 'Draft' | 'In Review' | 'Approved';

export type RegulatoryRecordStatusFilter = 'All' | RegulatoryRecordStatus;

export type RegulatoryRecordCategory =
  | 'Compliance'
  | 'Legal'
  | 'Security'
  | 'Operations';

export type RegulatoryRecordPriority = 'Low' | 'Medium' | 'High';

export interface RegulatoryRecord {
  id: string;
  code: string;
  title: string;
  department: string;
  category: RegulatoryRecordCategory;
  status: RegulatoryRecordStatus;
  priority: RegulatoryRecordPriority;
  dueDate: string;
  updatedAt: string;
}

export interface RegulatoryRecordSummary {
  total: number;
  draft: number;
  inReview: number;
  approved: number;
}

export interface ListRecordsPayload {
  records: RegulatoryRecord[];
  summary: RegulatoryRecordSummary;
}

export interface CreateRegulatoryRecordPayload {
  title: string;
  department: string;
  category: RegulatoryRecordCategory;
  priority: RegulatoryRecordPriority;
  dueDate: string;
}

export interface HealthPayload {
  status: string;
  service: string;
  version: string;
  environment: string;
  timestamp: string;
}

export interface ApiResponse<T> {
  status: number;
  success: boolean;
  data: T | null;
  error: {
    code: string;
    message: string;
  } | null;
  meta: Record<string, unknown> | null;
}

export const NEXT_STATUS_MAP: Record<
  RegulatoryRecordStatus,
  RegulatoryRecordStatus | null
> = {
  Draft: 'In Review',
  'In Review': 'Approved',
  Approved: null,
};

export const RECORD_CATEGORIES: RegulatoryRecordCategory[] = [
  'Compliance',
  'Legal',
  'Security',
  'Operations',
];

export const RECORD_PRIORITIES: RegulatoryRecordPriority[] = [
  'Low',
  'Medium',
  'High',
];

export const STATUS_FILTER_OPTIONS: RegulatoryRecordStatusFilter[] = [
  'All',
  'Draft',
  'In Review',
  'Approved',
];

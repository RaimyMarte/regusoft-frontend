import {
  RegulatoryRecordCategory,
  RegulatoryRecordPriority,
  RegulatoryRecordStatus,
  RegulatoryRecordStatusFilter,
} from '../types/regulatoryRecord';

export const STATUS_LABELS: Record<RegulatoryRecordStatus, string> = {
  Draft: 'Borrador',
  'In Review': 'En revisión',
  Approved: 'Aprobado',
};

export const STATUS_FILTER_LABELS: Record<
  RegulatoryRecordStatusFilter,
  string
> = {
  All: 'Todos',
  Draft: 'Borrador',
  'In Review': 'En revisión',
  Approved: 'Aprobado',
};

export const CATEGORY_LABELS: Record<RegulatoryRecordCategory, string> = {
  Compliance: 'Cumplimiento',
  Legal: 'Legal',
  Security: 'Seguridad',
  Operations: 'Operaciones',
};

export const PRIORITY_LABELS: Record<RegulatoryRecordPriority, string> = {
  Low: 'Baja',
  Medium: 'Media',
  High: 'Alta',
};

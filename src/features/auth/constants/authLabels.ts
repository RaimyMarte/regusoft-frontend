import { UserRole } from '../types/auth';

export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: 'Administrador',
  COMPLIANCE_OFFICER: 'Oficial de Cumplimiento',
  VIEWER: 'Auditor de Consulta',
};

export const USER_ROLE_OPTIONS: UserRole[] = [
  'VIEWER',
  'COMPLIANCE_OFFICER',
  'ADMIN',
];

import React from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { formatDate } from '../../../shared/utils/dateFormatter';
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from '../constants/regulatoryLabels';
import {
  NEXT_STATUS_MAP,
  RegulatoryRecord,
  RegulatoryRecordPriority,
  RegulatoryRecordStatus,
} from '../types/regulatoryRecord';

interface RecordsTableProps {
  records: RegulatoryRecord[];
  isLoading: boolean;
  canWrite: boolean;
  updatingRecordId: string | null;
  onAdvanceStatus: (
    id: string,
    nextStatus: RegulatoryRecordStatus
  ) => Promise<void>;
}

const getStatusChipProps = (status: RegulatoryRecordStatus) => {
  switch (status) {
    case 'Draft':
      return { bgcolor: '#fef3c7', color: '#92400e' };
    case 'In Review':
      return { bgcolor: '#dbeafe', color: '#1e40af' };
    case 'Approved':
      return { bgcolor: '#d1fae5', color: '#065f46' };
  }
};

const getPriorityChipProps = (priority: RegulatoryRecordPriority) => {
  switch (priority) {
    case 'Low':
      return { bgcolor: '#f1f5f9', color: '#475569' };
    case 'Medium':
      return { bgcolor: '#ffedd5', color: '#9a3412' };
    case 'High':
      return { bgcolor: '#fee2e2', color: '#991b1b' };
  }
};

export const RecordsTable: React.FC<RecordsTableProps> = ({
  records,
  isLoading,
  canWrite,
  updatingRecordId,
  onAdvanceStatus,
}) => {
  if (isLoading) {
    return (
      <Stack
        spacing={1.5}
        sx={{
          alignItems: 'center',
          justifyContent: 'center',
          py: 6,
          bgcolor: '#f8fafc',
          borderRadius: 2,
          border: '1px dashed #cbd5e1',
        }}
      >
        <CircularProgress size={28} />
        <Typography variant="body2" color="text.secondary">
          Cargando expedientes regulatorios...
        </Typography>
      </Stack>
    );
  }

  if (records.length === 0) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 6,
          px: 2,
          bgcolor: '#f8fafc',
          borderRadius: 2,
          border: '1px dashed #cbd5e1',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No se encontraron expedientes que coincidan con los filtros actuales.
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer
      sx={{
        border: '1px solid #e2e8f0',
        borderRadius: 2,
      }}
    >
      <Table size="medium">
        <TableHead>
          <TableRow>
            <TableCell>Código</TableCell>
            <TableCell>Expediente / Requisito</TableCell>
            <TableCell>Departamento</TableCell>
            <TableCell>Categoría</TableCell>
            <TableCell>Prioridad</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell>Fecha límite</TableCell>
            <TableCell>Actualizado</TableCell>
            <TableCell align="right">Acción</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {records.map((record) => {
            const nextStatus = NEXT_STATUS_MAP[record.status];
            const isUpdating = updatingRecordId === record.id;

            return (
              <TableRow key={record.id} hover>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Chip
                    label={record.code}
                    size="small"
                    sx={{
                      fontFamily:
                        'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontWeight: 700,
                      bgcolor: '#eff6ff',
                      color: '#1e3a8a',
                      borderRadius: 1.5,
                    }}
                  />
                </TableCell>
                <TableCell sx={{ fontWeight: 600, minWidth: 220 }}>
                  {record.title}
                </TableCell>
                <TableCell>{record.department}</TableCell>
                <TableCell>
                  <Chip
                    label={CATEGORY_LABELS[record.category]}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 500 }}
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={PRIORITY_LABELS[record.priority]}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      ...getPriorityChipProps(record.priority),
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={STATUS_LABELS[record.status]}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      ...getStatusChipProps(record.status),
                    }}
                  />
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  {record.dueDate}
                </TableCell>
                <TableCell
                  sx={{ whiteSpace: 'nowrap', color: 'text.secondary' }}
                >
                  {formatDate(record.updatedAt)}
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  {nextStatus ? (
                    canWrite ? (
                      <Button
                        size="small"
                        variant="outlined"
                        endIcon={<ArrowForwardIcon fontSize="small" />}
                        disabled={isUpdating}
                        onClick={() => onAdvanceStatus(record.id, nextStatus)}
                      >
                        {isUpdating
                          ? 'Actualizando...'
                          : `Pasar a ${STATUS_LABELS[nextStatus]}`}
                      </Button>
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        Solo lectura
                      </Typography>
                    )
                  ) : (
                    <Chip
                      icon={<CheckCircleIcon fontSize="small" />}
                      label="Aprobado"
                      size="small"
                      color="success"
                      variant="outlined"
                      sx={{ fontWeight: 600 }}
                    />
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

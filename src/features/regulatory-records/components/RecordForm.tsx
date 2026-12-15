import React, { useState } from 'react';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import {
  Alert,
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from '../constants/regulatoryLabels';
import {
  CreateRegulatoryRecordPayload,
  RECORD_CATEGORIES,
  RECORD_PRIORITIES,
  RegulatoryRecordCategory,
  RegulatoryRecordPriority,
} from '../types/regulatoryRecord';

interface RecordFormProps {
  onCreateRecord: (payload: CreateRegulatoryRecordPayload) => Promise<void>;
  isSubmitting: boolean;
}

const getDefaultDueDate = (): string => {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toISOString().split('T')[0] || '';
};

export const RecordForm: React.FC<RecordFormProps> = ({
  onCreateRecord,
  isSubmitting,
}) => {
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [category, setCategory] =
    useState<RegulatoryRecordCategory>('Compliance');
  const [priority, setPriority] = useState<RegulatoryRecordPriority>('Medium');
  const [dueDate, setDueDate] = useState(getDefaultDueDate);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!title.trim() || !department.trim() || !dueDate) {
      setFormError('Completa todos los campos obligatorios antes de guardar.');
      return;
    }

    try {
      await onCreateRecord({
        title: title.trim(),
        department: department.trim(),
        category,
        priority,
        dueDate,
      });

      setTitle('');
      setDepartment('');
      setCategory('Compliance');
      setPriority('Medium');
      setDueDate(getDefaultDueDate());
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo registrar el expediente.';
      setFormError(message);
    }
  };

  return (
    <Paper component="section" sx={{ p: 3 }}>
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="h6" component="h2">
          Nuevo expediente regulatorio
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Los nuevos registros se crean automáticamente con estado inicial{' '}
          <strong>{STATUS_LABELS.Draft}</strong>.
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(3, minmax(0, 1fr))',
            },
            gap: 2,
          }}
        >
          <TextField
            label="Título del requisito"
            placeholder="Ej. Auditoría de controles de acceso ISO 27001"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            size="small"
            fullWidth
            sx={{ gridColumn: { sm: 'span 2' } }}
          />

          <TextField
            label="Departamento"
            placeholder="Ej. Seguridad de la Información"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            required
            size="small"
            fullWidth
          />

          <TextField
            select
            label="Categoría"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as RegulatoryRecordCategory)
            }
            required
            size="small"
            fullWidth
          >
            {RECORD_CATEGORIES.map((option) => (
              <MenuItem key={option} value={option}>
                {CATEGORY_LABELS[option]}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Prioridad"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as RegulatoryRecordPriority)
            }
            required
            size="small"
            fullWidth
          >
            {RECORD_PRIORITIES.map((option) => (
              <MenuItem key={option} value={option}>
                {PRIORITY_LABELS[option]}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Fecha límite"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            required
            size="small"
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>

        {formError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {formError}
          </Alert>
        )}

        <Stack direction="row" sx={{ justifyContent: 'flex-end', mt: 2.5 }}>
          <Button
            type="submit"
            variant="contained"
            startIcon={<AddCircleIcon />}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Guardando...' : 'Registrar expediente'}
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

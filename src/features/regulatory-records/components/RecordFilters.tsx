import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import {
  InputAdornment,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { STATUS_FILTER_LABELS } from '../constants/regulatoryLabels';
import {
  RegulatoryRecordStatusFilter,
  STATUS_FILTER_OPTIONS,
} from '../types/regulatoryRecord';

interface RecordFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: RegulatoryRecordStatusFilter;
  onStatusFilterChange: (status: RegulatoryRecordStatusFilter) => void;
}

export const RecordFilters: React.FC<RecordFiltersProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}) => {
  const handleStatusChange = (
    _event: React.MouseEvent<HTMLElement>,
    nextStatus: RegulatoryRecordStatusFilter | null
  ) => {
    if (nextStatus !== null) {
      onStatusFilterChange(nextStatus);
    }
  };

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={2}
      sx={{
        justifyContent: 'space-between',
        alignItems: { xs: 'stretch', md: 'center' },
        mb: 2.5,
      }}
    >
      <TextField
        size="small"
        placeholder="Buscar por código (REG-101), título o departamento..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        sx={{ minWidth: { md: 360 }, flex: { md: '0 1 420px' } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
          },
        }}
      />

      <ToggleButtonGroup
        exclusive
        size="small"
        value={statusFilter}
        onChange={handleStatusChange}
        aria-label="Filtrar por estado"
        sx={{
          flexWrap: 'wrap',
          '& .MuiToggleButton-root': {
            px: 1.75,
            fontWeight: 600,
            textTransform: 'none',
          },
        }}
      >
        {STATUS_FILTER_OPTIONS.map((status) => (
          <ToggleButton key={status} value={status}>
            {STATUS_FILTER_LABELS[status]}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Stack>
  );
};

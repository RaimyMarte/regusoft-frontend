import React, { useCallback, useState } from 'react';
import {
  Alert,
  Box,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Header } from './components/Header';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { RecordFilters } from './components/RecordFilters';
import { RecordForm } from './components/RecordForm';
import { RecordsTable } from './components/RecordsTable';
import { SummaryCards } from './components/SummaryCards';
import {
  useApiHealth,
  useNotifications,
  useRegulatoryRecords,
} from './hooks';
import {
  CreateRegulatoryRecordPayload,
  RegulatoryRecordStatus,
} from './types/regulatoryRecord';

export const App: React.FC = () => {
  const { apiOnline, setApiOnline } = useApiHealth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const {
    notifications,
    unreadCount,
    isLoading: isLoadingNotifications,
    markingId,
    error: notificationsError,
    markAsRead,
    refresh: refreshNotifications,
  } = useNotifications();

  const {
    records,
    summary,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    isLoading,
    isSubmitting,
    updatingRecordId,
    error,
    createRecord,
    advanceStatus,
  } = useRegulatoryRecords({ onConnectionChange: setApiOnline });

  const handleCreateRecord = useCallback(
    async (payload: CreateRegulatoryRecordPayload) => {
      await createRecord(payload);
      await refreshNotifications();
    },
    [createRecord, refreshNotifications]
  );

  const handleAdvanceStatus = useCallback(
    async (id: string, nextStatus: RegulatoryRecordStatus) => {
      await advanceStatus(id, nextStatus);
      await refreshNotifications();
    },
    [advanceStatus, refreshNotifications]
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Header
        apiOnline={apiOnline}
        unreadNotifications={unreadCount}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />

      <NotificationsDrawer
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        isLoading={isLoadingNotifications}
        markingId={markingId}
        error={notificationsError}
        onMarkAsRead={markAsRead}
      />

      <Container maxWidth="lg" component="main" sx={{ py: 3.5, flex: 1 }}>
        <Stack spacing={3}>
          <SummaryCards
            summary={summary}
            activeStatus={statusFilter}
            onSelectStatus={setStatusFilter}
          />

          <RecordForm
            onCreateRecord={handleCreateRecord}
            isSubmitting={isSubmitting}
          />

          <Paper component="section" sx={{ p: 3 }}>
            <Box sx={{ mb: 2.5 }}>
              <Typography variant="h6" component="h2">
                Expedientes y requisitos normativos
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Mostrando {records.length} de {summary.total} registros activos
              </Typography>
            </Box>

            <RecordFilters
              search={search}
              onSearchChange={setSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <RecordsTable
              records={records}
              isLoading={isLoading}
              updatingRecordId={updatingRecordId}
              onAdvanceStatus={handleAdvanceStatus}
            />
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
};

export default App;

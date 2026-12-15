import React, { useCallback, useState } from 'react';
import {
  Alert,
  Box,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import {
  AuthScreen,
  AuthSession,
  AuthUser,
  SessionsDialog,
  useAuth,
} from '../features/auth';
import {
  NotificationsDrawer,
  useNotifications,
} from '../features/notifications';
import {
  CreateRegulatoryRecordPayload,
  RecordFilters,
  RecordForm,
  RecordsTable,
  RegulatoryRecordStatus,
  SummaryCards,
  useRegulatoryRecords,
} from '../features/regulatory-records';
import { Header } from '../shared/components/Header';
import { useApiHealth } from '../shared/hooks/useApiHealth';

interface AuthenticatedDashboardProps {
  user: AuthUser;
  canWrite: boolean;
  currentSessionId: string | null;
  sessions: AuthSession[];
  isLoadingSessions: boolean;
  onLoadSessions: () => Promise<void>;
  onLogout: () => Promise<void>;
}

const AuthenticatedDashboard: React.FC<AuthenticatedDashboardProps> = ({
  user,
  canWrite,
  currentSessionId,
  sessions,
  isLoadingSessions,
  onLoadSessions,
  onLogout,
}) => {
  const { apiOnline, setApiOnline } = useApiHealth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [sessionsOpen, setSessionsOpen] = useState(false);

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

  const handleOpenSessions = useCallback(() => {
    setSessionsOpen(true);
    void onLoadSessions();
  }, [onLoadSessions]);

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
        user={user}
        unreadNotifications={unreadCount}
        onOpenNotifications={() => setNotificationsOpen(true)}
        onOpenSessions={handleOpenSessions}
        onLogout={() => void onLogout()}
      />

      <NotificationsDrawer
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        canWrite={canWrite}
        isLoading={isLoadingNotifications}
        markingId={markingId}
        error={notificationsError}
        onMarkAsRead={markAsRead}
      />

      <SessionsDialog
        open={sessionsOpen}
        onClose={() => setSessionsOpen(false)}
        sessions={sessions}
        currentSessionId={currentSessionId}
        isLoading={isLoadingSessions}
        onLogout={onLogout}
      />

      <Container maxWidth="lg" component="main" sx={{ py: 3.5, flex: 1 }}>
        <Stack spacing={3}>
          {!canWrite && (
            <Alert severity="info">
              Has iniciado sesión con rol de solo lectura. Puedes consultar
              expedientes y notificaciones, pero no crear ni modificar
              registros.
            </Alert>
          )}

          <SummaryCards
            summary={summary}
            activeStatus={statusFilter}
            onSelectStatus={setStatusFilter}
          />

          {canWrite && (
            <RecordForm
              onCreateRecord={handleCreateRecord}
              isSubmitting={isSubmitting}
            />
          )}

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
              canWrite={canWrite}
              updatingRecordId={updatingRecordId}
              onAdvanceStatus={handleAdvanceStatus}
            />
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
};

export const App: React.FC = () => {
  const {
    user,
    isAuthenticated,
    canWrite,
    currentSessionId,
    sessions,
    isSubmitting,
    isLoadingSessions,
    authError,
    setAuthError,
    login,
    register,
    logout,
    loadSessions,
  } = useAuth();

  if (!isAuthenticated || !user) {
    return (
      <AuthScreen
        onLogin={login}
        onRegister={register}
        isSubmitting={isSubmitting}
        authError={authError}
        onClearError={() => setAuthError(null)}
      />
    );
  }

  return (
    <AuthenticatedDashboard
      user={user}
      canWrite={canWrite}
      currentSessionId={currentSessionId}
      sessions={sessions}
      isLoadingSessions={isLoadingSessions}
      onLoadSessions={loadSessions}
      onLogout={logout}
    />
  );
};

export default App;

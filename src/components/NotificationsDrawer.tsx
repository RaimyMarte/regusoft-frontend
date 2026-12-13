import React from 'react';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import NotificationsIcon from '@mui/icons-material/Notifications';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Drawer,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { NOTIFICATION_EVENT_LABELS } from '../constants/notificationLabels';
import { RegulatoryNotification } from '../types/notification';

interface NotificationsDrawerProps {
  open: boolean;
  onClose: () => void;
  notifications: RegulatoryNotification[];
  unreadCount: number;
  isLoading: boolean;
  markingId: string | null;
  error: string | null;
  onMarkAsRead: (id: string) => Promise<void>;
}

const formatDateTime = (isoString: string): string => {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return isoString;
  }

  return new Intl.DateTimeFormat('es-DO', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
};

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  open,
  onClose,
  notifications,
  unreadCount,
  isLoading,
  markingId,
  error,
  onMarkAsRead,
}) => {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 420 },
            display: 'flex',
            flexDirection: 'column',
            bgcolor: '#f8fafc',
          },
        },
      }}
    >
      <Box sx={{ p: 2.5, bgcolor: '#ffffff' }}>
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <NotificationsIcon color="primary" />
            <Box>
              <Typography variant="h6" component="h2">
                Notificaciones
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {unreadCount > 0
                  ? `${unreadCount} sin leer`
                  : 'Todas las notificaciones leídas'}
              </Typography>
            </Box>
          </Stack>

          <IconButton onClick={onClose} aria-label="Cerrar notificaciones">
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>

      <Divider />

      <Box sx={{ p: 2, flex: 1, overflowY: 'auto' }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {isLoading ? (
          <Stack
            spacing={1.5}
            sx={{ alignItems: 'center', justifyContent: 'center', py: 6 }}
          >
            <CircularProgress size={26} />
            <Typography variant="body2" color="text.secondary">
              Cargando notificaciones...
            </Typography>
          </Stack>
        ) : notifications.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 6,
              px: 2,
              bgcolor: '#ffffff',
              borderRadius: 2,
              border: '1px dashed #cbd5e1',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Aún no hay notificaciones regulatorias registradas.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={1.5}>
            {notifications.map((item) => {
              const isMarking = markingId === item.id;
              const eventColor =
                item.event === 'RECORD_CREATED'
                  ? { bgcolor: '#dbeafe', color: '#1e40af' }
                  : { bgcolor: '#fef3c7', color: '#92400e' };

              return (
                <Paper
                  key={item.id}
                  sx={{
                    p: 2,
                    borderLeft: item.isRead
                      ? '1px solid #e2e8f0'
                      : '4px solid #1d4ed8',
                    bgcolor: item.isRead ? '#ffffff' : '#f8fbff',
                  }}
                >
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 1,
                    }}
                  >
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                      <Chip
                        label={item.recordCode}
                        size="small"
                        sx={{
                          fontFamily:
                            'ui-monospace, SFMono-Regular, Menlo, monospace',
                          fontWeight: 700,
                          fontSize: '0.7rem',
                          bgcolor: '#eff6ff',
                          color: '#1e3a8a',
                          borderRadius: 1,
                        }}
                      />
                      <Chip
                        label={NOTIFICATION_EVENT_LABELS[item.event]}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          ...eventColor,
                        }}
                      />
                    </Stack>

                    <Typography variant="caption" color="text.secondary">
                      {formatDateTime(item.createdAt)}
                    </Typography>
                  </Stack>

                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 0.5 }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: item.isRead ? 0 : 1.5 }}
                  >
                    {item.message}
                  </Typography>

                  {!item.isRead && (
                    <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<CheckIcon fontSize="small" />}
                        disabled={isMarking}
                        onClick={() => onMarkAsRead(item.id)}
                      >
                        {isMarking ? 'Guardando...' : 'Marcar como leída'}
                      </Button>
                    </Stack>
                  )}
                </Paper>
              );
            })}
          </Stack>
        )}
      </Box>
    </Drawer>
  );
};

import React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import DevicesIcon from '@mui/icons-material/Devices';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { formatDateTime } from '../../../shared/utils/dateFormatter';
import { AuthSession } from '../types/auth';

interface SessionsDialogProps {
  open: boolean;
  onClose: () => void;
  sessions: AuthSession[];
  currentSessionId: string | null;
  isLoading: boolean;
  onLogout: () => Promise<void>;
}

export const SessionsDialog: React.FC<SessionsDialogProps> = ({
  open,
  onClose,
  sessions,
  currentSessionId,
  isLoading,
  onLogout,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <DevicesIcon color="primary" />
            <Typography variant="h6" component="span">
              Sesiones activas
            </Typography>
          </Stack>
          <IconButton onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        {isLoading ? (
          <Stack
            spacing={1.5}
            sx={{ alignItems: 'center', justifyContent: 'center', py: 4 }}
          >
            <CircularProgress size={26} />
            <Typography variant="body2" color="text.secondary">
              Consultando sesiones activas...
            </Typography>
          </Stack>
        ) : sessions.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No hay sesiones activas registradas.
          </Typography>
        ) : (
          <Stack spacing={1.5}>
            {sessions.map((session) => {
              const isCurrent = session.id === currentSessionId;
              return (
                <Paper key={session.id} sx={{ p: 2 }}>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 0.75,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily:
                          'ui-monospace, SFMono-Regular, Menlo, monospace',
                        fontWeight: 700,
                      }}
                    >
                      ID: {session.id.slice(0, 13)}...
                    </Typography>
                    <Chip
                      label={isCurrent ? 'Sesión actual' : 'Activa'}
                      size="small"
                      color={isCurrent ? 'primary' : 'success'}
                      variant={isCurrent ? 'filled' : 'outlined'}
                    />
                  </Stack>
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block' }}
                    >
                      Iniciada: {formatDateTime(session.createdAt)}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block' }}
                    >
                      Expira: {formatDateTime(session.expiresAt)}
                    </Typography>
                  </Box>
                </Paper>
              );
            })}
          </Stack>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Cerrar</Button>
        <Button variant="outlined" color="error" onClick={onLogout}>
          Cerrar sesión actual
        </Button>
      </DialogActions>
    </Dialog>
  );
};

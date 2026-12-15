import React from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DevicesIcon from '@mui/icons-material/Devices';
import ErrorIcon from '@mui/icons-material/Error';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import LogoutIcon from '@mui/icons-material/Logout';
import NotificationsIcon from '@mui/icons-material/Notifications';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Chip,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { AuthUser, ROLE_LABELS } from '../../features/auth';

interface HeaderProps {
  apiOnline: boolean | null;
  user: AuthUser;
  unreadNotifications: number;
  onOpenNotifications: () => void;
  onOpenSessions: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  apiOnline,
  user,
  unreadNotifications,
  onOpenNotifications,
  onOpenSessions,
  onLogout,
}) => {
  const statusConfig =
    apiOnline === null
      ? {
          label: 'Verificando API...',
          icon: <HourglassTopIcon fontSize="small" />,
          color: '#fbbf24',
        }
      : apiOnline
        ? {
            label: 'API Conectada',
            icon: <CheckCircleIcon fontSize="small" />,
            color: '#34d399',
          }
        : {
            label: 'API Desconectada',
            icon: <ErrorIcon fontSize="small" />,
            color: '#f87171',
          };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            py: 2,
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Avatar
              variant="rounded"
              sx={{
                width: 46,
                height: 46,
                background: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
              }}
            >
              <VerifiedUserIcon />
            </Avatar>

            <Box>
              <Stack
                direction="row"
                spacing={1.25}
                useFlexGap
                sx={{ alignItems: 'center', flexWrap: 'wrap' }}
              >
                <Typography variant="h5" component="h1" color="common.white">
                  ReguSoft – Regulated Platform
                </Typography>
                <Chip
                  label={ROLE_LABELS[user.role]}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(56, 189, 248, 0.16)',
                    color: '#7dd3fc',
                    border: '1px solid rgba(125, 211, 252, 0.25)',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                  }}
                />
              </Stack>
              <Typography variant="body2" sx={{ color: '#cbd5e1', mt: 0.4 }}>
                Sesión de <strong>{user.name}</strong> ({user.email})
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <Tooltip title="Notificaciones regulatorias">
              <IconButton
                onClick={onOpenNotifications}
                aria-label="Abrir notificaciones regulatorias"
                sx={{
                  color: '#ffffff',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.16)' },
                }}
              >
                <Badge badgeContent={unreadNotifications} color="error">
                  <NotificationsIcon fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            <Tooltip title="Gestionar sesiones activas">
              <IconButton
                onClick={onOpenSessions}
                aria-label="Gestionar sesiones activas"
                sx={{
                  color: '#ffffff',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.16)' },
                }}
              >
                <DevicesIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Chip
              icon={statusConfig.icon}
              label={statusConfig.label}
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                fontWeight: 600,
                '& .MuiChip-icon': {
                  color: statusConfig.color,
                },
              }}
            />

            <Tooltip title="Cerrar sesión">
              <IconButton
                onClick={onLogout}
                aria-label="Cerrar sesión"
                sx={{
                  color: '#fca5a5',
                  bgcolor: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(248, 113, 113, 0.25)',
                  '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.24)' },
                }}
              >
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

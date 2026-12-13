import React from 'react';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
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

interface HeaderProps {
  apiOnline: boolean | null;
  unreadNotifications: number;
  onOpenNotifications: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  apiOnline,
  unreadNotifications,
  onOpenNotifications,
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
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: 'center' }}
          >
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
                  label="Unidad 1 · Vista Preliminar"
                  size="small"
                  sx={{
                    bgcolor: 'rgba(56, 189, 248, 0.16)',
                    color: '#7dd3fc',
                    border: '1px solid rgba(125, 211, 252, 0.25)',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                  }}
                />
              </Stack>
              <Typography variant="body2" sx={{ color: '#cbd5e1', mt: 0.4 }}>
                Gestión centralizada de expedientes y requisitos de cumplimiento
                normativo
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Tooltip title="Notificaciones regulatorias">
              <IconButton
                onClick={onOpenNotifications}
                aria-label="Abrir notificaciones regulatorias"
                sx={{
                  color: '#ffffff',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.16)',
                  },
                }}
              >
                <Badge badgeContent={unreadNotifications} color="error">
                  <NotificationsIcon fontSize="small" />
                </Badge>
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
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

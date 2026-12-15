import React, { useState } from 'react';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  MenuItem,
  Paper,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { ROLE_LABELS, USER_ROLE_OPTIONS } from '../constants/authLabels';
import { LoginPayload, RegisterPayload, UserRole } from '../types/auth';

interface AuthScreenProps {
  onLogin: (payload: LoginPayload) => Promise<void>;
  onRegister: (payload: RegisterPayload) => Promise<void>;
  isSubmitting: boolean;
  authError: string | null;
  onClearError: () => void;
}

const DEMO_ACCOUNTS: Array<{ email: string; role: UserRole }> = [
  { email: 'admin@regusoft.com', role: 'ADMIN' },
  { email: 'compliance@regusoft.com', role: 'COMPLIANCE_OFFICER' },
  { email: 'viewer@regusoft.com', role: 'VIEWER' },
];

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLogin,
  onRegister,
  isSubmitting,
  authError,
  onClearError,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@regusoft.com');
  const [password, setPassword] = useState('ReguSoft2026!');
  const [role, setRole] = useState<UserRole>('VIEWER');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleTabChange = (
    _event: React.SyntheticEvent,
    nextTab: 'login' | 'register'
  ) => {
    setTab(nextTab);
    setLocalError(null);
    onClearError();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocalError(null);
    onClearError();

    if (!email.trim() || !password) {
      setLocalError('Ingresa tu correo electrónico y contraseña.');
      return;
    }

    if (tab === 'register') {
      if (name.trim().length < 2) {
        setLocalError('El nombre debe tener al menos 2 caracteres.');
        return;
      }
      if (password.length < 8) {
        setLocalError('La contraseña debe tener al menos 8 caracteres.');
        return;
      }
      await onRegister({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });
      return;
    }

    await onLogin({ email: email.trim(), password });
  };

  const displayError = localError || authError;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        p: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper sx={{ p: 4, borderRadius: 3 }}>
          <Stack spacing={2} sx={{ alignItems: 'center', mb: 2.5 }}>
            <Avatar
              variant="rounded"
              sx={{
                width: 52,
                height: 52,
                background: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
              }}
            >
              <VerifiedUserIcon />
            </Avatar>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" component="h1">
                ReguSoft – Regulated Platform
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Acceso seguro por roles y gestión de sesiones
              </Typography>
            </Box>
          </Stack>

          <Tabs
            value={tab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ mb: 2.5 }}
          >
            <Tab label="Iniciar sesión" value="login" />
            <Tab label="Registrarse" value="register" />
          </Tabs>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Stack spacing={2}>
              {tab === 'register' && (
                <TextField
                  label="Nombre completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  size="small"
                  required
                  fullWidth
                />
              )}

              <TextField
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                size="small"
                required
                fullWidth
              />

              <TextField
                label="Contraseña"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                size="small"
                required
                fullWidth
              />

              {tab === 'register' && (
                <TextField
                  select
                  label="Rol"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  size="small"
                  fullWidth
                >
                  {USER_ROLE_OPTIONS.map((option) => (
                    <MenuItem key={option} value={option}>
                      {ROLE_LABELS[option]}
                    </MenuItem>
                  ))}
                </TextField>
              )}

              {displayError && <Alert severity="error">{displayError}</Alert>}

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                startIcon={
                  tab === 'login' ? (
                    <LockOutlinedIcon />
                  ) : (
                    <PersonAddOutlinedIcon />
                  )
                }
              >
                {isSubmitting
                  ? 'Procesando...'
                  : tab === 'login'
                    ? 'Ingresar a la plataforma'
                    : 'Crear cuenta'}
              </Button>
            </Stack>
          </Box>

          {tab === 'login' && (
            <>
              <Divider sx={{ my: 2.5 }} />
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', mb: 1 }}
              >
                Cuentas de prueba (clave: <strong>ReguSoft2026!</strong>):
              </Typography>
              <Stack
                direction="row"
                spacing={0.75}
                useFlexGap
                sx={{ flexWrap: 'wrap' }}
              >
                {DEMO_ACCOUNTS.map((account) => (
                  <Chip
                    key={account.email}
                    label={ROLE_LABELS[account.role]}
                    size="small"
                    clickable
                    variant={email === account.email ? 'filled' : 'outlined'}
                    color={email === account.email ? 'primary' : 'default'}
                    onClick={() => {
                      setEmail(account.email);
                      setPassword('ReguSoft2026!');
                      setLocalError(null);
                      onClearError();
                    }}
                  />
                ))}
              </Stack>
            </>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

import React from 'react';
import EditNoteIcon from '@mui/icons-material/EditNote';
import FolderCopyIcon from '@mui/icons-material/FolderCopy';
import RateReviewIcon from '@mui/icons-material/RateReview';
import VerifiedIcon from '@mui/icons-material/Verified';
import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import { STATUS_LABELS } from '../constants/regulatoryLabels';
import {
  RegulatoryRecordStatusFilter,
  RegulatoryRecordSummary,
} from '../types/regulatoryRecord';

interface SummaryCardsProps {
  summary: RegulatoryRecordSummary;
  activeStatus: RegulatoryRecordStatusFilter;
  onSelectStatus: (status: RegulatoryRecordStatusFilter) => void;
}

interface SummaryCardConfig {
  key: RegulatoryRecordStatusFilter;
  label: string;
  description: string;
  value: number;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({
  summary,
  activeStatus,
  onSelectStatus,
}) => {
  const cards: SummaryCardConfig[] = [
    {
      key: 'All',
      label: 'Total',
      description: 'Expedientes registrados',
      value: summary.total,
      icon: <FolderCopyIcon fontSize="small" />,
      iconBg: '#f1f5f9',
      iconColor: '#0f172a',
    },
    {
      key: 'Draft',
      label: STATUS_LABELS.Draft,
      description: 'Pendientes de revisión',
      value: summary.draft,
      icon: <EditNoteIcon fontSize="small" />,
      iconBg: '#fef3c7',
      iconColor: '#b45309',
    },
    {
      key: 'In Review',
      label: STATUS_LABELS['In Review'],
      description: 'En validación normativa',
      value: summary.inReview,
      icon: <RateReviewIcon fontSize="small" />,
      iconBg: '#dbeafe',
      iconColor: '#1d4ed8',
    },
    {
      key: 'Approved',
      label: STATUS_LABELS.Approved,
      description: 'Cumplimiento aprobado',
      value: summary.approved,
      icon: <VerifiedIcon fontSize="small" />,
      iconBg: '#d1fae5',
      iconColor: '#047857',
    },
  ];

  return (
    <Box
      component="section"
      aria-label="Resumen de cumplimiento"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(4, minmax(0, 1fr))',
        },
        gap: 2,
      }}
    >
      {cards.map((card) => {
        const isActive = activeStatus === card.key;
        return (
          <Card
            key={card.key}
            sx={{
              borderColor: isActive ? 'primary.main' : 'divider',
              boxShadow: isActive
                ? '0 0 0 3px rgba(29, 78, 216, 0.14)'
                : '0 1px 2px rgba(15, 23, 42, 0.04)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.06)',
              },
            }}
          >
            <CardActionArea onClick={() => onSelectStatus(card.key)}>
              <CardContent sx={{ p: 2.5 }}>
                <Stack
                  direction="row"
                  sx={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1.5,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: 'text.secondary',
                    }}
                  >
                    {card.label}
                  </Typography>
                  <Avatar
                    variant="rounded"
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: card.iconBg,
                      color: card.iconColor,
                    }}
                  >
                    {card.icon}
                  </Avatar>
                </Stack>

                <Typography
                  variant="h4"
                  sx={{ fontWeight: 700, lineHeight: 1.1 }}
                >
                  {card.value}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mt: 0.75 }}
                >
                  {card.description}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        );
      })}
    </Box>
  );
};

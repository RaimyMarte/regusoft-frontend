import { useCallback, useEffect, useState } from 'react';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import { regulatoryRecordService } from '../services/regulatoryRecordService';
import {
  CreateRegulatoryRecordPayload,
  RegulatoryRecord,
  RegulatoryRecordStatus,
  RegulatoryRecordStatusFilter,
  RegulatoryRecordSummary,
} from '../types/regulatoryRecord';

const INITIAL_SUMMARY: RegulatoryRecordSummary = {
  total: 0,
  draft: 0,
  inReview: 0,
  approved: 0,
};

interface UseRegulatoryRecordsOptions {
  onConnectionChange?: (online: boolean) => void;
}

export function useRegulatoryRecords(
  options: UseRegulatoryRecordsOptions = {}
) {
  const { onConnectionChange } = options;

  const [records, setRecords] = useState<RegulatoryRecord[]>([]);
  const [summary, setSummary] =
    useState<RegulatoryRecordSummary>(INITIAL_SUMMARY);
  const [statusFilter, setStatusFilter] =
    useState<RegulatoryRecordStatusFilter>('All');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updatingRecordId, setUpdatingRecordId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(search, 200);

  const fetchRecords = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await regulatoryRecordService.listRecords({
        status: statusFilter,
        search: debouncedSearch,
      });

      setRecords(data.records);
      setSummary(data.summary);
      onConnectionChange?.(true);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Error al cargar los expedientes regulatorios.';
      setError(message);
      onConnectionChange?.(false);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, debouncedSearch, onConnectionChange]);

  useEffect(() => {
    void fetchRecords();
  }, [fetchRecords]);

  const createRecord = useCallback(
    async (payload: CreateRegulatoryRecordPayload) => {
      setIsSubmitting(true);
      setError(null);

      try {
        await regulatoryRecordService.createRecord(payload);
        await fetchRecords();
      } finally {
        setIsSubmitting(false);
      }
    },
    [fetchRecords]
  );

  const advanceStatus = useCallback(
    async (id: string, nextStatus: RegulatoryRecordStatus) => {
      setUpdatingRecordId(id);
      setError(null);

      try {
        await regulatoryRecordService.advanceStatus(id, nextStatus);
        await fetchRecords();
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'No se pudo actualizar el estado del expediente.';
        setError(message);
      } finally {
        setUpdatingRecordId(null);
      }
    },
    [fetchRecords]
  );

  return {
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
    refresh: fetchRecords,
  };
}

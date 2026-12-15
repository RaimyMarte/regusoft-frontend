import {
  extractApiError,
  httpClient,
  unwrapApiResponse,
} from '../../../core/api/httpClient';
import { ApiResponse } from '../../../core/api/types';
import {
  CreateRegulatoryRecordPayload,
  HealthPayload,
  ListRecordsPayload,
  RegulatoryRecord,
  RegulatoryRecordStatus,
  RegulatoryRecordStatusFilter,
} from '../types/regulatoryRecord';

export interface ListRecordsParams {
  status?: RegulatoryRecordStatusFilter;
  search?: string;
}

export const regulatoryRecordService = {
  async checkHealth(): Promise<HealthPayload> {
    try {
      const { data } =
        await httpClient.get<ApiResponse<HealthPayload>>('/health');
      return unwrapApiResponse(data);
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async listRecords(params: ListRecordsParams = {}): Promise<ListRecordsPayload> {
    try {
      const queryParams: Record<string, string> = {};

      if (params.status && params.status !== 'All') {
        queryParams.status = params.status;
      }

      if (params.search && params.search.trim().length > 0) {
        queryParams.search = params.search.trim();
      }

      const { data } = await httpClient.get<ApiResponse<ListRecordsPayload>>(
        '/records',
        { params: queryParams }
      );
      return unwrapApiResponse(data);
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async createRecord(
    payload: CreateRegulatoryRecordPayload
  ): Promise<RegulatoryRecord> {
    try {
      const { data } = await httpClient.post<
        ApiResponse<{ record: RegulatoryRecord }>
      >('/records', payload);
      return unwrapApiResponse(data).record;
    } catch (error) {
      throw extractApiError(error);
    }
  },

  async advanceStatus(
    id: string,
    nextStatus: RegulatoryRecordStatus
  ): Promise<RegulatoryRecord> {
    try {
      const { data } = await httpClient.patch<
        ApiResponse<{ record: RegulatoryRecord }>
      >(`/records/${encodeURIComponent(id)}/status`, { status: nextStatus });
      return unwrapApiResponse(data).record;
    } catch (error) {
      throw extractApiError(error);
    }
  },
};

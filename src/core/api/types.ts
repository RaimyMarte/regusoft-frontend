export interface ApiResponse<T> {
  status: number;
  success: boolean;
  data: T | null;
  error: {
    code: string;
    message: string;
  } | null;
  meta: Record<string, unknown> | null;
}

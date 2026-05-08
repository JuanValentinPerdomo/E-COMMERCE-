import { useState, useCallback, useEffect } from 'react';
import { HttpError, ApiErrorCode } from '@/types';

interface UseApiCallState<T> {
  data: T | null;
  isLoading: boolean;
  error: ApiErrorResponse | null;
}

interface ApiErrorResponse {
  message: string;
  code: ApiErrorCode;
  statusCode?: number;
}

export function useApiCall<T>(
  asyncFn: () => Promise<T>,
  dependencies: unknown[] = []
) {
  const [state, setState] = useState<UseApiCallState<T>>({
    data: null,
    isLoading: true,
    error: null,
  });

  const retry = useCallback(async () => {
    setState({ data: null, isLoading: true, error: null });
    try {
      const data = await asyncFn();
      setState({ data, isLoading: false, error: null });
    } catch (err) {
      const error = mapError(err);
      setState({ data: null, isLoading: false, error });
    }
  }, [asyncFn]);

  useEffect(() => {
    retry();
  }, dependencies);

  return { ...state, retry };
}

function mapError(err: unknown): ApiErrorResponse {
  if (err instanceof HttpError) {
    return {
      message: err.message,
      code: err.code,
      statusCode: err.statusCode,
    };
  }

  if (err instanceof Error) {
    return {
      message: err.message,
      code: 'UNKNOWN_ERROR' as ApiErrorCode,
    };
  }

  return {
    message: 'An unexpected error occurred',
    code: 'UNKNOWN_ERROR' as ApiErrorCode,
  };
}

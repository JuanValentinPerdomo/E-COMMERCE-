import { HttpError, ApiErrorCode } from '@/types';

const TIMEOUT_MS = 10000;

interface FetchOptions extends RequestInit {
  timeout?: number;
}

class HttpClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async fetchWithTimeout(
    url: string,
    options: FetchOptions = {}
  ): Promise<Response> {
    const { timeout = TIMEOUT_MS, ...fetchOptions } = options;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        signal: controller.signal,
      });
      return response;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new HttpError('Request timeout', 'TIMEOUT_ERROR');
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private getErrorCode(status: number): ApiErrorCode {
    if (status === 404) return 'NOT_FOUND';
    if (status === 401) return 'UNAUTHORIZED';
    if (status >= 500) return 'SERVER_ERROR';
    if (status >= 400) return 'VALIDATION_ERROR';
    return 'UNKNOWN_ERROR';
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');

    if (!response.ok) {
      const errorCode = this.getErrorCode(response.status);
      let message = `HTTP ${response.status}`;

      if (isJson) {
        try {
          const data = await response.json();
          message = data.message || message;
        } catch {
          // Ignore JSON parse errors
        }
      }

      throw new HttpError(message, errorCode, response.status);
    }

    if (!isJson) {
      throw new HttpError(
        'Invalid response format',
        'UNKNOWN_ERROR'
      );
    }

    try {
      return await response.json();
    } catch {
      throw new HttpError(
        'Failed to parse response',
        'UNKNOWN_ERROR'
      );
    }
  }

  async get<T>(endpoint: string, options?: FetchOptions): Promise<T> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await this.fetchWithTimeout(url, {
        ...options,
        method: 'GET',
      });
      return this.handleResponse<T>(response);
    } catch (error) {
      if (error instanceof HttpError) throw error;
      if (error instanceof TypeError) {
        throw new HttpError(
          'Network connection failed',
          'NETWORK_ERROR'
        );
      }
      throw new HttpError(
        'An unexpected error occurred',
        'UNKNOWN_ERROR'
      );
    }
  }

  async post<T>(
    endpoint: string,
    data?: unknown,
    options?: FetchOptions
  ): Promise<T> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await this.fetchWithTimeout(url, {
        ...options,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        body: data ? JSON.stringify(data) : undefined,
      });
      return this.handleResponse<T>(response);
    } catch (error) {
      if (error instanceof HttpError) throw error;
      if (error instanceof TypeError) {
        throw new HttpError(
          'Network connection failed',
          'NETWORK_ERROR'
        );
      }
      throw new HttpError(
        'An unexpected error occurred',
        'UNKNOWN_ERROR'
      );
    }
  }
}

export const httpClient = new HttpClient('https://fakestoreapi.com');

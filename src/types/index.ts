export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
}

export interface ApiErrorResponse {
  message: string;
  code: ApiErrorCode;
  statusCode?: number;
}

export type ApiErrorCode =
  | 'NETWORK_ERROR'
  | 'TIMEOUT_ERROR'
  | 'NOT_FOUND'
  | 'SERVER_ERROR'
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'UNKNOWN_ERROR';

export class HttpError extends Error {
  constructor(
    message: string,
    public code: ApiErrorCode,
    public statusCode?: number
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export interface ApiError {
  message: string;
  code?: string;
}

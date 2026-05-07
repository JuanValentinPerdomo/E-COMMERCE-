'use client';

import { ReactNode, useState } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onRetry?: () => void;
}

export function ErrorBoundary({ children, onRetry }: ErrorBoundaryProps) {
  const [error, setError] = useState<string | null>(null);

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 my-4">
        <p className="text-red-800 font-semibold">❌ {error}</p>
        {onRetry && (
          <button
            onClick={() => {
              setError(null);
              onRetry();
            }}
            className="mt-3 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
          >
            Reintentar
          </button>
        )}
      </div>
    );
  }

  return <>{children}</>;
}

export function useErrorHandler() {
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: unknown) => {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError(String(err));
    }
  };

  const clearError = () => setError(null);

  return { error, handleError, clearError };
}

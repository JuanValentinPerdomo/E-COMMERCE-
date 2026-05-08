interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="text-3xl">❌</div>
        <div className="flex-1">
          <h3 className="font-semibold text-red-800 dark:text-red-300 mb-2">
            Something went wrong
          </h3>
          <p className="text-red-700 dark:text-red-400 text-sm mb-4">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-800 text-white px-4 py-2 rounded-lg transition text-sm font-semibold"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

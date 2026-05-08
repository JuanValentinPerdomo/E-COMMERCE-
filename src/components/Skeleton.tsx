export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-gray-300 dark:bg-slate-700 rounded ${className}`}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md dark:shadow-slate-900/50 overflow-hidden border border-gray-100 dark:border-slate-700">
      {/* Image placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-700 dark:to-slate-600 animate-pulse" />

      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />
        <div className="h-3 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-5/6" />

        {/* Description */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />
          <div className="h-3 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-4/5" />
        </div>

        {/* Rating */}
        <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-24" />

        {/* Price and category */}
        <div className="flex justify-between">
          <div className="h-6 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-20" />
          <div className="h-6 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-20" />
        </div>

        {/* Button area */}
        <div className="flex gap-2 pt-2">
          <div className="h-10 bg-gray-300 dark:bg-slate-700 rounded-lg animate-pulse w-16" />
          <div className="h-10 bg-gray-300 dark:bg-slate-700 rounded-lg animate-pulse flex-1" />
        </div>
      </div>
    </div>
  );
}

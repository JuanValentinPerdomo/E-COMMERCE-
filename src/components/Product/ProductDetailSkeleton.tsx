export function ProductDetailSkeleton() {
  return (
    <div className="space-y-8">
      {/* Back button skeleton */}
      <div className="h-5 w-32 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />

      {/* Product detail card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-slate-900/50 p-8 md:p-12 border border-gray-200 dark:border-slate-700">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-700 dark:to-slate-600 rounded-xl animate-pulse" />

          {/* Details */}
          <div className="space-y-6">
            {/* Category + Title */}
            <div className="space-y-3">
              <div className="h-4 w-24 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />
              <div className="h-8 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-5/6" />
              <div className="h-6 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-3/4" />
            </div>

            {/* Rating */}
            <div className="h-6 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-48 pb-4 border-b border-gray-200 dark:border-slate-700" />

            {/* Description */}
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />
              <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />
              <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-5/6" />
            </div>

            {/* Price box */}
            <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-slate-900 dark:to-slate-800 rounded-xl p-6">
              <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-16 mb-2" />
              <div className="h-10 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-40" />
            </div>

            {/* Add to cart buttons */}
            <div className="flex gap-4">
              <div className="h-12 bg-gray-300 dark:bg-slate-700 rounded-lg animate-pulse w-20" />
              <div className="h-12 bg-gray-300 dark:bg-slate-700 rounded-lg animate-pulse flex-1" />
            </div>

            {/* View cart link */}
            <div className="h-5 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-32" />
          </div>
        </div>
      </div>

      {/* Recommendations skeleton */}
      <div className="space-y-6 pt-6 border-t border-gray-200 dark:border-slate-700">
        <div className="space-y-2">
          <div className="h-8 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-48" />
          <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-64" />
        </div>

        {/* Recommendations grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-md dark:shadow-slate-900/50 overflow-hidden border border-gray-100 dark:border-slate-700"
            >
              <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-slate-700 dark:to-slate-600 animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded animate-pulse" />
                <div className="h-3 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-5/6" />
                <div className="h-3 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-full" />
                <div className="h-3 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-4/5" />
                <div className="flex justify-between gap-2 pt-2">
                  <div className="h-6 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-20" />
                  <div className="h-6 bg-gray-300 dark:bg-slate-700 rounded animate-pulse w-20" />
                </div>
                <div className="flex gap-2 pt-2">
                  <div className="h-10 bg-gray-300 dark:bg-slate-700 rounded-lg animate-pulse w-16" />
                  <div className="h-10 bg-gray-300 dark:bg-slate-700 rounded-lg animate-pulse flex-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

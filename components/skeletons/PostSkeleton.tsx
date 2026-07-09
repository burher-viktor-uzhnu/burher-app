export function PostSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse border border-amber-100">
      <div className="h-6 bg-gray-200 rounded-xl w-3/4 mb-3"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded-lg"></div>
        <div className="h-4 bg-gray-200 rounded-lg"></div>
      </div>
      <div className="h-3 bg-gray-200 rounded-lg w-32 mt-4"></div>
    </div>
  );
}
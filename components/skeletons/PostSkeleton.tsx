export function PostSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse border border-amber-100">
      <div className="h-6 bg-gray-200 rounded-xl w-3/4 mb-3"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded-lg"></div>
        <div className="h-4 bg-gray-200 rounded-lg"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-5/6"></div>
      </div>
      <div className="h-3 bg-gray-200 rounded-lg w-32 mt-4"></div>
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse border border-amber-100">
      <div className="h-4 bg-gray-200 rounded-lg w-24 mb-2"></div>
      <div className="h-10 bg-gray-200 rounded-xl w-16"></div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-amber-100">
      <table className="w-full">
        <thead className="bg-amber-50/50">
          <tr>
            {[...Array(5)].map((_, i) => (
              <th key={i} className="px-6 py-4">
                <div className="h-4 bg-gray-200 rounded-lg w-20 animate-pulse"></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...Array(rows)].map((_, i) => (
            <tr key={i} className="border-t border-gray-100">
              {[...Array(5)].map((_, j) => (
                <td key={j} className="px-6 py-4">
                  <div className="h-4 bg-gray-200 rounded-lg animate-pulse"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
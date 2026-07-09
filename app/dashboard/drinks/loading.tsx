import { StatSkeleton } from "@/components/skeletons/StatSkeleton";

export default function DrinksLoading() {
  return (
    <div className="space-y-6">
      {/* Анімований заголовок */}
      <div className="flex justify-between items-center animate-pulse">
        <div className="h-10 bg-gray-700 rounded-xl w-48"></div>
        <div className="h-10 bg-gray-700 rounded-xl w-36"></div>
      </div>

      {/* Імітація таблиці, що завантажується */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden shadow-xl p-6 space-y-4">
        <div className="h-6 bg-gray-700 rounded-lg w-full animate-pulse"></div>
        <div className="h-12 bg-gray-700/50 rounded-xl w-full animate-pulse"></div>
        <div className="h-12 bg-gray-700/50 rounded-xl w-full animate-pulse"></div>
        <div className="h-12 bg-gray-700/50 rounded-xl w-full animate-pulse"></div>
      </div>
    </div>
  );
}
import { StatSkeleton } from "@/components/skeletons/StatSkeleton";

export default function Loading() {
  return (
    <div className="container mx-auto p-6">
      <div className="h-10 bg-gray-200 rounded-xl w-48 mb-6 animate-pulse"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
      </div>
    </div>
  );
}
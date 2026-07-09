"use client";
import { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="max-w-md mx-auto mt-12 bg-red-50 border border-red-200 rounded-2xl p-6 shadow-sm">
      <h2 className="text-2xl font-black text-red-600 mb-2">Помилка в панелі моніторингу</h2>
      <p className="text-gray-700 font-medium mb-6">{error.message}</p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="bg-orange-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-orange-700 transition cursor-pointer"
        >
          Спробувати знову
        </button>
        <Link
          href="/"
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-300 transition"
        >
          На головну
        </Link>
      </div>
    </div>
  );
}
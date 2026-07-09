"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RoleToggle({ userId, currentRole, currentUserId }: any) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (userId === currentUserId) {
    return <span className="text-xs text-gray-500 font-medium italic">(це ви)</span>;
  }

  const nextRole = currentRole === "admin" ? "user" : "admin";

  const handleToggle = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: nextRole }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Помилка операції");
        return;
      }
      router.refresh();
    } catch {
      alert("Помилка з'єднання з локальною БД");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`text-xs font-black px-3 py-1.5 rounded-xl border transition-all duration-200 active:scale-95 cursor-pointer disabled:opacity-50 ${
        currentRole === "admin" 
          ? "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500 hover:text-white" 
          : "bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500 hover:text-white"
      }`}
    >
      {loading ? "..." : `Зробити ${nextRole}`}
    </button>
  );
}
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface DrinkActionsProps {
  drinkId: string;
}

export default function DrinkActions({ drinkId }: DrinkActionsProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleDelete = () => {
    console.log(`Видалення позиції меню: ${drinkId}`);
    setShowConfirm(false);
    router.push("/dashboard/drinks");
  };

  if (showConfirm) {
    return (
      <div className="flex items-center gap-2 bg-red-50 p-2 rounded-xl border border-red-100">
        <span className="text-red-700 font-bold text-sm px-2">Видалити назавжди?</span>
        <button onClick={handleDelete} className="bg-red-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-red-700 transition text-xs cursor-pointer">
          Так
        </button>
        <button onClick={() => setShowConfirm(false)} className="bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-bold hover:bg-gray-300 transition text-xs cursor-pointer">
          Ні
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-200 transition text-sm cursor-pointer">
        Редагувати
      </button>
      <button onClick={() => setShowConfirm(true)} className="bg-red-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-red-600 transition text-sm cursor-pointer">
        Видалити
      </button>
    </div>
  );
}
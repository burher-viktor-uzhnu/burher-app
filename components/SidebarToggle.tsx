"use client";

interface SidebarToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function SidebarToggle({ isOpen, onToggle }: SidebarToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-center text-gray-400 hover:text-white transition-colors mb-4 cursor-pointer bg-gray-700/50 py-2 rounded-xl text-xs font-bold"
      title={isOpen ? "Згорнути меню" : "Розгорнути меню"}
    >
      {isOpen ? "◀ Згорнути" : "▶ Сайдбар"}
    </button>
  );
}
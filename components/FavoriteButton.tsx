"use client";
import { useFavorites } from "../contexts/FavoritesContext";

interface FavoriteButtonProps {
  drinkId: string | number;
}

export default function FavoriteButton({ drinkId }: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const liked = isFavorite(drinkId);

  return (
    <button
      onClick={() => toggleFavorite(drinkId)}
      className="text-xl transition hover:scale-110 cursor-pointer bg-transparent border-none outline-none select-none"
      title={liked ? "Видалити з обраного" : "Додати до обраного"}
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}
import dbConnect from "./db";
import Drink from "./models/Drink";

export async function getDrinkStats() {
  // 1. Підключаємося до бази даних
  await dbConnect();

  // 2. Витягуємо всі позиції з MongoDB
  const drinks = await Drink.find();
  
  const total = drinks.length;
  const available = drinks.filter((d: any) => d.available).length;
  const unavailable = total - available;
  const categories = [...new Set(drinks.map((d: any) => d.category))];
  
  // 3. Рахуємо середню ціну бургерів у базі
  const avgPrice =
    total > 0
      ? Math.round(drinks.reduce((sum: number, d: any) => sum + d.price, 0) / total)
      : 0;

  // 4. Повертаємо готові цифри для карток статистики
  return {
    total,
    available,
    unavailable,
    categoriesCount: categories.length,
    avgPrice,
  };
}
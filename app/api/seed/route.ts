import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Drink from '@/lib/models/Drink';

const initialBurgers = [
  { name: "Класик Бургер", description: "Соковита яловича котлета, сир чеддер, мариновані огірки, фірмовий соус.", price: 160, emoji: "🍔", category: "Бургери", available: true },
  { name: "BBQ Бекон", description: "Яловичина на грилі, хрусткий бекон, цибулеві кільця, соус барбекю.", price: 195, emoji: "🥓", category: "Бургери", available: true },
  { name: "Кріспі Чикен", description: "Хрустке куряче філе у паніровці, свіжий салат, майонезний соус.", price: 150, emoji: "🍗", category: "Бургери", available: true },
  { name: "Дабл Чізбургер", description: "Дві соковиті котлети, подвійний сир чеддер, свіжа цибуля, кетчуп.", price: 220, emoji: "🧀", category: "Бургери", available: true },
  { name: "Картопля Фрі", description: "Золотиста хрустка картопля фрі з морською сіллю.", price: 65, emoji: "🍟", category: "Гарніри", available: true },
  { name: "Кола Зеро", description: "Освіжаючий газований напій без цукру.", price: 45, emoji: "🥤", category: "Напої", available: true },
  { name: "Сирний Соус", description: "Ніжний соус на основі трьох видів сиру.", price: 25, emoji: "🧀", category: "Соуси", available: true }
];

export async function GET() {
  try {
    await dbConnect();
    await Drink.deleteMany({}); // Очищуємо стару базу перед заливкою
    const created = await Drink.create(initialBurgers);
    return NextResponse.json({
      message: `Базу бургерної успішно наповнено: ${created.length} позицій`,
      drinks: created,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
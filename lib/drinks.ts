export interface Drink {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
  available: boolean;
}

export const drinks: Drink[] = [
  {
    id: "classic-burger",
    name: "Класичний Бургер",
    description: "Соковита котлета з яловичини, сир чеддер, мариновані огірки, цибуля та фірмовий соус.",
    price: 180,
    emoji: "🍔",
    category: "Бургери",
    available: true
  },
  {
    id: "cheese-burger",
    name: "Double Cheese Бургер",
    description: "Для справжніх поціновувачів сиру: дві котлети з яловичини та подвійна порція чеддеру.",
    price: 220,
    emoji: "🧀",
    category: "Бургери",
    available: true
  },
  {
    id: "bbq-burger",
    name: "BBQ Бургер",
    description: "Бургер з беконом, карамелізованою цибулею та пікантним соусом барбекю з димком.",
    price: 195,
    emoji: "🥓",
    category: "Бургери",
    available: false
  },
  {
    id: "french-fries",
    name: "Картопля Фрі",
    description: "Хрустка золотава картопля, смажена в свіжій олії. Подається з сіллю.",
    price: 65,
    emoji: "🍟",
    category: "Гарніри",
    available: true
  },
  {
    id: "cola",
    name: "Кока-Кола",
    description: "Класичний освіжаючий газований напій у скляній пляшці.",
    price: 45,
    emoji: "🥤",
    category: "Напої",
    available: true
  }
];

export function getDrinkById(id: string): Drink | undefined {
  return drinks.find((drink) => drink.id === id);
}
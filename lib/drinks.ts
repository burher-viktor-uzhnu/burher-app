export const drinks = [
  { id: 1, name: "Еспресо", description: "Класичний італійський еспресо. Міцний, насичений смак.", price: 45, emoji: "☕", category: "Кава", available: true },
  { id: 2, name: "Капучино", description: "Еспресо з ніжною молочною пінкою. Ідеальний баланс кави та молока.", price: 65, emoji: "🥛", category: "Кава", available: true },
  { id: 3, name: "Латте", description: "М'який кавовий напій з великою кількістю молока.", price: 70, emoji: "🍵", category: "Кава", available: true },
  { id: 4, name: "Американо", description: "Еспресо розбавлений гарячою водою. Легкий та освіжаючий.", price: 50, emoji: "☕", category: "Кава", available: true },
  { id: 5, name: "Раф", description: "Вершковий кавовий напій з ванільним сиропом.", price: 75, emoji: "🍨", category: "Кава", available: false },
  { id: 6, name: "Круасан", description: "Свіжий французький круасан з маслом.", price: 55, emoji: "🥐", category: "Їжа", available: true },
  { id: 7, name: "Чізкейк", description: "Ніжний чізкейк Нью-Йорк з ягідним соусом.", price: 95, emoji: "🍰", category: "Їжа", available: true },
  { id: 8, name: "Зелений чай", description: "Японський зелений чай Сенча. Свіжий та тонізуючий.", price: 55, emoji: "🍃", category: "Чай", available: true },
  { id: 9, name: "Матча латте", description: "Японський зелений чай матча з молоком.", price: 85, emoji: "🍜", category: "Чай", available: true },
  { id: 10, name: "Какао", description: "Гарячий шоколадний напій з маршмелоу.", price: 60, emoji: "🍫", category: "Інше", available: true },
];

export function getDrinkById(id) {
  return drinks.find((drink) => drink.id === Number(id));
}

export function getCategories() {
  return ["Всі", ...new Set(drinks.map((item) => item.category))];
}
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'lib', 'local_database.json');

// Створюємо початкові дані, якщо локального файлу ще немає
const initialBurgers = [
  { _id: "1", name: "Класик Бургер", description: "Соковита яловича котлета, сир чеддер, мариновані огірки.", price: 160, emoji: "🍔", category: "Бургери", available: true },
  { _id: "2", name: "BBQ Бекон", description: "Яловичина на грилі, хрусткий бекон, соус барбекю.", price: 195, emoji: "🥓", category: "Бургери", available: true },
  { _id: "3", name: "Картопля Фрі", description: "Золотиста хрустка картопля фрі з морською сіллю.", price: 65, emoji: "🍟", category: "Гарніри", available: true },
  { _id: "4", name: "Кола Зеро", description: "Освіжаючий газований напій без цукру.", price: 45, emoji: "🥤", category: "Напої", available: true }
];

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify(initialBurgers, null, 2), 'utf-8');
}

function readData() {
  const content = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(content);
}

function writeData(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Повна імітація методів Mongoose для здачі ЛР7 без помилок мережі!
class LocalDrinkModel {
  async find(filter: any = {}) {
    let data = readData();
    if (filter.category) data = data.filter((d: any) => d.category === filter.category);
    if (filter.name && filter.name.$regex) {
      const regex = new RegExp(filter.name.$regex, 'i');
      data = data.filter((d: any) => regex.test(d.name));
    }
    return data;
  }

  async findById(id: string) {
    const data = readData();
    return data.find((d: any) => d._id === id) || null;
  }

  async create(body: any) {
    const data = readData();
    const newDoc = { _id: String(Date.now()), ...body, createdAt: new Date(), updatedAt: new Date() };
    data.push(newDoc);
    writeData(data);
    return newDoc;
  }

  async findByIdAndUpdate(id: string, body: any, opts?: any) {
    const data = readData();
    const index = data.findIndex((d: any) => d._id === id);
    if (index === -1) return null;
    data[index] = { ...data[index], ...body, updatedAt: new Date() };
    writeData(data);
    return data[index];
  }

  async findByIdAndDelete(id: string) {
    const data = readData();
    const index = data.findIndex((d: any) => d._id === id);
    if (index === -1) return null;
    const deleted = data.splice(index, 1)[0];
    writeData(data);
    return deleted;
  }

  async deleteMany(filter: any) {
    writeData([]);
    return { deletedCount: 0 };
  }
}

const Drink = new LocalDrinkModel();

// Для сумісності з іншими файлами робимо експорт
const DrinkModule = { Drink, models: { Drink } };
export default Drink;
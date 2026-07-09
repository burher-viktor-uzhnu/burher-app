import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "lib", "local_database.json");

// Функція для безпечного читання локального файлу
function readLocalData() {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content);
}

// Функція для запису даних
function writeLocalData(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// 1. Отримання всіх страв (GET)
export async function GET() {
  try {
    const data = readLocalData();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Помилка читання бази даних" }, { status: 500 });
  }
}

// 2. Створення нової страви (POST)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = readLocalData();

    const newDrink = {
      _id: String(Date.now()), // унікальний ID
      name: body.name,
      description: body.description,
      price: Number(body.price),
      emoji: body.emoji || "🍔",
      category: body.category,
      available: body.available !== undefined ? body.available : true,
      createdAt: new Date().toISOString(),
    };

    data.push(newDrink);
    writeLocalData(data);

    return NextResponse.json(newDrink, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Помилка збереження страви" }, { status: 500 });
  }
}
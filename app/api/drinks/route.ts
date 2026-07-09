import { NextResponse } from "next/server";
import { authorize } from "@/lib/authorize";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "lib", "local_database.json");

function readLocalData() {
  if (!fs.existsSync(filePath)) return { drinks: [], users: [] };
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? { drinks: parsed, users: [] } : parsed;
  } catch {
    return { drinks: [], users: [] };
  }
}

function writeLocalData(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const db = readLocalData();
  return NextResponse.json(db.drinks || []);
}

export async function POST(request: Request) {
  // Перевірка прав: Тільки адмін може створювати нові бургери
  const { error } = await authorize("admin");
  if (error) return error;

  try {
    const body = await request.json();
    const db = readLocalData();

    const newDrink = {
      _id: String(Date.now()),
      name: body.name,
      description: body.description,
      price: Number(body.price),
      emoji: body.emoji || "🍔",
      category: body.category,
      available: true,
      createdAt: new Date().toISOString(),
    };

    db.drinks.push(newDrink);
    writeLocalData(db);

    return NextResponse.json(newDrink, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Помилка збереження" }, { status: 500 });
  }
}
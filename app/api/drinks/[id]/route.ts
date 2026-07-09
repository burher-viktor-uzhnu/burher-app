import { NextResponse } from "next/server";
import { authorize } from "@/lib/authorize";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "lib", "local_database.json");

function readLocalData() {
  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content);
}

function writeLocalData(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

interface RouteParams { params: Promise<{ id: string }> }

export async function GET(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const db = readLocalData();
  const drink = db.drinks.find((d: any) => d._id === id);
  if (!drink) return NextResponse.json({ error: "Позицію не знайдено" }, { status: 404 });
  return NextResponse.json(drink);
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { error } = await authorize("admin");
  if (error) return error;

  const { id } = await params;
  try {
    const body = await request.json();
    const db = readLocalData();
    const index = db.drinks.findIndex((d: any) => d._id === id);

    if (index === -1) return NextResponse.json({ error: "Не знайдено" }, { status: 404 });

    db.drinks[index] = { ...db.drinks[index], ...body, updatedAt: new Date().toISOString() };
    writeLocalData(db);

    return NextResponse.json(db.drinks[index]);
  } catch {
    return NextResponse.json({ error: "Помилка сервера" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  const { error } = await authorize("admin");
  if (error) return error;

  const { id } = await params;
  const db = readLocalData();
  const index = db.drinks.findIndex((d: any) => d._id === id);

  if (index === -1) return NextResponse.json({ error: "Не знайдено" }, { status: 404 });

  const deleted = db.drinks.splice(index, 1)[0];
  writeLocalData(db);

  return NextResponse.json({ message: `"${deleted.name}" видалено` });
}
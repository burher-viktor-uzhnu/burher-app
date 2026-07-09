import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Drink from "@/lib/models/Drink";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  await dbConnect();
  const { id } = await params;
  try {
    const drink = await Drink.findById(id);
    if (!drink) return NextResponse.json({ error: "Позицію не знайдено" }, { status: 404 });
    return NextResponse.json(drink);
  } catch {
    return NextResponse.json({ error: "Невалідний ID" }, { status: 400 });
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  await dbConnect();
  const { id } = await params;
  try {
    const body = await request.json();
    const drink = await Drink.findByIdAndUpdate(id, body, {
      new: true, // Повертає вже оновлений документ
      runValidators: true, // Перевіряє правила валідації схеми
    });
    if (!drink) return NextResponse.json({ error: "Позицію не знайдено" }, { status: 404 });
    return NextResponse.json(drink);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json({ errors: messages }, { status: 400 });
    }
    return NextResponse.json({ error: "Помилка сервера" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  await dbConnect();
  const { id } = await params;
  try {
    const drink = await Drink.findByIdAndDelete(id);
    if (!drink) return NextResponse.json({ error: "Позицію не знайдено" }, { status: 404 });
    return NextResponse.json({ message: `"${drink.name}" видалено` });
  } catch {
    return NextResponse.json({ error: "Невалідний ID" }, { status: 400 });
  }
}
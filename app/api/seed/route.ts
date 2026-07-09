import { NextResponse } from 'next/server';
import bcrypt from "bcryptjs";
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'lib', 'local_database.json');

export async function GET() {
  try {
    const hashedPassword = await bcrypt.hash("password123", 12);

    const newDatabaseState = {
      drinks: [
        { _id: "1", name: "Класик Бургер", description: "Соковита яловича котлета, сир чеддер, мариновані огірки.", price: 160, emoji: "🍔", category: "Бургери", available: true },
        { _id: "2", name: "BBQ Бекон", description: "Яловичина на грилі, хрусткий бекон, соус барбекю.", price: 195, emoji: "🥓", category: "Бургери", available: true },
        { _id: "3", name: "Картопля Фрі", description: "Золотиста хрустка картопля фрі з морською сіллю.", price: 65, emoji: "🍟", category: "Гарніри", available: true },
        { _id: "4", name: "Кола Зеро", description: "Освіжаючий газований напій без цукру.", price: 45, emoji: "🥤", category: "Напої", available: true }
      ],
      users: [
        { id: "admin-id", name: "Головний Шеф (Адмін)", email: "admin@test.com", password: hashedPassword, role: "admin", createdAt: new Date().toISOString() },
        { id: "user-id", name: "Помічник Кухаря (Юзер)", email: "user@test.com", password: hashedPassword, role: "user", createdAt: new Date().toISOString() }
      ]
    };

    fs.writeFileSync(filePath, JSON.stringify(newDatabaseState, null, 2), 'utf-8');

    return NextResponse.json({
      message: "Локальний Seed виконано успішно!",
      testAccounts: [
        { email: "admin@test.com", password: "password123", role: "admin" },
        { email: "user@test.com", password: "password123", role: "user" }
      ]
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
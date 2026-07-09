import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "lib", "local_database.json");

// Допоміжна функція для читання всього файлу
function getFullData() {
  if (!fs.existsSync(filePath)) return { drinks: [], users: [] };
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    // Якщо файл старого формату (просто масив), перетворюємо на об'єктну структуру
    if (Array.isArray(parsed)) {
      return { drinks: parsed, users: [] };
    }
    return { drinks: parsed.drinks || [], users: parsed.users || [] };
  } catch {
    return { drinks: [], users: [] };
  }
}

function saveFullData(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Всі поля обов'язкові" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Пароль має містити щонайменше 6 символів" }, { status: 400 });
    }

    const db = getFullData();
    const cleanEmail = email.toLowerCase().trim();

    // Перевірка на дублікат email
    const existingUser = db.users.find((u: any) => u.email === cleanEmail);
    if (existingUser) {
      return NextResponse.json({ error: "Користувач з таким email вже існує" }, { status: 409 });
    }

    // Хешуємо пароль
    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = {
      id: String(Date.now()),
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
      role: db.users.length === 0 ? "admin" : "user", // Перший користувач автоматично адмін
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    saveFullData(db);

    return NextResponse.json({
      message: "Реєстрація успішна",
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: "Помилка сервера при реєстрації" }, { status: 500 });
  }
}
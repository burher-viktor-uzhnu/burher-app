import { NextResponse } from "next/server";
import { authorize } from "@/lib/authorize";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "lib", "local_database.json");

export async function GET() {
  const { error } = await authorize("admin");
  if (error) return error;

  if (!fs.existsSync(filePath)) return NextResponse.json([]);
  const db = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  
  // Повертаємо користувачів без конфіденційних паролів
  const safeUsers = (db.users || []).map(({ password, ...rest }) => rest);
  return NextResponse.json(safeUsers);
}
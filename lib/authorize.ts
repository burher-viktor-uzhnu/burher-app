import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function authorize(requiredRole: "admin" | "user" | null = null) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Необхідно увійти в систему" }, { status: 401 }),
    };
  }

  if (requiredRole && session.user.role !== requiredRole) {
    return {
      session: null,
      error: NextResponse.json({ error: `Доступ заборонено! Потрібна роль: ${requiredRole}` }, { status: 403 }),
    };
  }

  return { session, error: null };
}
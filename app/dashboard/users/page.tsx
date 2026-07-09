import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import fs from "fs";
import path from "path";
import RoleToggle from "@/components/RoleToggle";

export const metadata = { title: "Користувачі | Admin Panel" };

export default async function UsersPage() {
  const session: any = await getServerSession(authOptions);

  if (!session) redirect("/auth/login");
  if (session.user.role !== "admin") redirect("/dashboard");

  const filePath = path.join(process.cwd(), "lib", "local_database.json");
  let users = [];

  if (fs.existsSync(filePath)) {
    const db = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    users = db.users || [];
  }

  return (
    <div className="space-y-6 animate-[fadeIn_0.4s_ease-out]">
      <div className="bg-gray-800/40 p-4 rounded-xl border border-gray-700/40">
        <h1 className="text-2xl font-black text-white">👥 Керування персоналом</h1>
        <p className="text-sm text-gray-400 mt-1">Зміна рівнів доступу та ролей для співробітників закладу</p>
      </div>

      <div className="bg-gray-800/60 rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl backdrop-blur-md">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-700/40 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-700/60">
              <th className="p-4 pl-6">Ім'я кухаря</th>
              <th className="p-4">Email адреса</th>
              <th className="p-4">Поточний статус</th>
              <th className="p-4 pr-6 text-right">Зміна доступу</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/40 text-sm text-gray-200">
            {users.map((user: any) => (
              <tr key={user.id} className="hover:bg-gray-700/20 transition-all">
                <td className="p-4 pl-6 font-bold text-white">{user.name}</td>
                <td className="p-4 text-gray-400">{user.email}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-black border uppercase tracking-wider ${
                    user.role === "admin" 
                      ? "bg-red-500/10 text-red-400 border-red-500/20 shadow-md shadow-red-500/5" 
                      : "bg-green-500/10 text-green-400 border-green-500/20"
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="p-4 pr-6 text-right">
                  <RoleToggle userId={user.id} currentRole={user.role} currentUserId={session.user.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
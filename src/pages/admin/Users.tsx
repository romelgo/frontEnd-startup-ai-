import { useEffect, useState } from "react";
import { listUsers, setUserRole } from "../../lib/firebase";
import Shell from "../../layouts/Shell";

type U = {
  id: string;
  name?: string;
  email?: string;
  role?: "admin" | "cliente";
  plan?: string;
};

export default function AdminUsers() {
  const [users, setUsers] = useState<U[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null); // uid en acción

  async function load() {
    try {
      setLoading(true); setErr(null);
      const data = await listUsers();
      // Orden: admins primero
      const sorted = data.sort((a: any, b: any) => (a.role === "admin" ? -1 : 1));
      setUsers(sorted as U[]);
    } catch (e: any) {
      setErr(e.message ?? "Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function toggleRole(u: U) {
    if (!u.id) return;
    const newRole = u.role === "admin" ? "cliente" : "admin";
    try {
      setBusy(u.id);
      await setUserRole(u.id, newRole);
      await load();
    } catch (e: any) {
      setErr(e.message ?? "No se pudo actualizar el rol");
    } finally {
      setBusy(null);
    }
  }

  return (
    <Shell>
      <h1 className="text-xl font-semibold mb-4">Usuarios</h1>

      {err && <div className="mb-3 text-red-400 text-sm">{err}</div>}
      {loading ? (
        <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">Cargando...</div>
      ) : (
        <div className="rounded-2xl border border-neutral-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-neutral-900/60">
                <tr className="text-left">
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Correo</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3">Rol</th>
                  <th className="px-4 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t border-neutral-800">
                    <td className="px-4 py-3">{u.name || "—"}</td>
                    <td className="px-4 py-3">{u.email || "—"}</td>
                    <td className="px-4 py-3 capitalize">{u.plan || "—"}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs border ${
                        u.role === "admin" ? "border-green-400/30 bg-green-400/10" : "border-neutral-600 bg-neutral-800"
                      }`}>
                        {u.role || "cliente"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => toggleRole(u)}
                        disabled={busy === u.id}
                        className="px-3 py-1 rounded-xl bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50"
                      >
                        {u.role === "admin" ? "Quitar admin" : "Hacer admin"}
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr><td className="px-4 py-6 opacity-70" colSpan={5}>No hay usuarios.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Shell>
  );
}

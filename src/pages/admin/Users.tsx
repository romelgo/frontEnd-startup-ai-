import { useEffect, useState } from "react";
import { Plus, Search, MoreVertical, Edit, Trash2, Key } from "lucide-react";
import { listUsers, setUserRole } from "../../lib/firebase";
import DashboardLayout from "../../layouts/DashboardLayout";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";

interface User {
  id: string;
  name?: string;
  email?: string;
  role?: "admin" | "cliente";
  plan?: string;
  lastLogin?: string;
  status?: "active" | "inactive";
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  async function load() {
    try {
      setLoading(true);
      setErr(null);
      const data = await listUsers();
      // Orden: admins primero
      const sorted = data.sort((a: any, b: any) => {
        if (a.role === "admin" && b.role !== "admin") return -1;
        if (a.role !== "admin" && b.role === "admin") return 1;
        return 0;
      });
      setUsers(sorted as User[]);
    } catch (e: any) {
      setErr(e.message ?? "Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRole(u: User) {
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

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (isoDate?: string) => {
    if (!isoDate) return "—";
    const date = new Date(isoDate);
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-foreground">
              Gestión de Usuarios
            </h1>
            <p className="mt-1 text-muted-foreground">
              {users.length} usuarios registrados
            </p>
          </div>
          <Button className="gap-2 shadow-glow-cyan">
            <Plus className="h-4 w-4" />
            Crear Usuario
          </Button>
        </div>

        {/* Error Message */}
        {err && (
          <div className="rounded-xl bg-destructive/10 border border-destructive/20 p-4 text-destructive text-sm">
            {err}
          </div>
        )}

        {/* Search */}
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por nombre o email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">Cargando usuarios...</p>
          </div>
        ) : (
          /* Users Table */
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted/30">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Nombre
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Rol
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Plan
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Último Acceso
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Estado
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="font-medium text-foreground">
                          {user.name || "—"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-muted-foreground">
                          {user.email || "—"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
                            user.role === "admin"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {user.role || "cliente"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                            user.plan === "ultra"
                              ? "bg-warning/10 text-warning"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {user.plan || "free"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-muted-foreground">
                          {formatDate(user.lastLogin)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                            user.status === "active"
                              ? "bg-success/10 text-success"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              user.status === "active"
                                ? "bg-success"
                                : "bg-muted-foreground"
                            }`}
                          />
                          {user.status === "active" ? "Activo" : "Inactivo"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              disabled={busy === user.id}
                            >
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem className="gap-2">
                              <Edit className="h-4 w-4" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => toggleRole(user)}
                            >
                              <Key className="h-4 w-4" />
                              {user.role === "admin"
                                ? "Quitar Admin"
                                : "Hacer Admin"}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                              <Trash2 className="h-4 w-4" />
                              Desactivar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <div className="flex h-64 items-center justify-center">
                <div className="text-center">
                  <p className="text-lg font-medium text-foreground">
                    No se encontraron usuarios
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {searchQuery
                      ? "Intenta ajustar tu búsqueda"
                      : "No hay usuarios registrados"}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

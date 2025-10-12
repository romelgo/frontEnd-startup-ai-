import { Link } from "react-router-dom";
import Shell from "../../layouts/Shell";

export default function AdminDashboard() {
  return (
    <Shell>
      <h1 className="text-xl font-semibold mb-4">Panel Admin</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
          <h2 className="mb-2 font-medium">Gestión</h2>
          <ul className="text-sm space-y-2">
            <li><Link className="underline" to="/admin/usuarios">Usuarios</Link></li>
            {/* luego: /admin/planes, /admin/cámaras, etc. */}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

import Shell from "../../layouts/Shell";

export default function AdminDashboard() {
  return (
    <Shell>
      <h1 className="text-xl font-semibold mb-4">Panel Admin</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
          <h2 className="mb-2 font-medium">Resumen</h2>
          <ul className="text-sm space-y-2">
            <li>Clientes activos: —</li>
            <li>Cámaras conectadas: —</li>
            <li>Eventos hoy: —</li>
          </ul>
        </div>
        <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
          <h2 className="mb-2 font-medium">Notas</h2>
          <p className="text-sm opacity-80">
            Aquí luego pondremos el stream y las detecciones en vivo.
          </p>
        </div>
      </div>
    </Shell>
  );
}

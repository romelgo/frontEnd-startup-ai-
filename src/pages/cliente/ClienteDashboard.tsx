import Shell from "../../layouts/Shell";

export default function ClienteDashboard() {
  return (
    <Shell>
      <h1 className="text-xl font-semibold mb-4">Mi Cámara</h1>
      <div className="grid gap-6">
        <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
          <h2 className="mb-2 font-medium">Vista en vivo</h2>
          <p className="text-sm opacity-80">
            Aquí aparecerá el video y el overlay de detecciones.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
          <h2 className="mb-2 font-medium">Alertas recientes</h2>
          <p className="text-sm opacity-80">Aún no hay alertas.</p>
        </div>
      </div>
    </Shell>
  );
}

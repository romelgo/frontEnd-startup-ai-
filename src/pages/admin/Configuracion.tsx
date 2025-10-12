import DashboardLayout from "../../layouts/DashboardLayout";

export default function AdminConfiguracion() {
  return (
    <DashboardLayout role="admin">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Configuración</h1>
        <p className="text-neutral-400 mb-6">Ajusta las preferencias del sistema</p>
        
        <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6">
          <p className="text-neutral-500">Contenido en desarrollo...</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

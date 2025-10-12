import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";
import ChartCard from "../../components/dashboard/ChartCard";
import LineChart from "../../components/dashboard/LineChart";
import { Camera, Bell, Activity, Video } from "lucide-react";

// Mock data
const fpsData = [
  { time: "00:00", value: 30 },
  { time: "04:00", value: 28 },
  { time: "08:00", value: 45 },
  { time: "12:00", value: 60 },
  { time: "16:00", value: 65 },
  { time: "20:00", value: 35 },
];

const eventsData = [
  { time: "00:00", value: 5 },
  { time: "04:00", value: 2 },
  { time: "08:00", value: 15 },
  { time: "12:00", value: 25 },
  { time: "16:00", value: 18 },
  { time: "20:00", value: 12 },
];

export default function ClienteDashboard() {
  return (
    <DashboardLayout role="cliente">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold mb-2">Dashboard del Sistema</h1>
          <p className="text-neutral-400">Monitoreo en tiempo real de SecureView AI</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Cámaras Activas"
            value="4"
            icon={<Camera size={24} className="text-cyan-400" />}
            iconBg="bg-cyan-500/10"
            trend={{ value: "100%", isPositive: true }}
          />
          <StatCard
            title="Estado"
            value="En línea"
            icon={<Video size={24} className="text-green-400" />}
            iconBg="bg-green-500/10"
          />
          <StatCard
            title="Alertas (24h)"
            value="8"
            icon={<Bell size={24} className="text-red-400" />}
            iconBg="bg-red-500/10"
            trend={{ value: "3 nuevas", isPositive: false }}
          />
          <StatCard
            title="Eventos/min"
            value="42"
            icon={<Activity size={24} className="text-yellow-400" />}
            iconBg="bg-yellow-500/10"
            trend={{ value: "15%", isPositive: true }}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Throughput de Frames"
            subtitle="FPS promedio por hora"
          >
            <LineChart data={fpsData} color="#06b6d4" />
          </ChartCard>

          <ChartCard
            title="Detecciones"
            subtitle="Eventos detectados por hora"
          >
            <LineChart data={eventsData} color="#eab308" />
          </ChartCard>
        </div>

        {/* Recent Alerts */}
        <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Alertas Recientes</h3>
          <div className="space-y-3">
            {[
              { type: "Persona detectada", camera: "Cámara 1 - Entrada", time: "Hace 5 min", severity: "high" },
              { type: "Movimiento detectado", camera: "Cámara 3 - Patio", time: "Hace 15 min", severity: "medium" },
              { type: "Objeto abandonado", camera: "Cámara 2 - Pasillo", time: "Hace 1 hora", severity: "low" },
            ].map((alert, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-neutral-900/50 rounded-lg border border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.severity === "high" ? "bg-red-400" :
                    alert.severity === "medium" ? "bg-yellow-400" : "bg-blue-400"
                  }`}></div>
                  <div>
                    <p className="font-medium text-sm">{alert.type}</p>
                    <p className="text-xs text-neutral-500">{alert.camera}</p>
                  </div>
                </div>
                <span className="text-xs text-neutral-500">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

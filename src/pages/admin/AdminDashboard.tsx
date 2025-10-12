import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";
import ChartCard from "../../components/dashboard/ChartCard";
import AreaChart from "../../components/dashboard/AreaChart";
import LineChart from "../../components/dashboard/LineChart";
import { Users, Camera, Bell, Activity } from "lucide-react";

// Mock data
const resourceData = [
  { time: "00:00", cpu: 45, gpu: 50 },
  { time: "04:00", cpu: 38, gpu: 45 },
  { time: "08:00", cpu: 65, gpu: 75 },
  { time: "12:00", cpu: 72, gpu: 85 },
  { time: "16:00", cpu: 55, gpu: 70 },
  { time: "20:00", cpu: 48, gpu: 60 },
];

const fpsData = [
  { time: "00:00", value: 30 },
  { time: "04:00", value: 28 },
  { time: "08:00", value: 45 },
  { time: "12:00", value: 60 },
  { time: "16:00", value: 65 },
  { time: "20:00", value: 35 },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold mb-2">Dashboard del Sistema</h1>
          <p className="text-neutral-400">Monitoreo en tiempo real de SecureView AI</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Usuarios Activos"
            value="142"
            icon={<Users size={24} className="text-cyan-400" />}
            iconBg="bg-cyan-500/10"
            trend={{ value: "12%", isPositive: true }}
          />
          <StatCard
            title="Cámaras Conectadas"
            value="87/92"
            subtitle="5 offline"
            icon={<Camera size={24} className="text-green-400" />}
            iconBg="bg-green-500/10"
            trend={{ value: "5 offline", isPositive: false }}
          />
          <StatCard
            title="Alertas (24h)"
            value="23"
            icon={<Bell size={24} className="text-red-400" />}
            iconBg="bg-red-500/10"
            trend={{ value: "8%", isPositive: false }}
          />
          <StatCard
            title="Eventos/min"
            value="156"
            icon={<Activity size={24} className="text-yellow-400" />}
            iconBg="bg-yellow-500/10"
            trend={{ value: "23%", isPositive: true }}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Uso de Recursos"
            subtitle="CPU y GPU (YOLOv8)"
            legend={[
              { label: "CPU", color: "bg-cyan-400" },
              { label: "GPU", color: "bg-green-400" },
            ]}
          >
            <AreaChart data={resourceData} />
          </ChartCard>

          <ChartCard
            title="Throughput de Frames"
            subtitle="FPS promedio por hora"
          >
            <LineChart data={fpsData} color="#06b6d4" />
          </ChartCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

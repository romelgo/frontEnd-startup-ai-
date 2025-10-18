import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getAlerts, updateAlertStatus, type Alert, type AlertStatus } from "../../services/alertService";
import { Eye, CheckCircle, Filter } from "lucide-react";

export default function ClienteAlertas() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<AlertStatus | "all">("all");

  useEffect(() => {
    loadAlerts();
  }, [filterStatus]);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      const options = filterStatus !== "all" ? { status: filterStatus } : {};
      const data = await getAlerts(options);
      setAlerts(data);
    } catch (error) {
      console.error("Error loading alerts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (alertId: string) => {
    try {
      await updateAlertStatus(alertId, "resolved", "Current User");
      loadAlerts();
    } catch (error) {
      console.error("Error resolving alert:", error);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500 text-white";
      case "high":
        return "bg-orange-500 text-white";
      case "medium":
        return "bg-yellow-500 text-black";
      case "low":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "in_progress":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "resolved":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "N/A";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return new Intl.DateTimeFormat("es-ES", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <DashboardLayout role="cliente">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Gestión de incidentes</h1>
            <p className="text-neutral-400">Monitor y resuelve incidentes de seguridad</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Crear Incidente
          </button>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <Filter size={16} />
              <span>Filter:</span>
            </div>
            <div className="flex gap-2">
              {["all", "open", "in_progress", "resolved"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status as AlertStatus | "all")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === status
                      ? "bg-blue-600 text-white"
                      : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1).replace("_", " ")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts Table */}
        <div className="bg-[#111111] border border-neutral-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-900/50 border-b border-neutral-800">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Incidente ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Fecha & Hora
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Severidad
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Fuente de la Cámara
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Asignado a
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-neutral-500">
                      Cargando alertas...
                    </td>
                  </tr>
                ) : alerts.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-neutral-500">
                      No se encontraron alertas
                    </td>
                  </tr>
                ) : (
                  alerts.map((alert) => (
                    <tr key={alert.id} className="hover:bg-neutral-900/30 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-white">{alert.incidentId}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-neutral-300">{formatDate(alert.timestamp)}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getSeverityColor(
                            alert.severity
                          )}`}
                        >
                          {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-neutral-300">{alert.cameraName}</div>
                        <div className="text-xs text-neutral-500">{alert.zone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-neutral-300 max-w-xs">
                          {alert.type.replace(/_/g, " ").charAt(0).toUpperCase() +
                            alert.type.replace(/_/g, " ").slice(1)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(
                            alert.status
                          )}`}
                        >
                          {alert.status.charAt(0).toUpperCase() + alert.status.replace("_", " ").slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-neutral-300">{alert.assignedTo || "-"}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye size={16} className="text-neutral-400" />
                          </button>
                          {alert.status !== "resolved" && (
                            <button
                              onClick={() => handleResolve(alert.id!)}
                              className="p-2 hover:bg-green-500/10 rounded-lg transition-colors"
                              title="Resolve"
                            >
                              <CheckCircle size={16} className="text-green-400" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">{alerts.length}</div>
            <div className="text-sm text-neutral-400">Total Incidents</div>
          </div>
          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-red-400">
              {alerts.filter((a) => a.status === "open").length}
            </div>
            <div className="text-sm text-neutral-400">Open</div>
          </div>
          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-blue-400">
              {alerts.filter((a) => a.status === "in_progress").length}
            </div>
            <div className="text-sm text-neutral-400">In Progress</div>
          </div>
          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-green-400">
              {alerts.filter((a) => a.status === "resolved").length}
            </div>
            <div className="text-sm text-neutral-400">Resolved</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

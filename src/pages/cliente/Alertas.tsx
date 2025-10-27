import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { subscribeToAlerts, updateAlertStatus, type Alert, type AlertStatus } from "../../services/alertService";
import { Eye, CheckCircle, Filter, X, AlertCircle } from "lucide-react";
import { seedAlerts } from "../../utils/seedAlerts";
import { testFirebaseConnection } from "../../utils/testFirebase";

export default function ClienteAlertas() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<AlertStatus | "all">("all");
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [showAllAlerts, setShowAllAlerts] = useState(false);
  const [allAlertsStats, setAllAlertsStats] = useState({ total: 0, open: 0, inProgress: 0, resolved: 0, critical: 0, high: 0 });

  useEffect(() => {
    // Subscribe to real-time alerts updates
    console.log("🔄 Configurando suscripción en tiempo real...");
    const options = {
      limitCount: showAllAlerts ? undefined : 6, // Limitar a las últimas 6 alertas o mostrar todas
      ...(filterStatus !== "all" && { status: filterStatus })
    };

    const unsubscribe = subscribeToAlerts(
      (data) => {
        console.log("🔔 Alertas actualizadas en tiempo real:", data.length);
        console.log("📊 Datos:", data);
        
        // Validar y limpiar datos
        const validAlerts = data.filter(alert => {
          if (!alert.id) {
            console.warn("⚠️ Alerta sin ID:", alert);
            return false;
          }
          return true;
        });
        
        console.log("✅ Alertas válidas:", validAlerts.length);
        setAlerts(validAlerts);
        setLoading(false);
        setError(null);
      },
      options
    );

    // Cleanup: unsubscribe when component unmounts or filterStatus changes
    return () => {
      console.log("🔌 Desconectando suscripción...");
      unsubscribe();
    };
  }, [filterStatus, showAllAlerts]);

  // Calculate stats from all alerts
  useEffect(() => {
    const stats = {
      total: alerts.length,
      open: alerts.filter(a => a.status === "open").length,
      inProgress: alerts.filter(a => a.status === "in_progress").length,
      resolved: alerts.filter(a => a.status === "resolved").length,
      critical: alerts.filter(a => a.severity === "critical").length,
      high: alerts.filter(a => a.severity === "high").length,
    };
    setAllAlertsStats(stats);
  }, [alerts]);


  const handleSeedAlerts = async () => {
    try {
      setSeeding(true);
      const success = await seedAlerts();
      if (success) {
        alert("✅ Alertas de prueba creadas exitosamente! Se actualizarán automáticamente.");
      }
    } catch (error) {
      console.error("Error seeding alerts:", error);
      alert("❌ Error al crear alertas de prueba");
    } finally {
      setSeeding(false);
    }
  };

  const handleTestConnection = async () => {
    console.log("🧪 Iniciando prueba de conexión...");
    const result = await testFirebaseConnection();
    if (result.success) {
      alert(`✅ Conexión exitosa! Se encontraron ${result.count} alertas en Firebase.`);
    } else {
      alert(`❌ Error de conexión: ${result.error}`);
    }
  };

  const handleResolve = async (alertId: string) => {
    try {
      await updateAlertStatus(alertId, "resolved", "Current User");
      // No need to reload - real-time subscription will update automatically
      console.log("✅ Alerta marcada como resuelta. Actualizando automáticamente...");
    } catch (error) {
      console.error("Error resolving alert:", error);
      alert("❌ Error al resolver la alerta");
    }
  };

  const handleViewDetails = (alert: Alert) => {
    setSelectedAlert(alert);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAlert(null);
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
            <h1 className="text-3xl font-semibold mb-2 flex items-center gap-3">
              Gestión de incidentes
              <span className="flex items-center gap-2 text-sm font-normal text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Tiempo Real
              </span>
            </h1>
            <p className="text-neutral-400">
              {showAllAlerts ? `Mostrando todas las alertas (${alerts.length})` : `Mostrando las últimas 6 alertas`} • Actualización automática
            </p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleTestConnection}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Probar Conexión
            </button>
            <button 
              onClick={handleSeedAlerts}
              disabled={seeding}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {seeding ? "Creando..." : "Crear Alertas de Prueba"}
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Crear Incidente
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="text-2xl font-bold text-white">{allAlertsStats.total}</div>
            <div className="text-xs text-neutral-400 mt-1">Total Alertas</div>
          </div>
          <div className="bg-[#111111] border border-red-500/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-red-400">{allAlertsStats.open}</div>
            <div className="text-xs text-neutral-400 mt-1">Abiertas</div>
          </div>
          <div className="bg-[#111111] border border-blue-500/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-blue-400">{allAlertsStats.inProgress}</div>
            <div className="text-xs text-neutral-400 mt-1">En Progreso</div>
          </div>
          <div className="bg-[#111111] border border-green-500/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-green-400">{allAlertsStats.resolved}</div>
            <div className="text-xs text-neutral-400 mt-1">Resueltas</div>
          </div>
          <div className="bg-[#111111] border border-red-500/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-red-500">{allAlertsStats.critical}</div>
            <div className="text-xs text-neutral-400 mt-1">Críticas</div>
          </div>
          <div className="bg-[#111111] border border-orange-500/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-orange-400">{allAlertsStats.high}</div>
            <div className="text-xs text-neutral-400 mt-1">Alta Severidad</div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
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
            <button
              onClick={() => setShowAllAlerts(!showAllAlerts)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                showAllAlerts
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-neutral-800 hover:bg-neutral-700 text-neutral-400"
              }`}
            >
              {showAllAlerts ? "Mostrar Últimas 6" : "Ver Todas las Alertas"}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="text-red-400 font-semibold">Error al cargar alertas</h3>
              <p className="text-red-300 text-sm mt-1">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-2 text-sm text-red-400 hover:text-red-300 underline"
              >
                Recargar página
              </button>
            </div>
          </div>
        )}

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
                          {alert.severity ? alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1) : 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-neutral-300">{alert.cameraName}</div>
                        <div className="text-xs text-neutral-500">{alert.zone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-neutral-300 max-w-xs">
                          {alert.type ? (alert.type.replace(/_/g, " ").charAt(0).toUpperCase() +
                            alert.type.replace(/_/g, " ").slice(1)) : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(
                            alert.status
                          )}`}
                        >
                          {alert.status ? (alert.status.charAt(0).toUpperCase() + alert.status.replace("_", " ").slice(1)) : 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-neutral-300">{alert.assignedTo || "-"}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleViewDetails(alert)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-[#1e3a5f] hover:bg-[#2a4a7c] rounded-md transition-colors"
                            title="View Details"
                          >
                            <Eye size={16} className="text-blue-400" />
                            <span className="text-sm font-medium text-blue-400">View</span>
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

        {/* Alert Details Modal */}
        {showModal && selectedAlert && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#111111] border border-neutral-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-neutral-800">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Detalles del Incidente</h2>
                  <p className="text-sm text-neutral-400 mt-1">{selectedAlert.incidentId}</p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X size={20} className="text-neutral-400" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Fecha & Hora</label>
                    <p className="text-white mt-1">{formatDate(selectedAlert.timestamp)}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Estado</label>
                    <div className="mt-1">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(
                          selectedAlert.status
                        )}`}
                      >
                        {selectedAlert.status ? (selectedAlert.status.charAt(0).toUpperCase() + selectedAlert.status.replace("_", " ").slice(1)) : 'N/A'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Severidad</label>
                    <div className="mt-1">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getSeverityColor(
                          selectedAlert.severity
                        )}`}
                      >
                        {selectedAlert.severity ? (selectedAlert.severity.charAt(0).toUpperCase() + selectedAlert.severity.slice(1)) : 'N/A'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Tipo de Incidente</label>
                    <p className="text-white mt-1">
                      {selectedAlert.type ? (selectedAlert.type.replace(/_/g, " ").charAt(0).toUpperCase() +
                        selectedAlert.type.replace(/_/g, " ").slice(1)) : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Camera Information */}
                <div className="bg-neutral-900/50 rounded-xl p-4 space-y-3">
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Información de la Cámara</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-neutral-400">Nombre de la Cámara</label>
                      <p className="text-white mt-1">{selectedAlert.cameraName}</p>
                    </div>
                    <div>
                      <label className="text-xs text-neutral-400">Zona</label>
                      <p className="text-white mt-1">{selectedAlert.zone}</p>
                    </div>
                    <div>
                      <label className="text-xs text-neutral-400">ID de la Cámara</label>
                      <p className="text-neutral-300 mt-1 font-mono text-sm">{selectedAlert.cameraId}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Descripción</label>
                  <p className="text-neutral-300 mt-2 leading-relaxed">{selectedAlert.description}</p>
                </div>

                {/* Detected Objects */}
                {selectedAlert.detectedObjects && selectedAlert.detectedObjects.length > 0 && (
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Objetos Detectados</label>
                    <div className="mt-3 space-y-2">
                      {selectedAlert.detectedObjects.map((obj, index) => (
                        <div key={index} className="bg-neutral-900/50 rounded-lg p-3 flex items-center justify-between">
                          <div>
                            <p className="text-white font-medium">{obj.class}</p>
                            <p className="text-xs text-neutral-400">Track ID: {obj.trackId}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-blue-400">{(obj.confidence * 100).toFixed(1)}%</p>
                            <p className="text-xs text-neutral-400">Confianza</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Assignment */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Asignado a</label>
                    <p className="text-white mt-1">{selectedAlert.assignedTo || "No asignado"}</p>
                  </div>
                  {selectedAlert.resolvedAt && (
                    <div>
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Resuelto en</label>
                      <p className="text-white mt-1">{formatDate(selectedAlert.resolvedAt)}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-neutral-800">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Cerrar
                </button>
                {selectedAlert.status !== "resolved" && (
                  <button
                    onClick={() => {
                      handleResolve(selectedAlert.id!);
                      closeModal();
                    }}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    <CheckCircle size={16} />
                    Marcar como Resuelto
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

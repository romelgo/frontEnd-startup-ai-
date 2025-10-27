import { useState, useEffect } from "react";
import { Video, Download, Filter, Calendar, Camera, AlertTriangle, X, Play } from "lucide-react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { subscribeToClips, type Clip } from "../../services/clipService";

const Clips = () => {
  const [clips, setClips] = useState<Clip[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCamera, setSelectedCamera] = useState<string>("all");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedClip, setSelectedClip] = useState<Clip | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    console.log("🔄 Configurando suscripción de clips en tiempo real...");
    const options: any = {};
    
    if (selectedCamera !== "all") {
      options.camera_id = selectedCamera;
    }
    
    if (selectedSeverity !== "all") {
      options.severity = selectedSeverity;
    }

    const unsubscribe = subscribeToClips(
      (data) => {
        console.log("🔔 Clips actualizados:", data.length);
        setClips(data);
        setLoading(false);
      },
      options
    );

    return () => {
      console.log("🔌 Desconectando suscripción de clips...");
      unsubscribe();
    };
  }, [selectedCamera, selectedSeverity]);


  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      default:
        return "bg-neutral-500/20 text-neutral-400 border-neutral-500/30";
    }
  };

  const getSeverityBadge = (severity: string) => {
    const colors = getSeverityColor(severity);
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${colors} uppercase`}>
        {severity}
      </span>
    );
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatTimestamp = (timestamp: any) => {
    if (!timestamp) return "N/A";
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString("es-ES", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const getCameraName = (cameraId: string) => {
    const cameraMap: { [key: string]: string } = {
      "camera-1": "Camera 1 - Main Entrance",
      "camera-2": "Camera 2 - Parking Lot",
      "camera-3": "Camera 3 - Storage Area",
      "camera-4": "Camera 4 - Back Entrance",
    };
    return cameraMap[cameraId] || cameraId;
  };

  const handlePlayVideo = (clip: Clip) => {
    console.log("🎬 Reproduciendo clip:", clip);
    console.log("📹 URL del video:", clip.download_url);
    setSelectedClip(clip);
    setShowVideoModal(true);
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
    setSelectedClip(null);
  };

  return (
    <DashboardLayout role="cliente"> 
    <div className="space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Grabaciones Archivadas</h1>
            <p className="text-neutral-400">{clips.length} grabaciones disponibles</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 text-sm font-normal text-green-400 bg-green-500/10 px-3 py-1.5 rounded-full border border-green-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Tiempo Real
            </span>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Download size={16} />
              Exportar Todo
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter size={20} className="text-neutral-400" />
            <h2 className="text-lg font-semibold">Filtros</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Camera Filter */}
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-2">
                <Camera size={16} className="inline mr-2" />
                Cámara
              </label>
              <select
                value={selectedCamera}
                onChange={(e) => setSelectedCamera(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todas las cámaras</option>
                <option value="camera-1">Camera 1 - Main Entrance</option>
                <option value="camera-2">Camera 2 - Parking Lot</option>
                <option value="camera-3">Camera 3 - Storage Area</option>
                <option value="camera-4">Camera 4 - Back Entrance</option>
              </select>
            </div>

            {/* Severity Filter */}
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-2">
                <AlertTriangle size={16} className="inline mr-2" />
                Severidad
              </label>
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todas las severidades</option>
                <option value="high">Alta</option>
                <option value="medium">Media</option>
                <option value="low">Baja</option>
              </select>
            </div>

            {/* Date Filter */}
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-2">
                <Calendar size={16} className="inline mr-2" />
                Fecha
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Clips Grid */}
        {loading ? (
          <div className="text-center py-12 text-neutral-500">
            Cargando grabaciones...
          </div>
        ) : clips.length === 0 ? (
          <div className="text-center py-12 text-neutral-500">
            No se encontraron grabaciones
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clips.map((clip) => (
              <div
                key={clip.id}
                className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-all group"
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video bg-neutral-800 flex items-center justify-center">
                  <Video size={48} className="text-neutral-600" />
                  <div className="absolute top-3 right-3">
                    {getSeverityBadge(clip.severity)}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-mono">
                    {formatDuration(clip.duration)}
                  </div>
                </div>

                {/* Clip Info */}
                <div className="p-4 space-y-3">
                  {/* Recording ID */}
                  <div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      Recording ID
                    </div>
                    <div className="text-sm font-mono text-white">
                      REC-{clip.id.slice(0, 6).toUpperCase()}
                    </div>
                  </div>

                  {/* Timestamp */}
                  <div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      Timestamp
                    </div>
                    <div className="text-sm text-white">
                      {formatTimestamp(clip.timestamp)}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      Location
                    </div>
                    <div className="text-sm text-white">
                      {getCameraName(clip.camera_id)}
                    </div>
                  </div>

                  {/* Incident Type */}
                  <div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      Incident Type
                    </div>
                    <div className="text-sm text-white capitalize">
                      {clip.detection_type} Detected (Track #{clip.track_id})
                    </div>
                  </div>

                  {/* Confidence */}
                  <div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      Confidence
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-neutral-800 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-blue-500 h-full transition-all"
                          style={{ width: `${clip.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-white">
                        {(clip.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => handlePlayVideo(clip)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <Play size={16} />
                      Ver
                    </button>
                    <a
                      href={clip.download_url}
                      download
                      className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                      title="Descargar video"
                    >
                      <Download size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Player Modal */}
        {showVideoModal && selectedClip && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#111111] border border-neutral-800 rounded-2xl max-w-5xl w-full overflow-hidden">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-neutral-800">
                <div>
                  <h2 className="text-xl font-semibold text-white">Reproducción de Video</h2>
                  <p className="text-sm text-neutral-400 mt-1">
                    REC-{selectedClip.id.slice(0, 6).toUpperCase()} • {getCameraName(selectedClip.camera_id)}
                  </p>
                </div>
                <button
                  onClick={closeVideoModal}
                  className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X size={20} className="text-neutral-400" />
                </button>
              </div>

              {/* Video Player */}
              <div className="bg-black relative min-h-[400px] flex items-center justify-center">
                {selectedClip.download_url ? (
                  <>
                    <video
                      key={selectedClip.id}
                      controls
                      autoPlay
                      className="w-full max-h-[70vh]"
                      src={selectedClip.download_url}
                      onError={(e) => {
                        console.error("❌ Error al cargar el video:", e);
                        console.error("📹 URL del video:", selectedClip.download_url);
                        console.error("🔍 Tipo de error:", e.currentTarget.error);
                        const errorDiv = document.getElementById('video-error-message');
                        if (errorDiv) {
                          errorDiv.classList.remove('hidden');
                          errorDiv.classList.add('flex');
                        }
                      }}
                      onLoadStart={() => {
                        console.log("⏳ Cargando video...");
                        console.log("📹 URL:", selectedClip.download_url);
                      }}
                      onLoadedData={() => console.log("✅ Video cargado correctamente")}
                    >
                      Tu navegador no soporta la reproducción de videos.
                    </video>
                    <div id="video-error-message" className="absolute inset-0 items-center justify-center bg-black/80 hidden">
                      <div className="text-center text-neutral-300 p-8">
                        <AlertTriangle size={48} className="mx-auto mb-4 text-yellow-500" />
                        <h3 className="text-xl font-semibold mb-2">Error al cargar el video</h3>
                        <p className="text-sm mb-4">El archivo de video no está disponible en Firebase Storage</p>
                        <div className="bg-neutral-900 rounded-lg p-4 text-left text-xs font-mono break-all max-w-2xl">
                          <p className="text-neutral-500 mb-1">URL:</p>
                          <p className="text-blue-400">{selectedClip.download_url}</p>
                        </div>
                        <p className="text-xs text-neutral-500 mt-4">
                          Posibles causas:<br/>
                          • El backend no está corriendo<br/>
                          • El video no se subió correctamente a Firebase Storage<br/>
                          • Las reglas de Storage no permiten acceso público
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-96 text-neutral-400">
                    <div className="text-center">
                      <Video size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No hay URL de video disponible</p>
                      <p className="text-sm mt-2">El video no se ha registrado en la base de datos</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Info */}
              <div className="p-4 bg-neutral-900/50 border-t border-neutral-800">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="text-neutral-500 text-xs mb-1">Timestamp</div>
                    <div className="text-white">{formatTimestamp(selectedClip.timestamp)}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-xs mb-1">Duración</div>
                    <div className="text-white">{formatDuration(selectedClip.duration)}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-xs mb-1">Tipo</div>
                    <div className="text-white capitalize">{selectedClip.detection_type}</div>
                  </div>
                  <div>
                    <div className="text-neutral-500 text-xs mb-1">Confianza</div>
                    <div className="text-white">{(selectedClip.confidence * 100).toFixed(0)}%</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <a
                    href={selectedClip.download_url}
                    download
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Download size={16} />
                    Descargar Video
                  </a>
                  <button
                    onClick={closeVideoModal}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </DashboardLayout>
  );
};

export default Clips;

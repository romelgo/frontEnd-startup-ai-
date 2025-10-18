import { useEffect, useRef, useState } from "react";
import type { Camera } from "../../types/camera";
import { createAlert, type AlertSeverity, type AlertType } from "../../services/alertService";

// Backend API detection (replaces COCO-SSD)
interface Detection {
  track_id: number;
  class_name: string;
  confidence: number;
  bbox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

interface CameraFeedProps {
  camera: Camera;
  enableDetection?: boolean;
  onDetection?: (detections: Detection[]) => void;
}

export default function CameraFeed({ camera, enableDetection = true, onDetection }: CameraFeedProps) {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const [fps, setFps] = useState(0);
  const lastAlertTimeRef = useRef<Map<string, number>>(new Map());
  const ALERT_COOLDOWN = 10000; // 10 seconds between alerts of same type

  useEffect(() => {
    if (!enableDetection) return;

    // Connect to backend WebSocket
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';
    const wsUrl = BACKEND_URL.replace('http', 'ws') + `/ws/camera/${camera.id}`;
    
    let ws: WebSocket | null = null;
    let reconnectTimeout: ReturnType<typeof setTimeout>;

    const connect = () => {
      try {
        ws = new WebSocket(wsUrl);
        
        ws.onopen = () => {
          console.log(`WebSocket connected to ${camera.id}`);
          setIsDetecting(true);
        };
        
        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            if (data.detections) {
              const typedDetections: Detection[] = data.detections;
              setDetections(typedDetections);
              setFps(data.fps || 0);
              
              if (onDetection) {
                onDetection(data.detections);
              }
              
              // Check for alert conditions
              checkAlertConditions(data.detections);
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };
        
        ws.onerror = (error) => {
          console.error(`WebSocket error for ${camera.id}:`, error);
        };
        
        ws.onclose = () => {
          console.log(`WebSocket disconnected from ${camera.id}`);
          setIsDetecting(false);
          
          // Attempt to reconnect after 5 seconds
          reconnectTimeout = setTimeout(() => {
            console.log(`Reconnecting to ${camera.id}...`);
            connect();
          }, 5000);
        };
      } catch (error) {
        console.error('Error connecting to WebSocket:', error);
      }
    };

    connect();

    return () => {
      if (ws) {
        ws.close();
      }
      if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
      }
    };
  }, [camera.id, enableDetection]);

  // Detections are now rendered by the backend
  // The iframe shows the video stream with bounding boxes already drawn

  const checkAlertConditions = async (detections: Detection[]) => {
    const now = Date.now();

    for (const detection of detections) {
      let alertType: AlertType | null = null;
      let severity: AlertSeverity = "medium";
      let description = "";

      // Define alert rules
      if (detection.class_name === "person") {
        alertType = "persona_sospechosa";
        severity = "high";
        description = `Persona detectada en ${camera.zone} (Track ID: ${detection.track_id})`;
      } else if (["car", "truck", "bus", "motorcycle"].includes(detection.class_name)) {
        alertType = "vehiculo_no_autorizado";
        severity = "medium";
        description = `Vehículo ${detection.class_name} detectado en ${camera.zone} (Track ID: ${detection.track_id})`;
      } else if (["dog", "cat"].includes(detection.class_name)) {
        alertType = "animal_detectado";
        severity = "low";
        description = `Animal (${detection.class_name}) detectado en ${camera.zone} (Track ID: ${detection.track_id})`;
      }

      // Create alert if conditions are met and cooldown has passed
      if (alertType && detection.track_id) {
        const alertKey = `${camera.id}-${alertType}-${detection.track_id}`;
        const lastAlertTime = lastAlertTimeRef.current.get(alertKey) || 0;

        if (now - lastAlertTime > ALERT_COOLDOWN) {
          try {
            await createAlert({
              type: alertType,
              severity,
              status: "open",
              cameraId: camera.id,
              cameraName: camera.name,
              zone: camera.zone,
              description,
              detectedObjects: [{
                class: detection.class_name,
                trackId: detection.track_id,
                confidence: detection.confidence,
              }],
              timestamp: null as any, // Will be set by serverTimestamp
            });

            lastAlertTimeRef.current.set(alertKey, now);
            console.log(`Alert created: ${alertType} in ${camera.zone}`);
          } catch (error) {
            console.error("Failed to create alert:", error);
          }
        }
      }
    }
  };

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
      {/* Fallback: YouTube Iframe (lowest layer) */}
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${extractVideoId(camera.youtubeUrl)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${extractVideoId(camera.youtubeUrl)}`}
        allow="autoplay; encrypted-media"
        allowFullScreen
        style={{ border: "none", zIndex: 1 }}
      />

      {/* Backend MJPEG Stream with Detections (top layer) */}
      <img
        src={`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'}/api/cameras/${camera.id}/stream`}
        alt={camera.name}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 10 }}
        onError={(e) => {
          // Fallback to YouTube iframe if backend stream fails
          console.error(`Failed to load stream for ${camera.id}`);
          e.currentTarget.style.display = 'none';
        }}
        onLoad={() => {
          console.log(`Backend stream loaded for ${camera.id}`);
        }}
      />

      {/* Camera Info Overlay */}
      <div className="absolute top-3 left-3 z-20">
        <div className="bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg border border-neutral-700">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${camera.isLive ? "bg-red-500 animate-pulse" : "bg-gray-500"}`} />
            <span className="text-white text-sm font-medium">{camera.name}</span>
          </div>
          <div className="text-xs text-neutral-400 mt-1">{camera.zone}</div>
        </div>
      </div>

      {/* Detection Stats */}
      {enableDetection && isDetecting && (
        <div className="absolute top-3 right-3 z-20">
          <div className="bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg border border-neutral-700">
            <div className="text-xs text-neutral-400">FPS: {fps}</div>
            <div className="text-xs text-neutral-400">Detections: {detections.length}</div>
          </div>
        </div>
      )}

      {/* Active Detections List */}
      {enableDetection && detections.length > 0 && (
        <div className="absolute bottom-3 left-3 right-3 z-20">
          <div className="bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg border border-neutral-700 max-h-32 overflow-y-auto">
            <div className="text-xs font-semibold text-white mb-2">Detecciones Activas:</div>
            <div className="space-y-1">
              {detections.slice(0, 5).map((det, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <span className="text-neutral-300">
                    {det.class_name} #{det.track_id}
                  </span>
                  <span className="text-neutral-500">
                    {Math.round(det.confidence * 100)}%
                  </span>
                </div>
              ))}
              {detections.length > 5 && (
                <div className="text-xs text-neutral-500 text-center">
                  +{detections.length - 5} más...
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function extractVideoId(url: string): string {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return "";
}

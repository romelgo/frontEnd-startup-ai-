import { useEffect, useRef, useState } from "react";
import type { Camera } from "../../types/camera";
import { detectionService, type Detection } from "../../services/detectionService";
import { createAlert, type AlertSeverity, type AlertType } from "../../services/alertService";

interface CameraFeedProps {
  camera: Camera;
  enableDetection?: boolean;
  onDetection?: (detections: Detection[]) => void;
}

export default function CameraFeed({ camera, enableDetection = true, onDetection }: CameraFeedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const [fps, setFps] = useState(0);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastAlertTimeRef = useRef<Map<string, number>>(new Map());
  const ALERT_COOLDOWN = 10000; // 10 seconds between alerts of same type

  useEffect(() => {
    if (!enableDetection) return;

    let isActive = true;
    let frameCount = 0;
    let lastTime = performance.now();

    const initDetection = async () => {
      try {
        await detectionService.initialize();
        setIsDetecting(true);
        detectFrame();
      } catch (error) {
        console.error("Failed to initialize detection:", error);
      }
    };

    const detectFrame = async () => {
      if (!isActive || !videoRef.current || !canvasRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;

      // Wait for video to be ready
      if (video.readyState < 2) {
        animationFrameRef.current = requestAnimationFrame(detectFrame);
        return;
      }

      try {
        // Run detection
        const newDetections = await detectionService.detect(video);
        setDetections(newDetections);
        
        if (onDetection) {
          onDetection(newDetections);
        }

        // Check for alert conditions
        checkAlertConditions(newDetections);

        // Draw detections
        drawDetections(canvas, video, newDetections);

        // Calculate FPS
        frameCount++;
        const currentTime = performance.now();
        if (currentTime - lastTime >= 1000) {
          setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
          frameCount = 0;
          lastTime = currentTime;
        }
      } catch (error) {
        console.error("Detection error:", error);
      }

      // Continue detection loop
      animationFrameRef.current = requestAnimationFrame(detectFrame);
    };

    initDetection();

    return () => {
      isActive = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [camera.id, enableDetection]);

  const drawDetections = (
    canvas: HTMLCanvasElement,
    video: HTMLVideoElement,
    detections: Detection[]
  ) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size to match video
    canvas.width = video.videoWidth || video.clientWidth;
    canvas.height = video.videoHeight || video.clientHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw each detection
    detections.forEach((detection) => {
      const [x, y, width, height] = detection.bbox;

      // Determine color based on class
      let color = "#06b6d4"; // cyan for default
      if (detection.class === "person") color = "#f59e0b"; // amber
      else if (["car", "truck", "bus", "motorcycle"].includes(detection.class)) color = "#3b82f6"; // blue
      else if (["dog", "cat", "bird"].includes(detection.class)) color = "#10b981"; // green

      // Draw bounding box
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, width, height);

      // Draw label background
      const label = `${detection.class} #${detection.trackId || "?"} (${Math.round(detection.score * 100)}%)`;
      ctx.font = "16px Arial";
      const textWidth = ctx.measureText(label).width;
      
      ctx.fillStyle = color;
      ctx.fillRect(x, y - 25, textWidth + 10, 25);

      // Draw label text
      ctx.fillStyle = "#000000";
      ctx.fillText(label, x + 5, y - 7);
    });
  };

  const checkAlertConditions = async (detections: Detection[]) => {
    const now = Date.now();

    for (const detection of detections) {
      let alertType: AlertType | null = null;
      let severity: AlertSeverity = "medium";
      let description = "";

      // Define alert rules
      if (detection.class === "person") {
        alertType = "persona_sospechosa";
        severity = "high";
        description = `Persona detectada en ${camera.zone} (Track ID: ${detection.trackId})`;
      } else if (["car", "truck", "bus", "motorcycle"].includes(detection.class)) {
        alertType = "vehiculo_no_autorizado";
        severity = "medium";
        description = `Vehículo ${detection.class} detectado en ${camera.zone} (Track ID: ${detection.trackId})`;
      } else if (["dog", "cat"].includes(detection.class)) {
        alertType = "animal_detectado";
        severity = "low";
        description = `Animal (${detection.class}) detectado en ${camera.zone} (Track ID: ${detection.trackId})`;
      }

      // Create alert if conditions are met and cooldown has passed
      if (alertType && detection.trackId) {
        const alertKey = `${camera.id}-${alertType}-${detection.trackId}`;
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
                class: detection.class,
                trackId: detection.trackId,
                confidence: detection.score,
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
      {/* Video Element (hidden, used for detection) */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        crossOrigin="anonymous"
        onLoadedData={() => console.log(`Video loaded for ${camera.name}`)}
      >
        {/* For MVP: Using YouTube iframe instead of direct video */}
        {/* For production with real cameras, use: */}
        {/* <source src={camera.rtspUrl} type="application/x-rtsp" /> */}
      </video>

      {/* YouTube Iframe (visible) */}
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${extractVideoId(camera.youtubeUrl)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${extractVideoId(camera.youtubeUrl)}`}
        allow="autoplay; encrypted-media"
        allowFullScreen
        style={{ border: "none" }}
      />

      {/* Detection Canvas Overlay */}
      {enableDetection && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 10 }}
        />
      )}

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
                    {det.class} #{det.trackId}
                  </span>
                  <span className="text-neutral-500">
                    {Math.round(det.score * 100)}%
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

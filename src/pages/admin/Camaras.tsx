import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import CameraFeed from "../../components/camera/CameraFeed";
import { CAMERAS } from "../../types/camera";
import { Camera as CameraIcon } from "lucide-react";

export default function AdminCamaras() {
  const [activeCameras] = useState(CAMERAS);

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold mb-2">Live Camera Feeds</h1>
          <p className="text-neutral-400">Monitoreo en tiempo real con detección de objetos</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                <CameraIcon size={20} className="text-cyan-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">{activeCameras.length}</div>
                <div className="text-xs text-neutral-400">Total Cameras</div>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {activeCameras.filter(c => c.status === "active").length}
                </div>
                <div className="text-xs text-neutral-400">Active</div>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <span className="text-blue-400 font-bold text-sm">AI</span>
              </div>
              <div>
                <div className="text-2xl font-bold">COCO-SSD</div>
                <div className="text-xs text-neutral-400">Detection Model</div>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <span className="text-amber-400 font-bold text-sm">YT</span>
              </div>
              <div>
                <div className="text-2xl font-bold">Live</div>
                <div className="text-xs text-neutral-400">YouTube Streams</div>
              </div>
            </div>
          </div>
        </div>

        {/* Camera Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeCameras.map((camera) => (
            <div
              key={camera.id}
              className="bg-[#111111] border border-neutral-800 rounded-2xl overflow-hidden"
            >
              <div className="aspect-video">
                <CameraFeed camera={camera} enableDetection={true} />
              </div>
            </div>
          ))}
        </div>

        {/* Note about implementation */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
          <div className="flex gap-3">
            <div className="text-blue-400 text-sm">ℹ️</div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-blue-300 mb-1">
                MVP Implementation Note
              </div>
              <div className="text-xs text-blue-200/70">
                Currently using YouTube streams for demonstration. For production with real cameras,
                uncomment the RTSP implementation in the camera configuration and CameraFeed component.
                YOLO v11 backend integration will be added in the next phase.
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import CameraFeed from "../../components/camera/CameraFeed";
import { CAMERAS } from "../../types/camera";
import { Camera as CameraIcon, Video } from "lucide-react";

export default function ClienteCamaras() {
  const [activeCameras] = useState(CAMERAS);

  return (
    <DashboardLayout role="cliente">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold mb-2">Live Camera Feeds</h1>
          <p className="text-neutral-400">Monitoreo en tiempo real de tus cámaras de seguridad</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <Video size={20} className="text-red-400" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {activeCameras.filter(c => c.isLive).length}
                </div>
                <div className="text-xs text-neutral-400">Live Streaming</div>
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
      </div>
    </DashboardLayout>
  );
}

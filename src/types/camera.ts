export interface Camera {
  id: string;
  name: string;
  zone: string;
  // YouTube stream URL (for MVP)
  youtubeUrl: string;
  // For future implementation with real cameras (commented)
  // rtspUrl?: string;
  // ipAddress?: string;
  // port?: number;
  status: "active" | "inactive" | "error";
  isLive: boolean;
}

export const CAMERAS: Camera[] = [
  {
    id: "camera-1",
    name: "Camera 1",
    zone: "Zone 1",
    youtubeUrl: "https://youtu.be/qHW8srS0ylo",
    // rtspUrl: "rtsp://camera1.local:554/stream",
    status: "active",
    isLive: true,
  },
  {
    id: "camera-2",
    name: "Camera 2",
    zone: "Zone 2",
    youtubeUrl: "https://youtu.be/57w2gYXjRic",
    // rtspUrl: "rtsp://camera2.local:554/stream",
    status: "active",
    isLive: true,
  },
  {
    id: "camera-3",
    name: "Camera 3",
    zone: "Zone 3",
    youtubeUrl: "https://youtu.be/VSiQ7BLkZHw",
    // rtspUrl: "rtsp://camera3.local:554/stream",
    status: "active",
    isLive: true,
  },
  {
    id: "camera-4",
    name: "Camera 4",
    zone: "Zone 4",
    youtubeUrl: "https://youtu.be/qHW8srS0ylo", // Using camera 1 URL as placeholder
    // rtspUrl: "rtsp://camera4.local:554/stream",
    status: "active",
    isLive: true,
  },
];

/**
 * Convert YouTube URL to embed URL
 */
export function getYouTubeEmbedUrl(url: string): string {
  const videoId = extractYouTubeVideoId(url);
  if (!videoId) return "";
  
  // Use nocookie domain for privacy and autoplay
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}`;
}

/**
 * Extract YouTube video ID from various URL formats
 */
function extractYouTubeVideoId(url: string): string | null {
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

  return null;
}

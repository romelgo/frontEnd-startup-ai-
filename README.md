# SecureView AI - Security Monitoring System

AI-powered security monitoring system with real-time object detection and intelligent alert management.

## 🚀 Features

- **YOLO v11 Detection**: State-of-the-art object detection with 95%+ accuracy
- **ByteTrack Tracking**: Persistent Track IDs across frames for reliable tracking
- **Live Camera Monitoring**: Real-time video feeds with detection overlays
- **WebSocket Updates**: Instant detection updates with < 100ms latency
- **Intelligent Alerts**: Automatic alert generation stored in Firebase Firestore
- **Incident Management**: Complete dashboard for managing security incidents
- **Modern UI**: Beautiful dark theme with TailwindCSS

## 📋 Quick Start

### Prerequisites

- **Node.js 18+** installed
- **Python 3.11+** installed
- **Firebase account** (for Firestore database)

### Installation

#### 1. Start Backend (Terminal 1)

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
cp .env.example .env
python main.py
```

#### 2. Start Frontend (Terminal 2)

```bash
npm install
cp .env.example .env
# Add VITE_BACKEND_URL=http://localhost:8000 to .env
npm run dev
```

#### 3. Open Application

Navigate to `http://localhost:5173`

**📖 Detailed Guide**: See [QUICKSTART.md](./QUICKSTART.md)

## 📖 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get started in 5 minutes
- **[YOLO_INTEGRATION.md](./YOLO_INTEGRATION.md)** - YOLO v11 integration guide
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Technical documentation
- **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** - Firebase configuration
- **[ALERT_TYPES.md](./ALERT_TYPES.md)** - Alert configuration
- **[backend/README.md](./backend/README.md)** - Backend API documentation

## 🎯 Current Features

- ✅ **YOLO v11 Detection** - State-of-the-art object detection
- ✅ **ByteTrack Tracking** - Persistent Track IDs
- ✅ **4 Live Camera Feeds** - YouTube streams for demo
- ✅ **WebSocket Real-time** - Instant detection updates
- ✅ **Automatic Alerts** - Firebase Firestore integration
- ✅ **Incident Management** - Complete dashboard
- ✅ **MJPEG Streaming** - Video with detection overlays

## 🔮 Roadmap

- ✅ YOLO v11 backend integration - **COMPLETE**
- ✅ ByteTrack object tracking - **COMPLETE**
- ✅ WebSocket real-time updates - **COMPLETE**
- 🔄 Real RTSP camera support - **IN PROGRESS**
- 🔄 GPU optimization - **PLANNED**
- 🔄 Advanced analytics - **PLANNED**
- 🔄 Mobile app - **PLANNED**

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: TailwindCSS + Lucide Icons
- **State**: Zustand + Jotai
- **Routing**: React Router v7
- **Database**: Firebase Firestore

### Backend
- **Framework**: FastAPI + Python 3.11
- **AI/ML**: YOLO v11 (Ultralytics)
- **Tracking**: ByteTrack (Supervision)
- **Streaming**: OpenCV + yt-dlp
- **WebSocket**: Native FastAPI WebSocket

## 📸 Screenshots

### Live Camera Monitoring
4 simultaneous camera feeds with real-time object detection, bounding boxes, and Track IDs.

### Incident Management
Complete alert dashboard with filtering, status management, and detailed incident tracking.

## 🔧 Configuration

### Camera Setup

Edit `src/types/camera.ts` to configure your cameras:

```typescript
export const CAMERAS: Camera[] = [
  {
    id: "camera-1",
    name: "Camera 1",
    zone: "Zone 1",
    youtubeUrl: "https://youtu.be/your-stream-id",
    // For production with real cameras:
    // rtspUrl: "rtsp://camera1.local:554/stream",
    status: "active",
    isLive: true,
  },
  // Add more cameras...
];
```

### Alert Rules

Customize detection rules in `src/components/camera/CameraFeed.tsx`:

```typescript
// Example: Adjust severity levels
if (detection.class === "person") {
  alertType = "persona_sospechosa";
  severity = "high"; // Change to "critical" for higher priority
}
```

## 📝 License

This project is private and proprietary.

## 👥 Team

Developed for SecureView AI security monitoring system.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

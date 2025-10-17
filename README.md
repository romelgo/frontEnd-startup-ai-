# SecureView AI - Security Monitoring System

AI-powered security monitoring system with real-time object detection and intelligent alert management.

## 🚀 Features

- **Live Camera Monitoring**: Real-time video feeds with AI object detection
- **Object Detection & Tracking**: Detects persons, vehicles, and animals with unique Track IDs
- **Intelligent Alerts**: Automatic alert generation stored in Firebase Firestore
- **Incident Management**: Complete dashboard for managing security incidents
- **Modern UI**: Beautiful dark theme with TailwindCSS

## 📋 Quick Start

### Prerequisites

- Node.js 18+ installed
- Firebase account (for Firestore database)

### Installation

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Firebase**:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Firestore Database
   - Copy `.env.example` to `.env` and add your Firebase credentials

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**: Navigate to `http://localhost:5173`

## 📖 Documentation

See [IMPLEMENTATION.md](./IMPLEMENTATION.md) for detailed technical documentation.

## 🎯 MVP Features

- ✅ 4 live camera feeds (YouTube streams for demo)
- ✅ Real-time object detection using COCO-SSD
- ✅ Object tracking with unique IDs
- ✅ Automatic alert generation
- ✅ Firebase Firestore integration
- ✅ Incident management interface

## 🔮 Roadmap

- 🔄 YOLO v11 backend integration
- 🔄 Real RTSP camera support
- 🔄 WebSocket real-time updates
- 🔄 Advanced analytics
- 🔄 Mobile app

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: TailwindCSS + Lucide Icons
- **AI/ML**: TensorFlow.js + COCO-SSD
- **Backend**: Firebase (Firestore)
- **State Management**: Zustand + Jotai
- **Routing**: React Router v7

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

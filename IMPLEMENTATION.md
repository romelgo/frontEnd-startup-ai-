# Security AI - MVP Implementation

## Overview

This is a frontend MVP for a security monitoring system with AI-powered object detection. The system uses COCO-SSD (TensorFlow.js) for real-time object detection on video streams and Firebase Firestore for alert management.

## Features Implemented

### 1. Live Camera Monitoring
- **4 Camera Feeds**: Real-time monitoring with YouTube streams (for MVP)
- **Object Detection**: Detects persons, vehicles, and animals
- **Object Tracking**: Assigns unique Track IDs to detected objects
- **Visual Overlay**: Bounding boxes and labels on detected objects
- **Performance Metrics**: FPS counter and detection count

### 2. Intelligent Alert System
- **Automatic Alert Generation**: Creates alerts based on detection rules
  - `persona_sospechosa`: When a person is detected (High severity)
  - `vehiculo_no_autorizado`: When vehicles are detected (Medium severity)
  - `animal_detectado`: When animals are detected (Low severity)
- **Alert Cooldown**: 10-second cooldown to prevent duplicate alerts
- **Firebase Integration**: All alerts stored in Cloud Firestore

### 3. Incident Management Interface
- **Complete Alert Table**: Shows all incidents with filtering
- **Status Management**: Open, In Progress, Resolved
- **Severity Levels**: Critical, High, Medium, Low
- **Quick Actions**: View details and resolve incidents
- **Real-time Stats**: Dashboard with alert statistics

## Technology Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Framework**: TailwindCSS + Lucide Icons
- **AI/ML**: TensorFlow.js + COCO-SSD model
- **Backend**: Firebase (Firestore for data storage)
- **Video Streaming**: YouTube embeds (MVP), RTSP ready for production

## Project Structure

```
src/
├── components/
│   └── camera/
│       └── CameraFeed.tsx          # Camera feed with detection overlay
├── services/
│   ├── alertService.ts             # Firestore alert management
│   └── detectionService.ts         # Object detection with tracking
├── types/
│   └── camera.ts                   # Camera configuration and types
├── pages/
│   ├── admin/
│   │   └── Camaras.tsx            # Admin camera monitoring view
│   └── cliente/
│       ├── Camaras.tsx            # Client camera monitoring view
│       └── Alertas.tsx            # Incident management interface
└── lib/
    └── firebase.ts                 # Firebase configuration
```

## Camera Configuration

Currently using YouTube live streams for demonstration:

```typescript
// src/types/camera.ts
export const CAMERAS = [
  {
    id: "camera-1",
    name: "Camera 1",
    zone: "Zone 1",
    youtubeUrl: "https://youtu.be/qHW8srS0ylo",
    // rtspUrl: "rtsp://camera1.local:554/stream", // For production
  },
  // ... more cameras
];
```

## Detection System

### Supported Object Classes
- **Persons**: person
- **Vehicles**: car, truck, bus, motorcycle
- **Animals**: dog, cat, bird, horse, sheep, cow, elephant, bear, zebra, giraffe

### Tracking Algorithm
- Uses IOU (Intersection over Union) based tracking
- Assigns unique Track IDs to maintain object identity across frames
- Automatically removes stale tracks after 30 frames (~1 second)

### Alert Rules

```typescript
// Automatic alert generation based on detections
if (detection.class === "person") {
  alertType = "persona_sospechosa";
  severity = "high";
} else if (["car", "truck", "bus", "motorcycle"].includes(detection.class)) {
  alertType = "vehiculo_no_autorizado";
  severity = "medium";
} else if (["dog", "cat"].includes(detection.class)) {
  alertType = "animal_detectado";
  severity = "low";
}
```

## Firebase Setup

### Required Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
```

### Firestore Collections

**alerts** collection structure:
```typescript
{
  incidentId: string;           // e.g., "INC-2025-001"
  type: AlertType;              // Alert type
  severity: AlertSeverity;      // critical | high | medium | low
  status: AlertStatus;          // open | in_progress | resolved
  cameraId: string;             // Camera identifier
  cameraName: string;           // Camera display name
  zone: string;                 // Zone name
  description: string;          // Alert description
  detectedObjects: Array<{      // Detected objects info
    class: string;
    trackId: number;
    confidence: number;
  }>;
  timestamp: Timestamp;         // Detection time
  assignedTo?: string;          // Assigned user
  resolvedAt?: Timestamp;       // Resolution time
  createdAt: Timestamp;         // Creation time
}
```

## Running the Application

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Firebase**:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Firestore Database
   - Copy your config to `.env` file

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Navigate to `http://localhost:5173`
   - Login with your credentials
   - Go to "Cámaras" to view live feeds
   - Go to "Alertas" to manage incidents

## Future Enhancements (Backend Integration)

### YOLO v11 Integration

For production deployment with YOLO v11:

1. **Backend Service** (Python/FastAPI):
   ```python
   # Example backend structure
   from ultralytics import YOLO
   
   model = YOLO('yolov11n.pt')
   
   @app.post("/detect")
   async def detect_objects(frame: bytes):
       results = model(frame)
       return results.json()
   ```

2. **Real Camera Integration**:
   ```typescript
   // Uncomment in CameraFeed.tsx
   <video>
     <source src={camera.rtspUrl} type="application/x-rtsp" />
   </video>
   ```

3. **WebSocket for Real-time Updates**:
   ```typescript
   // Already included socket.io-client
   import io from 'socket.io-client';
   
   const socket = io('http://backend-url');
   socket.on('detection', (data) => {
     // Handle real-time detections
   });
   ```

## Performance Considerations

- **Model Loading**: COCO-SSD loads once on first detection
- **Frame Rate**: Processes at ~15-30 FPS depending on hardware
- **Alert Cooldown**: 10 seconds between similar alerts
- **Firestore Writes**: Optimized with cooldown to reduce costs

## Known Limitations (MVP)

1. **YouTube Streams**: Using YouTube embeds instead of direct video access
   - Detection overlay may not align perfectly with iframe
   - For demo purposes only

2. **COCO-SSD vs YOLO v11**: 
   - COCO-SSD is lighter but less accurate than YOLO v11
   - Backend integration needed for YOLO v11

3. **Browser Performance**:
   - Running 4 simultaneous detections can be CPU-intensive
   - Consider limiting active detections or using Web Workers

## Troubleshooting

### Detection Not Working
- Ensure TensorFlow.js is loaded correctly
- Check browser console for errors
- Verify video element is playing

### Alerts Not Saving
- Check Firebase configuration in `.env`
- Verify Firestore security rules allow writes
- Check browser console for Firebase errors

### Poor Performance
- Reduce number of active camera feeds
- Lower detection frame rate
- Use a more powerful device

## Next Steps

1. ✅ Frontend MVP with detection
2. ✅ Firebase Firestore integration
3. ✅ Alert management system
4. 🔄 Backend service with YOLO v11
5. 🔄 Real RTSP camera integration
6. 🔄 WebSocket real-time updates
7. 🔄 Advanced analytics and reporting
8. 🔄 Mobile app integration

## Support

For issues or questions, please refer to the project documentation or contact the development team.

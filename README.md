# SecureView AI - Sistema de Monitoreo de Seguridad

Sistema de monitoreo de seguridad impulsado por IA con detección de objetos en tiempo real y gestión inteligente de alertas.

## 🚀 Características

- **Detección YOLO v11**: Detección de objetos de última generación con más del 95% de precisión
- **Seguimiento ByteTrack**: IDs de seguimiento persistentes entre fotogramas para un rastreo confiable
- **Monitoreo de Cámaras en Vivo**: Transmisiones de video en tiempo real con superposiciones de detección
- **Actualizaciones WebSocket**: Actualizaciones de detección instantáneas con menos de 100ms de latencia
- **Alertas Inteligentes**: Generación automática de alertas almacenadas en Firebase Firestore
- **Gestión de Incidentes**: Panel completo para gestionar incidentes de seguridad
- **UI Moderna**: Hermoso tema oscuro con TailwindCSS

## 📋 Inicio Rápido

### Requisitos Previos

- **Node.js 18+** instalado
- **Python 3.11+** instalado
- **Cuenta de Firebase** (para base de datos Firestore)

### Instalación

#### 1. Iniciar Backend (Terminal 1)

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
cp .env.example .env
python main.py
```

#### 2. Iniciar Frontend (Terminal 2)

```bash
npm install
cp .env.example .env
# Agregar VITE_BACKEND_URL=http://localhost:8000 al archivo .env
npm run dev
```

#### 3. Abrir Aplicación

Navegar a `http://localhost:5173`

**📖 Guía Detallada**: Ver [QUICKSTART.md](./QUICKSTART.md)

## 📖 Documentación

- **[QUICKSTART.md](./QUICKSTART.md)** - Comienza en 5 minutos
- **[YOLO_INTEGRATION.md](./YOLO_INTEGRATION.md)** - Guía de integración YOLO v11
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Documentación técnica
- **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** - Configuración de Firebase
- **[ALERT_TYPES.md](./ALERT_TYPES.md)** - Configuración de alertas
- **[backend/README.md](./backend/README.md)** - Documentación de API del backend

## 🎯 Características Actuales

- ✅ **Detección YOLO v11** - Detección de objetos de última generación
- ✅ **Seguimiento ByteTrack** - IDs de seguimiento persistentes
- ✅ **4 Transmisiones de Cámaras en Vivo** - Streams de YouTube para demostración
- ✅ **WebSocket en Tiempo Real** - Actualizaciones de detección instantáneas
- ✅ **Alertas Automáticas** - Integración con Firebase Firestore
- ✅ **Gestión de Incidentes** - Panel completo
- ✅ **Streaming MJPEG** - Video con superposiciones de detección

## 🔮 Hoja de Ruta

- ✅ Integración backend YOLO v11 - **COMPLETADO**
- ✅ Seguimiento de objetos ByteTrack - **COMPLETADO**
- ✅ Actualizaciones en tiempo real WebSocket - **COMPLETADO**
- 🔄 Soporte de cámaras RTSP reales - **EN PROGRESO**
- 🔄 Optimización GPU - **PLANIFICADO**
- 🔄 Análisis avanzados - **PLANIFICADO**
- 🔄 Aplicación móvil - **PLANIFICADO**

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: React 19 + TypeScript + Vite
- **Estilos**: TailwindCSS + Lucide Icons
- **Estado**: Zustand + Jotai
- **Enrutamiento**: React Router v7
- **Base de datos**: Firebase Firestore

### Backend
- **Framework**: FastAPI + Python 3.11
- **IA/ML**: YOLO v11 (Ultralytics)
- **Seguimiento**: ByteTrack (Supervision)
- **Streaming**: OpenCV + yt-dlp
- **WebSocket**: WebSocket nativo de FastAPI

## 📸 Capturas de Pantalla

### Monitoreo de Cámaras en Vivo
4 transmisiones de cámaras simultáneas con detección de objetos en tiempo real, cuadros delimitadores e IDs de seguimiento.

### Gestión de Incidentes
Panel completo de alertas con filtrado, gestión de estados y seguimiento detallado de incidentes.

## 🔧 Configuración

### Configuración de Cámaras

Edita `src/types/camera.ts` para configurar tus cámaras:

```typescript
export const CAMERAS: Camera[] = [
  {
    id: "camera-1",
    name: "Cámara 1",
    zone: "Zona 1",
    youtubeUrl: "https://youtu.be/your-stream-id",
    // Para producción con cámaras reales:
    // rtspUrl: "rtsp://camera1.local:554/stream",
    status: "active",
    isLive: true,
  },
  // Agregar más cámaras...
];
```

### Reglas de Alertas

Personaliza las reglas de detección en `src/components/camera/CameraFeed.tsx`:

```typescript
// Ejemplo: Ajustar niveles de severidad
if (detection.class === "person") {
  alertType = "persona_sospechosa";
  severity = "high"; // Cambiar a "critical" para mayor prioridad
}
```

## 📝 Licencia

Este proyecto es privado y propietario.

## 👥 Equipo

Desarrollado para el sistema de monitoreo de seguridad SecureView AI.

## Expandir la configuración de ESLint

Si estás desarrollando una aplicación de producción, recomendamos actualizar la configuración para habilitar reglas de lint conscientes de tipos:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Otras configuraciones...

      // Eliminar tseslint.configs.recommended y reemplazar con esto
      tseslint.configs.recommendedTypeChecked,
      // Alternativamente, usar esto para reglas más estrictas
      tseslint.configs.strictTypeChecked,
      // Opcionalmente, agregar esto para reglas estilísticas
      tseslint.configs.stylisticTypeChecked,

      // Otras configuraciones...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // otras opciones...
    },
  },
])
```

También puedes instalar [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) y [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) para reglas de lint específicas de React:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Otras configuraciones...
      // Habilitar reglas de lint para React
      reactX.configs['recommended-typescript'],
      // Habilitar reglas de lint para React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // otras opciones...
    },
  },
])
```

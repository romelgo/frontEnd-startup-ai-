# 🎬 Sistema de Clips y Alertas - Guía de Instalación

## ✅ Funcionalidades Implementadas

### 1. **Grabación Automática de Clips** 📹
- Graba automáticamente clips de 10 segundos cuando detecta objetos
- Incluye 5 segundos de buffer pre-detección
- Sube clips a Firebase Storage
- Guarda metadata en Firestore

### 2. **Sistema de Alertas** 🔔
- Crea alertas automáticamente en cada detección
- Guarda en Firestore con metadata completa
- Contador animado en el header con badge rojo parpadeante
- Notificaciones en tiempo real

### 3. **Página de Clips** 🎥
- Vista de galería con todos los clips grabados
- Filtros por cámara, severidad y fecha
- Información detallada de cada clip
- Botones para ver y descargar clips

### 4. **Severidad Automática** ⚠️
- **Alta (HIGH)**: Personas con confianza >= 80%
- **Media (MEDIUM)**: Personas o vehículos
- **Baja (LOW)**: Otros objetos

## 🚀 Instalación

### Paso 1: Instalar Dependencias del Backend

```bash
cd backend
pip install firebase-admin
```

O instalar todas las dependencias:

```bash
pip install -r requirements.txt
```

### Paso 2: Configurar Firebase

#### 2.1. Obtener Credenciales de Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto: **view-ai-45c08**
3. Ve a **Configuración del Proyecto** (⚙️ > Project Settings)
4. Ve a la pestaña **Service Accounts**
5. Click en **Generate New Private Key**
6. Descarga el archivo JSON

#### 2.2. Guardar Credenciales

Guarda el archivo descargado como:
```
backend/firebase-credentials.json
```

**IMPORTANTE**: Este archivo contiene credenciales sensibles. Ya está en `.gitignore`.

#### 2.3. Verificar Storage Bucket

En Firebase Console:
1. Ve a **Storage**
2. Verifica que el bucket sea: `gs://view-ai-45c08.firebasestorage.app`
3. Si no existe, créalo

### Paso 3: Configurar Firestore

1. En Firebase Console, ve a **Firestore Database**
2. Si no existe, créalo en modo **Production**
3. Configura las reglas de seguridad:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Clips collection
    match /clips/{clipId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Alerts collection
    match /alerts/{alertId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
      allow update: if request.auth != null;
    }
  }
}
```

### Paso 4: Configurar Storage Rules

En Firebase Console > Storage > Rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /clips/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

### Paso 5: Verificar Variables de Entorno

#### Backend `.env`:
```env
# Firebase
FIREBASE_CREDENTIALS_PATH=./firebase-credentials.json

# Tracking
TRACK_TRAIL_LENGTH=30
```

#### Frontend `.env`:
```env
# Backend API
VITE_BACKEND_URL=http://localhost:8000

# Firebase (ya configurado)
VITE_FIREBASE_PROJECT_ID=view-ai-45c08
```

## 🎯 Cómo Funciona

### Flujo de Grabación de Clips

```
1. Cámara detecta objeto nuevo (Track ID)
   ↓
2. ClipRecorder inicia grabación
   ↓
3. Graba frames durante 10 segundos
   ↓
4. Sube clip a Firebase Storage
   ↓
5. Guarda metadata en Firestore
   ↓
6. Crea alerta en Firestore
   ↓
7. Frontend muestra notificación
```

### Estructura de Datos en Firestore

#### Colección: `clips`
```json
{
  "id": "auto-generated",
  "camera_id": "camera-1",
  "track_id": 810,
  "detection_type": "person",
  "confidence": 0.88,
  "duration": 10.5,
  "severity": "high",
  "download_url": "https://storage.googleapis.com/...",
  "filename": "clips/camera-1/20251018_143215_track810.mp4",
  "timestamp": "2025-10-18T14:32:15Z",
  "viewed": false
}
```

#### Colección: `alerts`
```json
{
  "id": "auto-generated",
  "camera_id": "camera-1",
  "camera_name": "Camera 1 - Main Entrance",
  "zone": "Zone 1",
  "detection_type": "person",
  "track_id": 810,
  "confidence": 0.88,
  "severity": "high",
  "status": "active",
  "timestamp": "2025-10-18T14:32:15Z",
  "metadata": {
    "bbox": {
      "x": 100,
      "y": 200,
      "width": 150,
      "height": 300
    }
  }
}
```

## 🎨 Interfaz de Usuario

### 1. Campana de Notificaciones

**Ubicación**: Header (esquina superior derecha)

**Características**:
- Badge rojo con número de alertas no leídas
- Animación de pulso (`animate-pulse`)
- Anillo parpadeante (`animate-ping`)
- Click lleva a página de Alertas

### 2. Página de Clips

**Ruta**: `/cliente/clips`

**Características**:
- Grid de 3 columnas con cards de clips
- Filtros por cámara, severidad y fecha
- Badges de severidad con colores:
  - 🔴 **HIGH**: Rojo
  - 🟡 **MEDIUM**: Amarillo
  - 🟢 **LOW**: Verde
- Información de cada clip:
  - Recording ID
  - Timestamp
  - Location (cámara)
  - Incident Type
  - Confidence bar
- Botones:
  - **Ver**: Abre clip en nueva pestaña
  - **Descargar**: Descarga el clip

### 3. Página de Alertas

**Ruta**: `/cliente/alertas`

**Características**:
- Tabla con todas las alertas
- Filtros por estado y cámara
- Información detallada
- Botón para marcar como leída

## 🔧 API Endpoints

### Clips

```bash
# Obtener clips con filtros
GET /api/clips?camera_id=camera-1&severity=high&start_date=2025-10-18

# Respuesta
[
  {
    "id": "abc123",
    "camera_id": "camera-1",
    "track_id": 810,
    "detection_type": "person",
    "confidence": 0.88,
    "duration": 10.5,
    "severity": "high",
    "download_url": "https://...",
    "filename": "clips/camera-1/...",
    "timestamp": "2025-10-18T14:32:15Z",
    "viewed": false
  }
]
```

### Alertas

```bash
# Obtener alertas
GET /api/clips/alerts?status=active&camera_id=camera-1

# Obtener contador de alertas no leídas
GET /api/clips/alerts/count
# Respuesta: { "count": 5 }

# Marcar alerta como leída
POST /api/clips/alerts/{alert_id}/read
```

## 🐛 Solución de Problemas

### Problema 1: "Firebase not enabled"

**Causa**: Archivo de credenciales no encontrado

**Solución**:
```bash
# Verificar que existe
ls backend/firebase-credentials.json

# Si no existe, descárgalo de Firebase Console
```

### Problema 2: Clips no se suben

**Causa**: Permisos de Storage

**Solución**:
1. Ve a Firebase Console > Storage
2. Verifica las reglas de seguridad
3. Asegúrate de que el bucket existe

### Problema 3: Alertas no aparecen

**Causa**: Firestore no configurado

**Solución**:
1. Ve a Firebase Console > Firestore
2. Crea la base de datos si no existe
3. Verifica las reglas de seguridad

### Problema 4: Contador no actualiza

**Causa**: Backend no accesible

**Solución**:
```bash
# Verificar que el backend está corriendo
curl http://localhost:8000/api/clips/alerts/count

# Verificar CORS en backend/.env
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Problema 5: Clips muy grandes

**Causa**: Resolución alta o duración larga

**Solución**:

Edita `backend/app/services/clip_recorder.py`:

```python
# Reducir duración
clip_duration = 5  # En lugar de 10

# Reducir FPS
fps = 10  # En lugar de 15
```

O en `camera_manager.py`:

```python
# Reducir resolución
frame = cv2.resize(frame, (640, 360))  # En lugar de (1280, 720)
```

## 📊 Rendimiento

### Impacto en Recursos

- **CPU**: +10-15% por cámara (grabación)
- **Memoria**: ~50 MB por cámara activa
- **Disco**: ~2-5 MB por clip (10 segundos)
- **Red**: Depende de la velocidad de subida

### Optimizaciones

#### 1. Reducir Número de Cámaras Grabando

Edita `backend/app/services/camera_manager.py`:

```python
camera_configs = [
    ("camera-1", "Camera 1", "Zone 1", settings.CAMERA_1_URL),
    # Comentar las que no necesitas grabar
    # ("camera-2", "Camera 2", "Zone 2", settings.CAMERA_2_URL),
]
```

#### 2. Grabar Solo Detecciones Importantes

Edita `backend/app/services/clip_recorder.py`:

```python
# Solo grabar personas con alta confianza
if detection_type == 'person' and confidence >= 0.8:
    await self.start_recording(...)
```

#### 3. Limpiar Clips Antiguos

Crea un script para eliminar clips antiguos:

```python
# cleanup_old_clips.py
from datetime import datetime, timedelta
from firebase_admin import firestore, storage

db = firestore.client()
bucket = storage.bucket()

# Eliminar clips más antiguos de 30 días
cutoff_date = datetime.utcnow() - timedelta(days=30)

clips = db.collection('clips').where('created_at', '<', cutoff_date.isoformat()).stream()

for clip in clips:
    # Eliminar de Storage
    blob = bucket.blob(clip.to_dict()['storage_path'])
    blob.delete()
    
    # Eliminar de Firestore
    clip.reference.delete()
```

## 🎉 Resultado Final

### Lo que verás:

1. **En el Header**:
   - 🔔 Campana con badge rojo parpadeante
   - Número de alertas no leídas
   - Click lleva a Alertas

2. **En Página de Clips** (`/cliente/clips`):
   - Grid con todos los clips grabados
   - Filtros funcionales
   - Cards con información detallada
   - Botones para ver/descargar

3. **En Página de Alertas** (`/cliente/alertas`):
   - Tabla con todas las alertas
   - Información de cada detección
   - Estado (activa/leída)

4. **En Firebase**:
   - Storage: Clips en `clips/camera-id/`
   - Firestore: Colecciones `clips` y `alerts`

## 🚀 Iniciar el Sistema

```bash
# Terminal 1: Backend
cd backend
python main.py

# Terminal 2: Frontend
cd ..
npm run dev

# Abrir navegador
http://localhost:5173
```

## 📝 Checklist de Verificación

- [ ] Firebase credentials descargadas
- [ ] `firebase-credentials.json` en `backend/`
- [ ] Firestore creado y configurado
- [ ] Storage bucket creado
- [ ] Reglas de seguridad configuradas
- [ ] Backend corriendo sin errores
- [ ] Frontend corriendo
- [ ] Campana visible en header
- [ ] Página de Clips accesible
- [ ] Detecciones creando alertas
- [ ] Clips subiendo a Storage

---

**Fecha**: Octubre 2025  
**Versión**: 3.0.0 (Clips & Alerts System)  
**Estado**: ✅ IMPLEMENTADO

¡Sistema completo de clips y alertas funcionando! 🎊

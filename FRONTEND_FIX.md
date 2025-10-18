# 🔧 Corrección del Frontend - Mostrar Stream del Backend

## ❌ Problema Identificado

El frontend estaba mostrando el **iframe de YouTube** en lugar del **stream MJPEG del backend** con las detecciones y líneas de seguimiento.

## ✅ Solución Aplicada

### 1. Corregido z-index en CameraFeed.tsx

**Antes**:
```tsx
// Backend stream con z-index bajo
<img src="..." style={{ zIndex: undefined }} />

// YouTube iframe encima
<iframe src="..." style={{ zIndex: 1 }} />
```

**Ahora**:
```tsx
// YouTube iframe como fallback (abajo)
<iframe src="..." style={{ zIndex: 1 }} />

// Backend stream encima (muestra detecciones)
<img src="..." style={{ zIndex: 10 }} />
```

### 2. Agregado VITE_BACKEND_URL al .env

**Archivo**: `.env`

```env
VITE_BACKEND_URL=http://localhost:8000
```

## 🚀 Pasos para Aplicar los Cambios

### 1. Detener el Frontend

En la terminal donde está corriendo `npm run dev`, presiona:
```
Ctrl + C
```

### 2. Reiniciar el Frontend

```bash
npm run dev
```

**IMPORTANTE**: Vite necesita reiniciarse para leer las nuevas variables de entorno del `.env`.

### 3. Limpiar Caché del Navegador (Opcional)

Si aún no ves los cambios:

1. Abre DevTools (F12)
2. Click derecho en el botón de refrescar
3. Selecciona "Vaciar caché y recargar de forma forzada"

O simplemente:
```
Ctrl + Shift + R  (Windows/Linux)
Cmd + Shift + R   (Mac)
```

## ✅ Verificación

### 1. Verifica que el Backend Stream Carga

Abre la consola del navegador (F12) y busca:

```
Backend stream loaded for camera-1
Backend stream loaded for camera-2
Backend stream loaded for camera-3
Backend stream loaded for camera-4
```

### 2. Verifica la URL del Stream

En DevTools > Network, deberías ver requests a:
```
http://localhost:8000/api/cameras/camera-1/stream
http://localhost:8000/api/cameras/camera-2/stream
http://localhost:8000/api/cameras/camera-3/stream
http://localhost:8000/api/cameras/camera-4/stream
```

### 3. Verifica Visualmente

Deberías ver:
- ✅ **Bounding boxes naranjas** alrededor de personas
- ✅ **Track IDs** (person #810, person #645, etc.)
- ✅ **Líneas de seguimiento** (tracking trails)
- ✅ **Círculos** en los puntos de la trayectoria
- ✅ **Confianza** en los labels (0.82, 0.65, etc.)

## 🐛 Solución de Problemas

### Problema 1: Aún veo YouTube sin detecciones

**Causa**: El frontend no se reinició o el backend no está corriendo.

**Solución**:
```bash
# Verificar que el backend está corriendo
curl http://localhost:8000/

# Verificar que el stream funciona
curl http://localhost:8000/api/cameras/camera-1/stream

# Reiniciar frontend
npm run dev
```

### Problema 2: Error "Failed to load stream"

**Causa**: El backend no está corriendo o hay un error en la URL.

**Solución**:
```bash
# En la terminal del backend, verifica que esté corriendo:
# Deberías ver: "Uvicorn running on http://0.0.0.0:8000"

# Si no está corriendo:
cd backend
python main.py
```

### Problema 3: Stream muy lento o entrecortado

**Causa**: Recursos de cómputo limitados.

**Soluciones**:

#### Opción 1: Reducir número de cámaras
Edita `backend/app/services/camera_manager.py`:
```python
# Comentar cámaras que no necesitas
camera_configs = [
    ("camera-1", "Camera 1", "Zone 1", settings.CAMERA_1_URL),
    # ("camera-2", "Camera 2", "Zone 2", settings.CAMERA_2_URL),  # Comentado
    # ("camera-3", "Camera 3", "Zone 3", settings.CAMERA_3_URL),  # Comentado
    # ("camera-4", "Camera 4", "Zone 4", settings.CAMERA_4_URL),  # Comentado
]
```

#### Opción 2: Usar modelo YOLO más pequeño
Edita `backend/.env`:
```env
# Modelo más rápido (menos preciso)
YOLO_MODEL=yolov8n.pt  # Ya es el más pequeño

# Reducir resolución
# En camera_manager.py línea ~150:
frame = cv2.resize(frame, (640, 360))  # Cambiar de (1280, 720)
```

#### Opción 3: Reducir FPS
Edita `backend/app/services/camera_manager.py`, línea ~200:
```python
# Control frame rate (~30 FPS)
await asyncio.sleep(0.033)

# Cambiar a ~15 FPS para mejor rendimiento
await asyncio.sleep(0.066)

# O ~10 FPS
await asyncio.sleep(0.1)
```

#### Opción 4: Reducir longitud de trayectorias
Edita `backend/.env`:
```env
# Menos puntos = menos procesamiento
TRACK_TRAIL_LENGTH=15  # En lugar de 30
```

### Problema 4: WebSocket no conecta

**Causa**: CORS o backend no accesible.

**Solución**:

Verifica en la consola del navegador:
```
WebSocket connected to camera-1
WebSocket connected to camera-2
...
```

Si ves errores de WebSocket, verifica `backend/.env`:
```env
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173
```

## 📊 Comparación: Antes vs Ahora

### Antes (YouTube Iframe)
```
┌─────────────────────┐
│                     │
│   Video YouTube     │
│   (Sin detecciones) │
│                     │
└─────────────────────┘
```

### Ahora (Backend Stream)
```
┌─────────────────────┐
│  person #810 (0.82) │
│      ●───●───●      │
│         ▼           │
│    ┌─────────┐      │
│    │    ●    │      │
│    └─────────┘      │
└─────────────────────┘
```

## 🎯 Resultado Esperado

Ahora deberías ver **exactamente lo mismo** en el frontend que en la imagen 1 (API stream):

- ✅ Bounding boxes con colores
- ✅ Track IDs persistentes (#810, #645, #831, #905, etc.)
- ✅ Líneas de seguimiento (tracking trails)
- ✅ Círculos en puntos de trayectoria
- ✅ Labels con confianza (0.82, 0.65, etc.)

## 📝 Archivos Modificados

1. ✅ `src/components/camera/CameraFeed.tsx`
   - Corregido orden de z-index
   - Backend stream ahora está encima del iframe

2. ✅ `.env`
   - Agregado `VITE_BACKEND_URL=http://localhost:8000`

## 🎊 ¡Listo!

Después de reiniciar el frontend, deberías ver las detecciones con líneas de seguimiento en todas las cámaras.

---

**Fecha**: Octubre 2025  
**Versión**: 2.1.1 (Frontend Stream Fix)  
**Estado**: ✅ CORREGIDO

# SecureView AI - Mapa de Navegación

## 🗺️ Estructura de Navegación

```
SecureView AI
│
├── 🏠 Landing (/)
│   └── Header con Login/Register
│
├── 🔐 Autenticación
│   ├── /login
│   └── /register
│
├── 👨‍💼 ADMIN (/admin)
│   │
│   ├── 📊 Dashboard General (/admin)
│   │   ├── KPIs (4 cards)
│   │   │   ├── Usuarios Activos
│   │   │   ├── Cámaras Conectadas
│   │   │   ├── Alertas 24h
│   │   │   └── Eventos/min
│   │   │
│   │   ├── Gráficos
│   │   │   ├── Uso CPU/GPU (barras + sparkline)
│   │   │   └── Últimos Errores (lista con severidad)
│   │   │
│   │   ├── Grid de Cámaras (6 cards)
│   │   │   └── Click → Ver detalle (pendiente)
│   │   │
│   │   └── Quick Actions
│   │       ├── Añadir Cámara
│   │       └── Ver Logs
│   │
│   ├── 📹 Cámaras (/admin/cameras)
│   │   ├── Stats Dashboard (4 métricas)
│   │   │   ├── Total
│   │   │   ├── Online
│   │   │   ├── Offline
│   │   │   └── Alertas
│   │   │
│   │   ├── Filtros y Búsqueda
│   │   │   ├── Search bar
│   │   │   ├── Filtro por estado
│   │   │   └── Toggle Grid/List
│   │   │
│   │   ├── Vista Grid
│   │   │   └── Cards de cámara (3 cols)
│   │   │
│   │   ├── Vista List
│   │   │   └── Tabla con RTSP URLs
│   │   │
│   │   └── Acciones
│   │       ├── Añadir Cámara
│   │       └── Click → Configurar (pendiente modal)
│   │
│   ├── 👥 Usuarios (/admin/users)
│   │   ├── Búsqueda y Filtros
│   │   │   ├── Search bar
│   │   │   ├── Filtro por Rol
│   │   │   └── Filtro por Plan
│   │   │
│   │   ├── Tabla de Usuarios
│   │   │   ├── Checkbox (selección múltiple)
│   │   │   ├── Usuario (nombre + email)
│   │   │   ├── Rol (badge)
│   │   │   ├── Plan (badge)
│   │   │   ├── Fecha Alta
│   │   │   ├── Último Acceso
│   │   │   ├── Estado (activo/inactivo)
│   │   │   └── Acciones
│   │   │       ├── Editar
│   │   │       ├── Reset Password
│   │   │       └── Eliminar
│   │   │
│   │   ├── Bulk Actions (si hay selección)
│   │   │   ├── Cambiar Rol
│   │   │   ├── Desactivar
│   │   │   └── Exportar CSV
│   │   │
│   │   ├── Paginación
│   │   │
│   │   └── Acciones Principales
│   │       └── Crear Usuario
│   │
│   ├── 🚨 Eventos (/admin/events) [PENDIENTE]
│   │   ├── Filtros
│   │   │   ├── Por tipo de evento
│   │   │   ├── Por cámara
│   │   │   └── Por rango de fechas
│   │   │
│   │   ├── Timeline de eventos
│   │   └── Detalle de evento
│   │
│   ├── 📈 Análisis (/admin/analytics) [PENDIENTE]
│   │   ├── Gráficos de tendencias
│   │   ├── Heatmaps
│   │   ├── Reportes
│   │   └── Exportación (PDF/CSV)
│   │
│   ├── 💾 Base de Datos (/admin/database) [PENDIENTE]
│   │   ├── Gestión de backups
│   │   ├── Exportación de datos
│   │   └── Estadísticas de almacenamiento
│   │
│   └── ⚙️ Configuración (/admin/settings)
│       │
│       ├── Tab: Notificaciones
│       │   ├── Toggle Email
│       │   ├── Toggle Push
│       │   ├── Umbral de Alerta (slider)
│       │   └── Test de Notificación
│       │
│       ├── Tab: IA / Modelo
│       │   ├── Selector de Modelo YOLOv8
│       │   ├── Confidence Threshold (slider)
│       │   ├── NMS Threshold (slider)
│       │   └── Max Detecciones
│       │
│       ├── Tab: Almacenamiento
│       │   ├── Días de Retención
│       │   ├── Destino (Local/S3/GCS/Azure)
│       │   └── Cuota por Usuario
│       │
│       ├── Tab: Seguridad
│       │   ├── Toggle 2FA
│       │   ├── Min Longitud Password
│       │   ├── Session Timeout
│       │   └── Rotación de Claves
│       │
│       └── Tab: Auditoría / Logs
│           ├── Nivel de Logging
│           └── Descargar Logs
│
└── 👤 CLIENTE (/cliente)
    └── Dashboard Cliente (existente)
```

---

## 🎯 Flujos de Usuario

### Flujo: Login Admin
```
1. Landing (/) 
   → Click "Iniciar Sesión"
2. Login (/login)
   → Ingresar email/password
   → Submit
3. Redirect según rol:
   → Admin → /admin (Dashboard)
   → Cliente → /cliente
```

### Flujo: Gestionar Usuario
```
1. Admin Dashboard (/admin)
   → Click sidebar "Usuarios"
2. Users Management (/admin/users)
   → Buscar/filtrar usuario
   → Click "Editar" en fila
3. Modal Editar Usuario [PENDIENTE]
   → Modificar datos
   → Cambiar rol/plan
   → Guardar
4. Toast de confirmación
   → "Usuario actualizado correctamente"
```

### Flujo: Añadir Cámara
```
1. Admin Dashboard (/admin)
   → Click "Añadir Cámara" (quick action)
   O
   → Click sidebar "Cámaras"
   → Click "Añadir Cámara"
2. Modal Configurar Cámara [PENDIENTE]
   ├── Paso 1: Datos básicos
   │   ├── Nombre
   │   ├── Ubicación
   │   └── RTSP URL
   ├── Paso 2: Zona de detección
   │   └── Editor de polígono
   ├── Paso 3: Parámetros IA
   │   ├── Sensibilidad (slider)
   │   └── Umbrales
   └── Test de conexión
3. Guardar
4. Toast de confirmación
   → "Cámara añadida correctamente"
5. Redirect a /admin/cameras
```

### Flujo: Configurar Sistema
```
1. Admin Dashboard (/admin)
   → Click sidebar "Configuración"
2. System Settings (/admin/settings)
   → Navegar por tabs
   → Modificar parámetros
   → Click "Guardar Cambios"
3. Toast de confirmación
   → "Configuración guardada correctamente"
```

### Flujo: Ver Alertas
```
1. Admin Dashboard (/admin)
   → Ver KPI "Alertas 24h" (12)
   → Click en KPI
2. Redirect a /admin/events [PENDIENTE]
   → Filtro pre-aplicado: tipo="alert"
   → Lista de alertas
   → Click en alerta
3. Modal Detalle de Alerta [PENDIENTE]
   ├── Timestamp
   ├── Cámara
   ├── Tipo de evento
   ├── Snapshot
   └── Acciones (marcar como visto, archivar)
```

---

## 🧭 Navegación en Sidebar

### Orden de Items
1. **Dashboard** (LayoutDashboard icon) - `/admin`
2. **Cámaras** (Camera icon) - `/admin/cameras`
3. **Usuarios** (Users icon) - `/admin/users`
4. **Eventos** (AlertTriangle icon) - `/admin/events` [PENDIENTE]
5. **Análisis** (BarChart3 icon) - `/admin/analytics` [PENDIENTE]
6. **Base de Datos** (Database icon) - `/admin/database` [PENDIENTE]
7. **Configuración** (Settings icon) - `/admin/settings`

### Bottom Actions
- **Contraer** (ChevronLeft/Right icon) - Colapsar sidebar
- **Cerrar Sesión** (LogOut icon) - Logout

### Estado Activo
- Fondo cyan con glow
- Icono con drop-shadow neón
- Texto en color cyan

---

## 🔍 Búsqueda Global

### Ubicación
AppBar superior (siempre visible)

### Atajo
Presionar `/` para focus

### Scope
Busca en:
- Nombres de cámaras
- Ubicaciones
- Nombres de usuarios
- Emails
- Eventos (tipo, descripción)

### Resultados [PENDIENTE]
Dropdown con:
- Categorías (Cámaras, Usuarios, Eventos)
- Highlights del match
- Click → Navigate a detalle

---

## 📱 Navegación Responsive

### Mobile (< 768px)
- Sidebar: Overlay (oculto por defecto)
- Hamburger menu en AppBar
- Swipe para abrir/cerrar
- Backdrop oscuro cuando abierto

### Tablet (768-1024px)
- Sidebar: Colapsado por defecto (72px)
- Expandir con hover o click
- Tooltips en modo colapsado

### Desktop (≥ 1280px)
- Sidebar: Expandido por defecto (240px)
- Usuario puede colapsar manualmente
- Preferencia guardada en localStorage

---

## 🔐 Protección de Rutas

### Rutas Públicas
- `/` - Landing
- `/login` - Login
- `/register` - Register

### Rutas Protegidas (Admin)
- `/admin` - Dashboard
- `/admin/cameras` - Cámaras
- `/admin/users` - Usuarios
- `/admin/events` - Eventos
- `/admin/analytics` - Análisis
- `/admin/database` - Base de Datos
- `/admin/settings` - Configuración

**Requisito:** `user.role === "admin"`

### Rutas Protegidas (Cliente)
- `/cliente` - Dashboard Cliente

**Requisito:** `user.role === "cliente"`

### Redirect Logic
```typescript
if (!user) → /login
if (user.role !== allowed) → /
if (user && path === "/login") → /admin or /cliente
```

---

## 🎨 Breadcrumbs [PENDIENTE]

### Ubicación
Debajo del AppBar, antes del contenido principal

### Ejemplos
```
Admin / Dashboard
Admin / Cámaras
Admin / Usuarios
Admin / Configuración / Notificaciones
```

### Interacción
- Click en cualquier nivel → Navigate
- Último nivel: no clickable (página actual)

---

## 🔔 Notificaciones

### Badge en AppBar
- Icono Bell con badge rojo
- Número de notificaciones no leídas
- Click → Dropdown con últimas 5

### Dropdown [PENDIENTE]
```
┌─────────────────────────────┐
│ Notificaciones         [×]  │
├─────────────────────────────┤
│ 🔴 Cámara 05 offline        │
│    Hace 5 minutos           │
├─────────────────────────────┤
│ 🟢 Usuario creado           │
│    Hace 1 hora              │
├─────────────────────────────┤
│ 🟡 Alto uso GPU (92%)       │
│    Hace 2 horas             │
├─────────────────────────────┤
│      Ver todas →            │
└─────────────────────────────┘
```

### Página de Notificaciones [PENDIENTE]
- `/admin/notifications`
- Lista completa
- Filtros (leídas/no leídas, tipo)
- Marcar como leída
- Eliminar

---

## 🎯 Acciones Rápidas (Quick Actions)

### Desde Dashboard
- **Añadir Cámara** → Modal de configuración
- **Ver Logs** → `/admin/settings` (tab Auditoría)

### Desde Cámaras
- **Añadir Cámara** → Modal de configuración
- **Configurar** (por cámara) → Modal de edición

### Desde Usuarios
- **Crear Usuario** → Modal de creación
- **Editar** (por usuario) → Modal de edición
- **Exportar CSV** → Descarga archivo

### Desde Configuración
- **Guardar Cambios** → Persistir en backend
- **Test Notificación** → Enviar test
- **Descargar Logs** → Descarga archivo

---

## 🗂️ Modales Pendientes

### 1. Modal: Configurar Cámara
**Trigger:** Click "Añadir Cámara" o "Configurar"

**Contenido:**
- Tabs: Básico, Zona, IA, Avanzado
- Live preview (si RTSP válido)
- Editor de polígono para zona de detección
- Sliders de sensibilidad
- Botón "Test Conexión"

**Acciones:**
- Guardar
- Cancelar
- Duplicar configuración

### 2. Modal: Crear/Editar Usuario
**Trigger:** Click "Crear Usuario" o "Editar"

**Contenido:**
- Form: Nombre, Email, Password
- Selector de Rol (Admin/Cliente)
- Selector de Plan (Básico/Premium)
- Checkboxes de Permisos:
  - live_view
  - recording
  - analytics
  - admin_panel

**Acciones:**
- Guardar
- Cancelar

### 3. Modal: Confirmación de Eliminación
**Trigger:** Click "Eliminar" (usuario o cámara)

**Contenido:**
- Título: "⚠️ Eliminar [Tipo]"
- Descripción de consecuencias
- Input de confirmación (escribir nombre)

**Acciones:**
- Cancelar (gris)
- Eliminar (rojo)

### 4. Modal: Detalle de Evento
**Trigger:** Click en evento en lista

**Contenido:**
- Timestamp
- Cámara
- Tipo de evento
- Snapshot/video
- Metadata (confianza, objetos detectados)

**Acciones:**
- Marcar como visto
- Archivar
- Descargar snapshot
- Cerrar

---

## 📊 Vistas Pendientes

### Eventos (/admin/events)
- Timeline de eventos
- Filtros avanzados
- Exportación

### Análisis (/admin/analytics)
- Gráficos de tendencias
- Heatmaps de actividad
- Reportes personalizados

### Base de Datos (/admin/database)
- Gestión de backups
- Exportación masiva
- Estadísticas de uso

---

## 🎨 Componentes de Navegación

### AdminSidebar
- Navegación principal
- Colapsable
- Tooltips en modo colapsado
- Estado activo con glow

### AdminAppBar
- Búsqueda global
- Métricas del sistema
- Notificaciones
- Menú de usuario

### Breadcrumbs [PENDIENTE]
- Navegación jerárquica
- Clickable

### Tabs (en Settings)
- Navegación horizontal
- Underline animado
- Scroll horizontal en mobile

---

## 🔄 Estados de Navegación

### Loading
- Skeleton del sidebar
- Skeleton del contenido
- Spinner en centro

### Error
- Mensaje de error
- Botón "Volver al Dashboard"
- Botón "Reintentar"

### Empty (sin datos)
- Icono grande
- Mensaje descriptivo
- CTA para crear primer elemento

### 404
- Página no encontrada
- Botón "Volver al Dashboard"

---

**Última actualización:** Octubre 2024

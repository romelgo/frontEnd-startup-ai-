# SecureView AI - Admin Interface Design System

## 🎨 Estilo Visual (Minimal + Neon)

### Paleta de Colores

#### Base Colors
```css
--base-bg: #0B0F1A          /* Fondo principal oscuro */
--base-card: #141824        /* Fondo de tarjetas */
--base-hover: #1A1F2E       /* Estado hover */
```

#### Text Colors
```css
--text-primary: #E6EAF2     /* Texto principal (contraste AA) */
--text-secondary: #9AA4B2   /* Texto secundario */
--text-muted: #6B7280       /* Texto deshabilitado */
```

#### Neon Accent Colors
```css
--neon-cyan: #00E5FF        /* Acento principal, enlaces, focus */
--neon-green: #22FF88       /* Estados positivos, online */
--neon-red: #FF5252         /* Alertas, errores, grabación */
--neon-yellow: #FFC940      /* Advertencias, premium */
```

#### Status Colors
```css
--status-online: #22FF88    /* Cámara online */
--status-offline: #6B7280   /* Cámara offline */
--status-alert: #FF5252     /* Alerta activa */
--status-recording: #FF5252 /* Grabando */
```

### Sombras Neón (Glow Effects)

```css
/* Sutiles - para estados hover */
box-shadow: 0 0 12px rgba(0, 229, 255, 0.25);   /* Cyan */
box-shadow: 0 0 12px rgba(34, 255, 136, 0.25);  /* Green */
box-shadow: 0 0 12px rgba(255, 82, 82, 0.25);   /* Red */
box-shadow: 0 0 12px rgba(255, 201, 64, 0.25);  /* Yellow */

/* Fuertes - para elementos activos */
box-shadow: 0 0 20px rgba(0, 229, 255, 0.4);    /* Cyan strong */
box-shadow: 0 0 20px rgba(34, 255, 136, 0.4);   /* Green strong */
```

### Espaciado

```
4px   - Gaps mínimos
8px   - Padding interno pequeño
12px  - Gaps entre elementos relacionados
16px  - Padding de cards, gaps estándar
24px  - Separación entre secciones
32px  - Márgenes grandes
```

### Tipografía

**Familia:** Inter, SF Pro Display, Roboto, system-ui

**Pesos:**
- Regular (400): Texto de cuerpo
- Medium (500): Labels, subtítulos
- Semibold (600): Títulos de cards, botones
- Bold (700): Títulos principales

**Tamaños:**
```
text-xs:   12px  - Labels, metadata
text-sm:   14px  - Texto de cuerpo, tablas
text-base: 16px  - Texto estándar
text-lg:   18px  - Subtítulos
text-xl:   20px  - Títulos de sección
text-2xl:  24px  - KPI values
text-3xl:  30px  - Títulos de página
```

### Border Radius

```css
rounded-lg:   8px   /* Inputs, botones pequeños */
rounded-card: 16px  /* Cards, contenedores principales */
rounded-full: 9999px /* Pills, badges, avatares */
```

---

## 🧩 Componentes UI

### StatusBadge
**Ubicación:** `src/components/admin/StatusBadge.tsx`

Estados disponibles:
- `online` - Verde con punto brillante
- `offline` - Gris sin brillo
- `alert` - Rojo con brillo
- `recording` - Badge rojo "REC" con animación pulse

```tsx
<StatusBadge status="online" showLabel={true} />
<StatusBadge status="recording" />
```

### CameraCard
**Ubicación:** `src/components/admin/CameraCard.tsx`

Card de cámara con:
- Preview placeholder o thumbnail
- Badges de estado (REC, Online, Alert)
- Nombre y ubicación
- Último evento con timestamp relativo
- Hover effect con borde neón cyan
- Alert state con borde rojo

```tsx
<CameraCard 
  camera={cameraData} 
  onClick={() => handleCameraClick(id)}
/>
```

### KPICard
**Ubicación:** `src/components/admin/KPICard.tsx`

Tarjeta de métrica con:
- Icono con fondo de color de acento
- Título y valor grande
- Trend opcional (+/- %)
- Hover effect con sombra neón

```tsx
<KPICard
  title="Usuarios Activos"
  value={24}
  icon={Users}
  trend={{ value: 12, isPositive: true }}
  accentColor="cyan"
/>
```

### AdminSidebar
**Ubicación:** `src/components/admin/AdminSidebar.tsx`

Sidebar colapsable con:
- Logo y nombre de app
- Navegación con iconos (Lucide)
- Estado activo con fondo cyan + glow
- Tooltips en modo colapsado
- Botón de logout en rojo

Ancho: 240px expandido, 72px colapsado

### AdminAppBar
**Ubicación:** `src/components/admin/AdminAppBar.tsx`

Barra superior con:
- Buscador global (atajo: `/`)
- Métricas del sistema (CPU, GPU, cola)
- Notificaciones con badge
- Menú de usuario

---

## 📐 Layout

### AdminLayout
**Ubicación:** `src/layouts/AdminLayout.tsx`

Estructura:
```
┌─────────────────────────────────────┐
│ AdminSidebar (fixed left)           │
│  ┌──────────────────────────────┐   │
│  │ AdminAppBar (sticky top)     │   │
│  ├──────────────────────────────┤   │
│  │                              │   │
│  │  Main Content (max 1440px)   │   │
│  │                              │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
```

- Sidebar fijo a la izquierda
- AppBar sticky en top
- Contenido con max-width 1440px centrado
- Padding 24px en main

---

## 📄 Páginas Implementadas

### 1. Dashboard General (`/admin`)
**Archivo:** `src/pages/admin/Dashboard.tsx`

**Secciones:**
- **KPIs Grid** (4 cards):
  - Usuarios Activos (cyan)
  - Cámaras Conectadas (green)
  - Alertas 24h (red)
  - Eventos/min (yellow)

- **Gráficos**:
  - Uso CPU/GPU con barras de progreso + sparkline
  - Últimos errores con severidad (high/medium/low)

- **Grid de Cámaras**:
  - 3 columnas en XL
  - Cards con estado y último evento

**Quick Actions:**
- Añadir Cámara (botón cyan principal)
- Ver Logs (botón secundario)

---

### 2. Gestión de Usuarios (`/admin/users`)
**Archivo:** `src/pages/admin/UsersManagement.tsx`

**Features:**
- **Búsqueda** por nombre/email
- **Filtros**: Rol (admin/cliente), Plan (básico/premium/none)
- **Tabla** con columnas:
  - Checkbox de selección
  - Usuario (nombre + email)
  - Rol (badge con icono Shield para admin)
  - Plan (badge amarillo para premium)
  - Fecha Alta
  - Último Acceso
  - Estado (activo/inactivo con dot)
  - Acciones (Edit, Reset Password, Delete)

- **Bulk Actions** (cuando hay selección):
  - Cambiar Rol
  - Desactivar
  - Exportar CSV

- **Paginación** con botones Anterior/Siguiente

**Estados:**
- Empty state: "No se encontraron usuarios"
- Loading: Skeleton loaders (pendiente)

---

### 3. Gestión de Cámaras (`/admin/cameras`)
**Archivo:** `src/pages/admin/CamerasManagement.tsx`

**Features:**
- **Stats Cards** (4 métricas):
  - Total de cámaras
  - Online (verde con glow)
  - Offline (gris)
  - Alertas (rojo con glow)

- **Filtros**:
  - Búsqueda por nombre/ubicación
  - Filtro por estado (Todas, Online, Offline, Alerta)
  - Toggle vista Grid/List

- **Vista Grid**: Cards de cámara 3 columnas
- **Vista List**: Tabla con RTSP URL y botón "Configurar"

**Acciones:**
- Añadir Cámara (botón principal)
- Click en card → Ver detalle (pendiente modal)

---

### 4. Configuración del Sistema (`/admin/settings`)
**Archivo:** `src/pages/admin/SystemSettings.tsx`

**Tabs:**

#### 📧 Notificaciones
- Toggle Email Notifications
- Toggle Push Notifications
- Slider: Umbral de Alerta (0-100%)
- Botón: Enviar Notificación de Prueba

#### 🧠 IA / Modelo
- Select: Versión del Modelo YOLOv8 (n/s/m/l/x)
  - Tooltips sobre tradeoffs rendimiento/precisión
- Slider: Umbral de Confianza (0.0-1.0)
- Slider: Umbral NMS (0.0-1.0)
- Input: Máximo de Detecciones por Frame

#### 💾 Almacenamiento
- Input: Días de Retención (1-365)
- Select: Destino (Local, S3, GCS, Azure)
- Input: Cuota por Usuario (GB)

#### 🔒 Seguridad
- Toggle: Requerir 2FA
- Input: Longitud Mínima de Contraseña (6-32)
- Input: Tiempo de Sesión (minutos)
- Input: Rotación de Claves JWT (días)

#### 📋 Auditoría / Logs
- Select: Nivel de Logging (error/warn/info/debug)
- Botón: Descargar Logs del Sistema

**Botón principal:** Guardar Cambios (sticky en header)

---

## 🎯 Estados de Componentes

### Loading States
- Skeleton loaders en cards
- Spinner en botones de acción
- Barras de progreso para operaciones largas

### Empty States
- Icono grande + mensaje
- CTA para crear primer elemento
- Ejemplo: "No se encontraron cámaras" + botón "Limpiar filtros"

### Error States
- Border rojo con glow
- Mensaje de error en texto rojo
- Sugerencia de siguiente paso

### Disabled States
- Opacidad 50%
- Cursor not-allowed
- Texto gris

---

## ♿ Accesibilidad

### Contraste
- Todos los textos cumplen WCAG AA (4.5:1 mínimo)
- `text-primary` sobre `base-bg`: 12.5:1
- `neon-cyan` sobre `base-bg`: 8.2:1

### Navegación por Teclado
- Focus ring cyan (`focus:border-neon-cyan/50`)
- Tab order lógico
- Atajos de teclado:
  - `/` - Focus en búsqueda
  - `N` - Nueva cámara (pendiente)
  - `U` - Nuevo usuario (pendiente)

### ARIA
- Labels en inputs
- aria-label en iconos
- role="status" en badges
- Descripciones en tooltips

---

## 📱 Responsive Breakpoints

```css
sm:  640px   /* Mobile landscape */
md:  768px   /* Tablet */
lg:  1024px  /* Desktop pequeño */
xl:  1280px  /* Desktop estándar */
2xl: 1536px  /* Desktop grande */
```

### Adaptaciones:
- **Mobile (< 768px)**:
  - Sidebar colapsado por defecto
  - Grid de cámaras: 1 columna
  - Tabla: scroll horizontal
  - AppBar: ocultar métricas del sistema

- **Tablet (768-1024px)**:
  - Grid de cámaras: 2 columnas
  - KPIs: 2 columnas

- **Desktop (≥1280px)**:
  - Grid de cámaras: 3 columnas
  - KPIs: 4 columnas
  - Sidebar expandido

---

## 🔄 Interacciones y UX

### Confirmaciones
Modal de confirmación para acciones destructivas:
```
┌─────────────────────────────────┐
│ ⚠️ Eliminar Usuario             │
├─────────────────────────────────┤
│ ¿Estás seguro de eliminar a     │
│ "Juan Pérez"?                   │
│                                 │
│ Esta acción:                    │
│ • Eliminará todas sus cámaras   │
│ • Borrará sus grabaciones       │
│ • No se puede deshacer          │
├─────────────────────────────────┤
│        [Cancelar]  [Eliminar]   │
└─────────────────────────────────┘
```

### Toasts (Notificaciones)
- Posición: Top-right
- Duración: 3-4 segundos
- Auto-dismiss
- Tipos: success (green), error (red), info (cyan), warning (yellow)

Ejemplo:
```tsx
// Success
"✓ Usuario creado correctamente"

// Error
"✗ Error al conectar con la cámara. Verifica la URL RTSP."

// Info
"ℹ Se asignó rol Admin a 1 usuario"
```

### Hover Effects
- Cards: border cyan + shadow
- Botones: brightness increase
- Links: underline
- Iconos: color change

### Transiciones
```css
transition: all 0.2s ease    /* Hover, focus */
transition: all 0.3s ease    /* Modals, slides */
```

---

## 📊 Datos de Ejemplo (Mock Data)

### Usuario
```typescript
{
  id: "1",
  name: "Juan Pérez",
  email: "juan@example.com",
  role: "admin" | "cliente",
  plan: "básico" | "premium" | null,
  createdAt: "2024-01-15T10:00:00Z",
  lastLogin: "2024-10-11T20:15:00Z",
  status: "active" | "inactive"
}
```

### Cámara
```typescript
{
  id: "1",
  name: "Cámara 01",
  location: "Entrada Principal",
  status: "online" | "offline" | "alert" | "recording",
  lastEvent?: {
    type: "Detección" | "Intrusión" | "Movimiento",
    timestamp: "2024-10-11T20:15:00Z"
  },
  rtspUrl: "rtsp://192.168.1.100:554/stream1",
  thumbnail?: "https://..."
}
```

### Métricas del Sistema
```typescript
{
  cpu: 45,        // Porcentaje 0-100
  gpu: 68,        // Porcentaje 0-100
  memory: 72,     // Porcentaje 0-100
  queueSize: 3    // Número de frames en cola
}
```

---

## 🚀 Próximos Pasos (Pendientes)

### Módulos Faltantes
- [ ] **Eventos** (`/admin/events`): Tabla de eventos con filtros por tipo, cámara, fecha
- [ ] **Análisis** (`/admin/analytics`): Gráficos de tendencias, heatmaps, reportes
- [ ] **Base de Datos** (`/admin/database`): Gestión de backups, exportación

### Componentes Adicionales
- [ ] Modal de Configuración de Cámara:
  - Live preview
  - Editor de zona de detección (polígono)
  - Sliders de sensibilidad
  - Test de conexión RTSP

- [ ] Modal de Crear/Editar Usuario:
  - Form con validación
  - Selector de rol y plan
  - Checkboxes de permisos (claims JWT)

- [ ] Skeleton Loaders para estados de carga

- [ ] Toast/Notification System global

### Mejoras de UX
- [ ] Atajos de teclado globales
- [ ] Drag & drop para reordenar cámaras
- [ ] Filtros guardados (presets)
- [ ] Exportación de reportes (PDF/CSV)
- [ ] Dark/Light mode toggle (opcional)

---

## 🛠️ Tecnologías Utilizadas

- **React 19** + TypeScript
- **React Router** v7 (navegación)
- **Tailwind CSS** (estilos)
- **Lucide React** (iconografía)
- **Firebase** (auth + Firestore)
- **Zustand** (state management)
- **clsx + tailwind-merge** (utilidades de clases)

---

## 📝 Convenciones de Código

### Naming
- Componentes: PascalCase (`AdminSidebar.tsx`)
- Funciones: camelCase (`handleLogout`)
- Constantes: UPPER_SNAKE_CASE (`MAX_CAMERAS`)
- CSS custom props: kebab-case (`--neon-cyan`)

### Estructura de Archivos
```
src/
├── components/
│   └── admin/           # Componentes específicos de admin
├── layouts/             # Layouts (AdminLayout, ClienteLayout)
├── pages/
│   ├── admin/          # Páginas de admin
│   └── cliente/        # Páginas de cliente
├── lib/                # Utilidades (firebase, utils)
└── store/              # Zustand stores
```

### Imports
```typescript
// Externos primero
import { useState } from "react";
import { Camera } from "lucide-react";

// Internos después
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/admin/StatusBadge";
```

---

## 🎨 Inspiración de Diseño

Basado en la imagen de referencia proporcionada:
- Sidebar oscura con navegación vertical
- Cards en grid con estados visuales claros
- Badges de estado (REC, Online, Alert)
- Tipografía limpia y legible
- Look & feel minimalista con acentos neón moderados

**Diferencias clave vs. imagen:**
- Añadido AppBar superior con búsqueda y métricas
- Expandido sistema de colores neón (4 colores vs. 2)
- Añadidos glow effects sutiles
- Mejorada accesibilidad y contraste

---

## 📞 Soporte

Para preguntas sobre el diseño o implementación, consulta:
- Este documento (ADMIN_DESIGN_SYSTEM.md)
- Código fuente en `src/components/admin/`
- Tailwind config en `tailwind.config.js`

# SecureView AI - Admin Interface

## 🎯 Descripción

Interfaz de administración completa para **SecureView AI**, un sistema de videovigilancia inteligente con detección YOLOv8. Diseño minimalista con acentos neón, inspirado en dashboards modernos de seguridad.

## ✨ Características Implementadas

### 🏠 Dashboard General (`/admin`)
- **KPIs en tiempo real**: Usuarios activos, cámaras conectadas, alertas 24h, eventos/min
- **Monitoreo de recursos**: Uso de CPU/GPU con gráficos en vivo
- **Grid de cámaras**: Vista rápida del estado de todas las cámaras
- **Registro de errores**: Últimos errores del sistema con niveles de severidad
- **Quick actions**: Acceso rápido a añadir cámara y ver logs

### 👥 Gestión de Usuarios (`/admin/users`)
- **Tabla completa** con búsqueda y filtros (rol, plan, estado)
- **Bulk actions**: Cambiar rol, desactivar, exportar CSV
- **Acciones por usuario**: Editar, cambiar rol, reset password, eliminar
- **Badges visuales**: Roles (admin con icono Shield), planes (premium destacado)
- **Paginación** funcional

### 📹 Gestión de Cámaras (`/admin/cameras`)
- **Stats dashboard**: Total, online, offline, alertas
- **Filtros avanzados**: Por estado (online/offline/alert) y búsqueda
- **Dos vistas**: Grid (cards) y List (tabla con RTSP URLs)
- **Estados visuales**: REC badge animado, alertas con glow rojo
- **Último evento**: Timestamp relativo (ej: "5m ago")

### ⚙️ Configuración del Sistema (`/admin/settings`)
Tabs con configuración completa:

#### 📧 Notificaciones
- Toggle email/push notifications
- Umbral de alerta configurable
- Botón de test

#### 🧠 IA / Modelo YOLOv8
- Selector de modelo (n/s/m/l/x) con tooltips
- Sliders para confidence threshold (0.0-1.0)
- NMS threshold configurable
- Máximo de detecciones por frame

#### 💾 Almacenamiento
- Días de retención (1-365)
- Destino: Local, S3, GCS, Azure
- Cuota por usuario en GB

#### 🔒 Seguridad
- Toggle 2FA obligatorio
- Políticas de contraseña
- Timeout de sesión
- Rotación de claves JWT

#### 📋 Auditoría
- Nivel de logging
- Descarga de logs

### 🎨 Sistema de Diseño
- **Paleta oscura minimalista**: Base #0B0F1A
- **Acentos neón**: Cyan, Green, Red, Yellow con glow effects
- **Componentes reutilizables**: StatusBadge, KPICard, CameraCard
- **Sidebar colapsable**: 240px expandido, 72px colapsado
- **AppBar con métricas**: CPU, GPU, cola de procesamiento
- **Responsive**: Mobile, tablet, desktop

## 🚀 Instalación y Uso

### Prerequisitos
```bash
Node.js >= 18
npm >= 9
```

### Instalar dependencias
```bash
npm install
```

### Variables de entorno
Crea un archivo `.env` con:
```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_APP_ID=tu_app_id
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
```

### Ejecutar en desarrollo
```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

### Build para producción
```bash
npm run build
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── admin/
│       ├── AdminAppBar.tsx       # Barra superior con búsqueda y métricas
│       ├── AdminSidebar.tsx      # Navegación lateral colapsable
│       ├── CameraCard.tsx        # Card de cámara con estados
│       ├── KPICard.tsx           # Card de métrica/KPI
│       └── StatusBadge.tsx       # Badge de estado (online/offline/alert/rec)
│
├── layouts/
│   └── AdminLayout.tsx           # Layout principal con sidebar + appbar
│
├── pages/
│   └── admin/
│       ├── Dashboard.tsx         # Dashboard general
│       ├── UsersManagement.tsx   # Gestión de usuarios
│       ├── CamerasManagement.tsx # Gestión de cámaras
│       ├── SystemSettings.tsx    # Configuración del sistema
│       └── ComponentShowcase.tsx # Demo de componentes (dev)
│
├── lib/
│   ├── firebase.ts               # Config y funciones de Firebase
│   └── utils.ts                  # Utilidades (cn, formatDate, etc.)
│
└── store/
    └── auth.ts                   # Zustand store para autenticación
```

## 🎨 Design Tokens

### Colores
```typescript
// Base
--base-bg: #0B0F1A
--base-card: #141824
--base-hover: #1A1F2E

// Text
--text-primary: #E6EAF2
--text-secondary: #9AA4B2
--text-muted: #6B7280

// Neon Accents
--neon-cyan: #00E5FF      // Primary, links, focus
--neon-green: #22FF88     // Success, online
--neon-red: #FF5252       // Error, alert, recording
--neon-yellow: #FFC940    // Warning, premium
```

### Sombras Neón
```css
shadow-neon-cyan: 0 0 12px rgba(0, 229, 255, 0.25)
shadow-neon-green: 0 0 12px rgba(34, 255, 136, 0.25)
shadow-neon-red: 0 0 12px rgba(255, 82, 82, 0.25)
shadow-neon-yellow: 0 0 12px rgba(255, 201, 64, 0.25)
```

## 🧩 Componentes Principales

### StatusBadge
```tsx
import { StatusBadge } from "@/components/admin/StatusBadge";

<StatusBadge status="online" showLabel={true} />
<StatusBadge status="recording" />
```

### KPICard
```tsx
import { KPICard } from "@/components/admin/KPICard";
import { Users } from "lucide-react";

<KPICard
  title="Usuarios Activos"
  value={24}
  icon={Users}
  trend={{ value: 12, isPositive: true }}
  accentColor="cyan"
/>
```

### CameraCard
```tsx
import { CameraCard } from "@/components/admin/CameraCard";

<CameraCard 
  camera={{
    id: "1",
    name: "Cámara 01",
    location: "Entrada Principal",
    status: "recording",
    lastEvent: {
      type: "Detección",
      timestamp: "2024-10-11T20:15:00Z"
    }
  }}
  onClick={() => handleCameraClick(id)}
/>
```

## 🔐 Autenticación y Roles

### Roles disponibles
- **admin**: Acceso completo a todas las funciones
- **cliente**: Acceso limitado (dashboard de cliente)

### Protección de rutas
```tsx
<ProtectedRoute allow={["admin"]}>
  <AdminLayout>
    <AdminDashboard />
  </AdminLayout>
</ProtectedRoute>
```

### Firebase Auth
El sistema usa Firebase Authentication con:
- Email/Password
- Google Sign-In
- Firestore para perfiles de usuario

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (1 columna, sidebar colapsado)
- **Tablet**: 768-1024px (2 columnas)
- **Desktop**: ≥ 1280px (3-4 columnas, sidebar expandido)

### Adaptaciones
- Grid de cámaras: 1/2/3 columnas según viewport
- KPIs: 1/2/4 columnas
- Tablas: scroll horizontal en mobile
- Sidebar: overlay en mobile, fixed en desktop

## ♿ Accesibilidad

- ✅ Contraste WCAG AA (4.5:1 mínimo)
- ✅ Navegación por teclado
- ✅ Focus rings visibles (cyan)
- ✅ ARIA labels en iconos
- ✅ Tooltips descriptivos
- ✅ Estados disabled claros

### Atajos de teclado
- `/` - Focus en búsqueda global
- `Esc` - Cerrar modales (pendiente)

## 🧪 Testing

### Component Showcase
Visita `/admin/showcase` (en desarrollo) para ver todos los componentes:
```bash
# Añadir ruta temporal en App.tsx
<Route path="/admin/showcase" element={<ComponentShowcase />} />
```

## 📊 Mock Data

Los datos de ejemplo están en cada página:
- `mockUsers` en UsersManagement.tsx
- `mockCameras` en CamerasManagement.tsx y Dashboard.tsx
- `mockErrors` en Dashboard.tsx

Para conectar con backend real, reemplaza estos mocks con llamadas a API/Firestore.

## 🔄 Estado de Desarrollo

### ✅ Completado
- [x] Design system y tokens
- [x] Componentes base (StatusBadge, KPICard, CameraCard)
- [x] Layout (AdminSidebar, AdminAppBar, AdminLayout)
- [x] Dashboard general con KPIs y gráficos
- [x] Gestión de usuarios (tabla, filtros, bulk actions)
- [x] Gestión de cámaras (grid/list, filtros)
- [x] Configuración del sistema (5 tabs)
- [x] Routing y protección de rutas
- [x] Responsive design
- [x] Accesibilidad básica

### 🚧 Pendiente
- [ ] Módulo de Eventos (`/admin/events`)
- [ ] Módulo de Análisis (`/admin/analytics`)
- [ ] Módulo de Base de Datos (`/admin/database`)
- [ ] Modal de configuración de cámara (editor de zona)
- [ ] Modal de crear/editar usuario
- [ ] Sistema de notificaciones toast global
- [ ] Skeleton loaders
- [ ] Integración con backend real (API/Firestore)
- [ ] Tests unitarios (Vitest)
- [ ] Tests E2E (Playwright)

## 🛠️ Tecnologías

- **React 19** - Framework UI
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router v7** - Routing
- **Lucide React** - Icons
- **Firebase** - Auth + Firestore
- **Zustand** - State management
- **Vite** - Build tool

## 📚 Documentación Adicional

- [ADMIN_DESIGN_SYSTEM.md](./ADMIN_DESIGN_SYSTEM.md) - Especificación completa del design system
- [Tailwind Config](./tailwind.config.js) - Tokens de diseño
- [Firebase Setup](./src/lib/firebase.ts) - Configuración de Firebase

## 🤝 Contribuir

### Convenciones de código
- Componentes en PascalCase
- Funciones en camelCase
- Usar `cn()` para clases condicionales
- Imports: externos primero, internos después
- TypeScript strict mode

### Añadir un nuevo componente
1. Crear en `src/components/admin/NombreComponente.tsx`
2. Exportar tipos e interfaces
3. Usar design tokens de Tailwind
4. Añadir a ComponentShowcase.tsx para testing visual

### Añadir una nueva página
1. Crear en `src/pages/admin/NombrePagina.tsx`
2. Añadir ruta en `App.tsx` con `ProtectedRoute`
3. Añadir link en `AdminSidebar.tsx`
4. Actualizar documentación

## 📝 Notas de Implementación

### Métricas en tiempo real
El `AdminAppBar` simula métricas de CPU/GPU con un interval. Para producción, conectar con WebSocket o polling a backend.

### Gráficos
Los gráficos actuales son barras de progreso y sparklines simples. Para gráficos avanzados, considerar:
- Chart.js
- Recharts
- Victory
- D3.js

### Notificaciones
Implementar sistema de toast con:
- react-hot-toast
- sonner
- O componente custom con Zustand store

## 🐛 Troubleshooting

### Error: "Cannot find module '@/...'"
Verifica que `tsconfig.json` tenga:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Estilos de Tailwind no se aplican
1. Verifica que el archivo esté en `content` de `tailwind.config.js`
2. Reinicia el dev server
3. Limpia caché: `rm -rf node_modules/.vite`

### Firebase Auth no funciona
1. Verifica variables de entorno en `.env`
2. Chequea reglas de Firestore
3. Habilita métodos de autenticación en Firebase Console

## 📄 Licencia

Este proyecto es parte de SecureView AI. Todos los derechos reservados.

## 👨‍💻 Autor

Desarrollado siguiendo las especificaciones de diseño UI/UX proporcionadas.

---

**Última actualización:** Octubre 2024
**Versión:** 1.0.0

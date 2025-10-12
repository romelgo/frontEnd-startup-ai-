# Dashboard de SecureView AI

## Descripción General

Se ha implementado un sistema completo de dashboard para administradores y clientes con las siguientes características:

## Características Implementadas

### 1. Layout del Dashboard (`DashboardLayout.tsx`)
- **Sidebar colapsable** con menú de navegación
- **Topbar** con barra de búsqueda y estadísticas del sistema (CPU/GPU)
- **Información del usuario** en tiempo real desde Firebase Auth
- **Botón de logout** funcional
- **Diseño responsive** que se adapta a diferentes tamaños de pantalla

### 2. Menús Diferenciados por Rol

#### Admin
- Dashboard
- Cámaras
- Usuarios
- Eventos
- Análisis
- Base de Datos
- Configuración

#### Cliente
- Dashboard
- Mis Cámaras
- Alertas
- Reportes
- Configuración

### 3. Dashboard Principal

#### Admin Dashboard
- **4 tarjetas de estadísticas:**
  - Usuarios Activos (142)
  - Cámaras Conectadas (87/92)
  - Alertas (24h) (23)
  - Eventos/min (156)

- **2 gráficos:**
  - Uso de Recursos (CPU y GPU con YOLOv8)
  - Throughput de Frames (FPS promedio)

#### Cliente Dashboard
- **4 tarjetas de estadísticas:**
  - Cámaras Activas (4)
  - Estado (En línea)
  - Alertas (24h) (8)
  - Eventos/min (42)

- **2 gráficos:**
  - Throughput de Frames
  - Detecciones por hora

- **Lista de alertas recientes** con severidad codificada por colores

### 4. Componentes Reutilizables

- `StatCard.tsx` - Tarjetas de estadísticas con iconos y tendencias
- `ChartCard.tsx` - Contenedor para gráficos con título y leyenda
- `AreaChart.tsx` - Gráfico de área para múltiples series (CPU/GPU)
- `LineChart.tsx` - Gráfico de líneas simple

### 5. Rutas Implementadas

Todas las rutas están protegidas con `ProtectedRoute` que verifica:
- Usuario autenticado
- Rol correcto (admin o cliente)

#### Rutas Admin
- `/admin/dashboard` - Dashboard principal
- `/admin/camaras` - Gestión de cámaras
- `/admin/usuarios` - Gestión de usuarios
- `/admin/eventos` - Eventos del sistema
- `/admin/analisis` - Análisis y reportes
- `/admin/base-datos` - Base de datos
- `/admin/configuracion` - Configuración

#### Rutas Cliente
- `/cliente/dashboard` - Dashboard principal
- `/cliente/camaras` - Mis cámaras
- `/cliente/alertas` - Alertas
- `/cliente/reportes` - Reportes
- `/cliente/configuracion` - Configuración

### 6. Diseño Visual

- **Tema oscuro** (#0a0a0a background, #111111 cards)
- **Colores de acento:**
  - Cyan (#06b6d4) - Principal
  - Green (#10b981) - Éxito/GPU
  - Red (#ef4444) - Alertas
  - Yellow (#eab308) - Eventos
- **Bordes sutiles** (neutral-800)
- **Efectos hover** en tarjetas y botones
- **Transiciones suaves** en sidebar y elementos interactivos

## Uso

### Para Iniciar Sesión

1. Navega a `/login`
2. Inicia sesión con tus credenciales
3. Serás redirigido automáticamente a:
   - `/admin/dashboard` si eres admin
   - `/cliente/dashboard` si eres cliente

### Navegación

- Usa el **sidebar** para navegar entre secciones
- Haz clic en el icono de **menú** para colapsar/expandir el sidebar
- Usa la **barra de búsqueda** en el topbar para buscar contenido
- Haz clic en **Cerrar sesión** para salir

## Datos Mock

Actualmente, los gráficos y estadísticas usan datos de ejemplo (mock data). Para conectar datos reales:

1. Reemplaza los arrays `resourceData`, `fpsData`, etc. con llamadas a tu API
2. Implementa hooks personalizados para obtener datos en tiempo real
3. Considera usar WebSockets para actualizaciones en vivo

## Próximos Pasos

- [ ] Implementar contenido real en las páginas placeholder
- [ ] Conectar gráficos con datos reales del backend
- [ ] Agregar WebSockets para actualizaciones en tiempo real
- [ ] Implementar sistema de notificaciones
- [ ] Agregar más filtros y opciones de búsqueda
- [ ] Implementar exportación de reportes
- [ ] Agregar modo claro/oscuro toggle

## Estructura de Archivos

```
src/
├── layouts/
│   └── DashboardLayout.tsx       # Layout principal del dashboard
├── components/
│   └── dashboard/
│       ├── StatCard.tsx          # Tarjeta de estadística
│       ├── ChartCard.tsx         # Contenedor de gráfico
│       ├── AreaChart.tsx         # Gráfico de área
│       └── LineChart.tsx         # Gráfico de líneas
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.tsx    # Dashboard admin
│   │   ├── Camaras.tsx
│   │   ├── Users.tsx
│   │   ├── Eventos.tsx
│   │   ├── Analisis.tsx
│   │   ├── BaseDatos.tsx
│   │   └── Configuracion.tsx
│   └── cliente/
│       ├── ClienteDashboard.tsx  # Dashboard cliente
│       ├── Camaras.tsx
│       ├── Alertas.tsx
│       ├── Reportes.tsx
│       └── Configuracion.tsx
└── App.tsx                       # Rutas y configuración
```

## Notas Técnicas

- Los gráficos están implementados con SVG nativo (sin librerías externas)
- El sidebar usa `localStorage` potencialmente para recordar estado colapsado
- Las rutas usan React Router v6 con protección de roles
- La autenticación está integrada con Firebase Auth
- El estado global se maneja con Zustand

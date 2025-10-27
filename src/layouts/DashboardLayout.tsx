import { type ReactNode, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Camera,
  Users,
  Bell,
  BarChart3,
  Database,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Video,
} from "lucide-react";
import { logoutFirebase } from "../lib/firebase";
import { useAuth } from "../store/auth";

type MenuItem = {
  icon: ReactNode;
  label: string;
  path: string;
};

type DashboardLayoutProps = {
  children: ReactNode;
  role: "admin" | "cliente";
};

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [unreadAlerts, setUnreadAlerts] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  // Poll for unread alerts count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL || "http://localhost:8000"}/api/clips/alerts/count`
        );
        if (response.ok) {
          const data = await response.json();
          setUnreadAlerts(data.count);
        }
      } catch (error) {
        console.error("Error fetching unread alerts:", error);
      }
    };

    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const adminMenuItems: MenuItem[] = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", path: "/admin/dashboard" },
    { icon: <Camera size={20} />, label: "Cámaras", path: "/admin/camaras" },
    { icon: <Users size={20} />, label: "Usuarios", path: "/admin/usuarios" },
    { icon: <Bell size={20} />, label: "Eventos", path: "/admin/eventos" },
    { icon: <BarChart3 size={20} />, label: "Análisis", path: "/admin/analisis" },
    { icon: <Database size={20} />, label: "Base de Datos", path: "/admin/base-datos" },
    { icon: <Settings size={20} />, label: "Configuración", path: "/admin/configuracion" },
  ];

  const clienteMenuItems: MenuItem[] = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", path: "/cliente/dashboard" },
    { icon: <Camera size={20} />, label: "Mis Cámaras", path: "/cliente/camaras" },
    { icon: <Bell size={20} />, label: "Alertas", path: "/cliente/alertas" },
    { icon: <Video size={20} />, label: "Clips", path: "/cliente/clips" },
    { icon: <BarChart3 size={20} />, label: "Reportes", path: "/cliente/reportes" },
    { icon: <Settings size={20} />, label: "Configuración", path: "/cliente/configuracion" },
  ];

  const menuItems = role === "admin" ? adminMenuItems : clienteMenuItems;

  const handleLogout = async () => {
    await logoutFirebase();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-[#0b0d1a] text-white">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-[#121e26] border-r border-neutral-800 transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-neutral-800">
          {sidebarOpen ? (
            <>
              <div className="flex items-center gap-2">
                <Camera className="text-cyan-400" size={24} />
                <span className="font-semibold">SecureView AI</span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 hover:bg-neutral-800 rounded"
              >
                <X size={20} />
              </button>
            </>
          ) : (
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-1 hover:bg-neutral-800 rounded mx-auto"
            >
              <Menu size={20} />
            </button>
          )}
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-400 border-l-2 border-cyan-400"
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {item.icon}
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-neutral-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white transition-colors"
          >
            <LogOut size={20} />
            {sidebarOpen && <span className="text-sm">Cerrar sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-[#121e26] border-b border-neutral-800 flex items-center justify-between px-6">
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
              <input
                type="text"
                placeholder="Buscar cámaras, usuarios, eventos..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500/50"
              />
            </div>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-4">
            {/* System Stats */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                <span className="text-neutral-400">CPU</span>
                <span className="font-semibold">34%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span className="text-neutral-400">GPU</span>
                <span className="font-semibold">67%</span>
              </div>
            </div>

            {/* Notifications Bell */}
            <Link
              to={role === "admin" ? "/admin/eventos" : "/cliente/alertas"}
              className="relative p-2 hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <Bell size={20} className="text-neutral-400" />
              {unreadAlerts > 0 && (
                <>
                  {/* Animated Badge */}
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {unreadAlerts > 99 ? "99+" : unreadAlerts}
                  </span>
                  {/* Pulsing Ring */}
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full animate-ping opacity-75"></span>
                </>
              )}
            </Link>

            {/* User Avatar */}
            <div className="flex items-center gap-2 pl-4 border-l border-neutral-800">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <Users size={16} className="text-cyan-400" />
              </div>
              <div className="text-sm">
                <div className="font-medium">
                  {user?.name || (role === "admin" ? "Admin" : "Cliente")}
                </div>
                <div className="text-xs text-neutral-500">
                  {user?.email || "usuario@example.com"}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

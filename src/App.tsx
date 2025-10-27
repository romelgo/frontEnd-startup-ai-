import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./store/auth";
import { useEffect } from "react";


import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";


import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/Users";
import AdminCamaras from "./pages/admin/Camaras";
import AdminEventos from "./pages/admin/Eventos";
import AdminAnalisis from "./pages/admin/Analisis";
import AdminBaseDatos from "./pages/admin/BaseDatos";
import AdminConfiguracion from "./pages/admin/Configuracion";

import ClienteDashboard from "./pages/cliente/ClienteDashboard";
import ClienteCamaras from "./pages/cliente/Camaras";
import ClienteAlertas from "./pages/cliente/Alertas";
import ClienteClips from "./pages/cliente/Clips";
import ClienteReportes from "./pages/cliente/Reportes";
import ClienteConfiguracion from "./pages/cliente/Configuracion";

import './App.css'
import type { JSX } from "react";

function ConditionalHeader() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/admin") || location.pathname.startsWith("/cliente");
  
  if (isDashboard) return null;
  return <Header />;
}

function ProtectedRoute({
  allow,
  children,
}: {
  allow: Array<"admin" | "cliente">;
  children: JSX.Element;
}) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-6">Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!allow.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const init = useAuth((s) => s.initFirebaseAuth);

  useEffect(() => {
    init(); // Suscribirse a Firebase Auth al montar
  }, [init]);

  return (
    <BrowserRouter>
      <ConditionalHeader />
      <Routes>
        {/* Landing */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboards protegidos */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={<Navigate to="/admin/dashboard" replace />}
        />
        <Route
          path="/cliente/dashboard"
          element={
            <ProtectedRoute allow={["cliente"]}>
              <ClienteDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cliente"
          element={<Navigate to="/cliente/dashboard" replace />}
        />
        <Route
          path="/admin/usuarios"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/camaras"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminCamaras />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/eventos"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminEventos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analisis"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminAnalisis />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/base-datos"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminBaseDatos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/configuracion"
          element={
            <ProtectedRoute allow={["admin"]}>
              <AdminConfiguracion />
            </ProtectedRoute>
          }
        />

        {/* Cliente Routes */}
        <Route
          path="/cliente/camaras"
          element={
            <ProtectedRoute allow={["cliente"]}>
              <ClienteCamaras />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cliente/alertas"
          element={
            <ProtectedRoute allow={["cliente"]}>
              <ClienteAlertas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cliente/clips"
          element={
            <ProtectedRoute allow={["cliente"]}>
              <ClienteClips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cliente/reportes"
          element={
            <ProtectedRoute allow={["cliente"]}>
              <ClienteReportes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cliente/configuracion"
          element={
            <ProtectedRoute allow={["cliente"]}>
              <ClienteConfiguracion />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
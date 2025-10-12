import { Link } from "react-router-dom";
import { useAuth } from "../store/auth";
import { logoutFirebase } from "../lib/firebase";

export default function Header() {
  const { user, loading } = useAuth();
  return (
    <header className="rounded-b-lg border-b border-sky-500 sticky top-0 bg-gray-800 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-2xl font-extrabold">SecureView <span className="bg-gradient-to-r from-pink-500 to-sky-500 bg-clip-text text-transparent text-2xl">AI</span></Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link to="/" className="px-3 py-1 rounded-sm hover:bg-neutral-800">Inicio</Link>
          <Link to="/#pricing" className="px-3 py-1 rounded-sm hover:bg-neutral-800">Precios</Link>
          <Link to="/#contact" className="px-3 py-1 rounded-sm hover:bg-neutral-800">Contacto</Link>
          <Link to="/#about" className="px-3 py-1 rounded-sm hover:bg-neutral-800">Acerca de</Link>

          {!loading && user && user.role === "admin" && (
            <>
              <Link to="/admin" className="px-3 py-1 rounded-xl hover:bg-neutral-800">Dashboard</Link>
            </>
          )}

          {!loading && user && user.role === "cliente" && (
            <Link to="/cliente" className="px-3 py-1 rounded-xl hover:bg-neutral-800">Mi panel</Link>
          )}

          {user ? (
            <button onClick={() => logoutFirebase()} className="px-3 py-1 rounded-xl bg-neutral-800 hover:bg-neutral-700">
              Salir
            </button>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 rounded-xl hover:bg-neutral-800">Iniciar sesión</Link>
              <Link to="/register" className="px-3 py-1 rounded-xl bg-white text-black hover:opacity-90">Registrarse</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

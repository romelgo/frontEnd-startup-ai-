import { useState, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { registerWithEmail, loginWithGoogle, saveUserProfile } from "../lib/firebase";


export default function Register() {
  const location = useLocation();
  const selectedPlan = useMemo(() => {
    const q = new URLSearchParams(location.search);
    return q.get("plan") ?? "Free";
  }, [location.search]);

  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setErr(null);
    try {
      const cred = await registerWithEmail(name, email, pass);
      // perfil por defecto:
      await saveUserProfile(cred.user.uid, {
        name, email, plan: selectedPlan, role: "cliente", createdAt: new Date()
      });
      nav("/cliente");
    } catch (e: any) { setErr(e.message ?? "Error al registrarse."); }
    finally { setLoading(false); }
  }

  async function handleGoogle() {
    setLoading(true); setErr(null);
    try {
      const cred = await loginWithGoogle();
      // Si es nuevo, mergeará; si existe, solo actualiza plan si viene por link:
      await saveUserProfile(cred.user.uid, {
        name: cred.user.displayName ?? name ?? "",
        email: cred.user.email,
        plan: selectedPlan,
        role: "cliente",
        createdAt: new Date()
      });
      nav("/cliente");
    } catch (e: any) { setErr(e.message ?? "Error con Google."); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen grid place-items-center">
      <div className="w-full max-w-sm p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
        <h1 className="text-lg font-semibold mb-4">Crear cuenta</h1>
        <p className="text-xs opacity-70 mb-4">
          Plan seleccionado: <b>{selectedPlan}</b>
        </p>
        <button
          onClick={handleGoogle}
          className="w-full py-2 rounded-xl bg-white text-black hover:opacity-90"
          disabled={loading}
        >
          {loading ? "Cargando..." : "Continuar con Google"}
        </button>

        <div className="my-4 text-center text-xs opacity-60">o con correo</div>

        <form onSubmit={handleRegister} className="space-y-3">
          <input
            className="w-full bg-neutral-800 rounded-xl px-3 py-2 outline-none"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="w-full bg-neutral-800 rounded-xl px-3 py-2 outline-none"
            placeholder="Correo"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full bg-neutral-800 rounded-xl px-3 py-2 outline-none"
            placeholder="Contraseña"
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700"
            disabled={loading}
          >
            Crear cuenta
          </button>
        </form>

        <p className="text-xs opacity-70 mt-3">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

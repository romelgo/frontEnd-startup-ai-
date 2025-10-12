// src/pages/Home.tsx
import { Link } from "react-router-dom";
import Pricing from "../components/Pricing";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 pt-12 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
              Seguridad inteligente para tus espacios
            </h1>
            <p className="mt-3 opacity-80">
              Detecta personas en tiempo real, recibe alertas y visualiza tus cámaras desde cualquier lugar.
              Configuración sencilla, interfaz minimalista y rendimiento óptimo.
            </p>
            <div className="mt-5 flex gap-3">
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-white text-black hover:opacity-90"
              >
                Probar gratis
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl border border-neutral-700 hover:bg-neutral-900"
              >
                Ya tengo cuenta
              </Link>
            </div>
            <ul className="mt-6 text-sm space-y-2 opacity-90">
              <li>• Detección en tiempo real con IA (YOLOv8).</li>
              <li>• Alertas instantáneas y registro de eventos.</li>
              <li>• Panel para clientes y panel para administrador.</li>
            </ul>
          </div>

          {/* VIDEO PROMO / DEMO */}
          <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900">
            {/* Usa un video local en public/ o un link. Por ahora, placeholder. */}
            <video
              src=""
              controls
              className="w-full h-full"
              poster="https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?q=80&w=1600&auto=format&fit=crop"
            >
              Tu navegador no soporta el video.
            </video>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-xl font-semibold mb-4">¿Por qué SecureView AI?</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { t: "Instalación rápida", d: "En minutos tienes tu dashboard funcionando." },
            { t: "IA en vivo", d: "Detección y seguimiento de personas en tiempo real." },
            { t: "Alertas útiles", d: "Notificaciones solo cuando importa, sin ruido." },
          ].map((b, i) => (
            <div key={i} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800">
              <h3 className="font-medium">{b.t}</h3>
              <p className="opacity-80 text-sm mt-1">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
      {/* PLANES */}
      <Pricing />   
    </div>
  );
}

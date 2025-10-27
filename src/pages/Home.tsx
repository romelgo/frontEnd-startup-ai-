// src/pages/Home.tsx
import { Link } from "react-router-dom";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern/Noise */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />
      
      <div className="relative">
        {/* HERO */}
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
               Transforma tus cámaras en un sistema inteligente
              </h1>
              <p className="mt-3 text-gray-300">
                Detecta personas en tiempo real, recibe alertas y visualiza tus cámaras desde cualquier lugar.
                Configuración sencilla, interfaz minimalista y rendimiento óptimo.
              </p>
              <div className="mt-5 flex gap-3">
                <Link
                  to="/register"
                  className="px-5 py-2.5 rounded-xl bg-white text-black font-medium hover:opacity-90 transition-opacity"
                >
                  Probar gratis
                </Link>
                <Link
                  to="/login"
                  className="px-5 py-2.5 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  Ya tengo cuenta
                </Link>
              </div>
              <ul className="mt-6 text-sm space-y-2 text-gray-300">
                <li>• Detección en tiempo real con IA (YOLOv8).</li>
                <li>• Alertas instantáneas y registro de eventos.</li>
                <li>• Panel para clientes y panel para administrador.</li>
              </ul>
            </div>

            {/* VIDEO PROMO / DEMO */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl">
              <iframe
                  src="https://www.youtube.com/embed/Y3C8GYgF8sw?autoplay=1&loop=1&playlist=Y3C8GYgF8sw"
                  title="SecureView AI transforma tus cámaras en un sistema inteligente"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full aspect-video" 
                >
                </iframe>
            </div>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <h2 className="text-xl font-semibold mb-6 text-center">¿Por qué SecureView AI?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "Instalación rápida", d: "En minutos tienes tu dashboard funcionando." },
              { t: "IA en vivo", d: "Detección y seguimiento de personas en tiempo real." },
              { t: "Alertas útiles", d: "Notificaciones solo cuando importa, sin ruido." },
            ].map((b, i) => (
              <div 
                key={i} 
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <h3 className="font-semibold text-lg mb-2">{b.t}</h3>
                <p className="text-gray-400 text-sm">{b.d}</p>
              </div>
            ))}
          </div>
        </section>
        
        {/* PLANES */}
        <Pricing />
        
        {/* FOOTER */}
        <Footer />
      </div>
    </div>
  );
}

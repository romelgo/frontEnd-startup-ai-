// src/components/Pricing.tsx
import { Link } from "react-router-dom";

type Plan = {
  name: string;
  price: string;           // "S/ 200"
  period?: string;         // "/mes"
  highlight?: boolean;     // resalta plan
  features: string[];
  note?: string;
  slug: string;            // para armar el link /register?plan=...
};

const PLANS: Plan[] = [
  {
    name: "Basic",
    price: "$0",
    period: "",
    features: [
      "1 cámara conectada",
      "Detección de personas en tiempo real",
      "Alertas por correo",
      "Historial de eventos 7 días",
      "Soporte por correo (24-48h)",
    ],
    slug: "free",
  },
  {
    name: "Pro+",
    price: "S/ 50",
    period: "/mes",
    highlight: true,
    features: [
      "3 cámaras conectadas",
      "Detección + zonas de interés (ROI)",
      "Alertas por correo y WhatsApp",
      "Historial de eventos 30 días",
      "Panel multiusuario (2 usuarios)",
      "Soporte prioritario (mismo día)",
    ],
    slug: "pro-plus",
    note: "Recomendado",
  },
  {
    name: "Ultra",
    price: "S/ 100",
    period: "/mes",
    features: [
      "Cámaras ilimitadas*",
      "Detección avanzada (personas/vehículos)",
      "Alertas multicanal (correo, WhatsApp, Telegram)",
      "Historial de eventos 90 días",
      "Panel multiusuario (ilimitado)",
      "SLA empresarial",
    ],
    slug: "ultra",
    note: "*Sujeto a capacidad del equipo/red",
  },
];

export default function Pricing() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/20 to-pink-900/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
      
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Planes de pago
          </h2>
          <p className="text-lg text-gray-300">
            Elige el plan que mejor se ajuste a tu operación
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="relative group"
            >
              {/* Glassmorphic Card */}
              <div className="relative p-6 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                {/* Popular Badge */}
                {plan.note && plan.note === "Recomendado" && (
                  <div className="absolute -top-3 right-6">
                    <span className="px-4 py-1 rounded-full bg-purple-500 text-white text-xs font-medium">
                      Popular
                    </span>
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="text-2xl font-semibold mb-3">{plan.name}</h3>
                
                {/* Description */}
                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">
                  {plan.name === "Free" && "Para uso personal y exploración de la tecnología de IA."}
                  {plan.name === "Pro+" && "Perfecto para profesionales y pequeñas empresas que necesitan integración significativa de IA."}
                  {plan.name === "Ultra" && "Perfecto para grandes empresas u organizaciones que requieren soporte especializado."}
                </p>

                {/* Price */}
                <div className="mb-6">
                  {plan.price ? (
                    <div className="flex items-start">
                      <span className="text-purple-400 text-2xl font-bold mr-1">S/</span>
                      <span className="text-5xl font-bold">{plan.price.replace('S/ ', '')}</span>
                    </div>
                  ) : (
                    <div className="h-[60px] flex items-center">
                      <span className="text-2xl font-semibold text-gray-300">Contáctanos</span>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  to={`/register?plan=${encodeURIComponent(plan.slug)}`}
                  className={`w-full py-3 px-6 rounded-xl font-medium text-center transition-all duration-300 mb-6 ${
                    plan.highlight
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                      : plan.name === "Ultra"
                      ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {plan.name === "Ultra" ? "Contactar ventas" : "Comenzar"}
                </Link>

                {/* Features */}
                <ul className="space-y-3 flex-grow">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.highlight ? "bg-purple-500/20" : "bg-emerald-500/20"
                      }`}>
                        <svg className={`w-3 h-3 ${
                          plan.highlight ? "text-purple-400" : "text-emerald-400"
                        }`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

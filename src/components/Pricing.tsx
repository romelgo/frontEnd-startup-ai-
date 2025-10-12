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
    name: "Free",
    price: "S/ 0",
    period: "/mes",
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
    price: "S/ 100",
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
    price: "S/ 200",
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
    <section className="max-w-6xl mx-auto px-4 pb-16">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Planes de pago</h2>
        <p className="opacity-80 text-sm mt-1">
          Elige el plan que mejor se ajuste a tu operación. Puedes cambiar de plan en cualquier momento.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`p-5 rounded-2xl border ${
              plan.highlight
                ? "border-neutral-700 bg-neutral-900/80"
                : "border-neutral-800 bg-neutral-900"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-medium">{plan.name}</h3>
              {plan.note && (
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-800 border border-neutral-700">
                  {plan.note}
                </span>
              )}
            </div>

            <div className="flex items-end gap-1">
              <span className="text-3xl font-semibold">{plan.price}</span>
              <span className="opacity-70 mb-1">{plan.period ?? ""}</span>
            </div>

            <ul className="mt-4 space-y-2 text-sm">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-0.5">✓</span>
                  <span className="opacity-90">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              to={`/register?plan=${encodeURIComponent(plan.slug)}`}
              className={`mt-5 inline-block w-full text-center px-4 py-2 rounded-xl ${
                plan.highlight
                  ? "bg-white text-black hover:opacity-90"
                  : "border border-neutral-700 hover:bg-neutral-800"
              }`}
            >
              Elegir {plan.name}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

import { type ReactNode } from "react";

type ChartCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  legend?: { label: string; color: string }[];
};

export default function ChartCard({ title, subtitle, children, legend }: ChartCardProps) {
  return (
    <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm text-neutral-500">{subtitle}</p>
        </div>
        {legend && (
          <div className="flex gap-4">
            {legend.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                <span className="text-xs text-neutral-400">{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="h-64">
        {children}
      </div>
    </div>
  );
}

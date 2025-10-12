import { type ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  iconBg: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  trend,
}: StatCardProps) {
  return (
    <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-neutral-400 mb-1">{title}</p>
          <h3 className="text-3xl font-semibold">{value}</h3>
          {subtitle && (
            <p className="text-sm text-neutral-500 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${iconBg}`}>
          {icon}
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-sm">
          {trend.isPositive ? (
            <>
              <TrendingUp size={16} className="text-green-400" />
              <span className="text-green-400">{trend.value}</span>
            </>
          ) : (
            <>
              <TrendingDown size={16} className="text-red-400" />
              <span className="text-red-400">{trend.value}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}

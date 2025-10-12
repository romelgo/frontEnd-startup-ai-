type DataPoint = {
  time: string;
  cpu: number;
  gpu: number;
};

type AreaChartProps = {
  data: DataPoint[];
};

export default function AreaChart({ data }: AreaChartProps) {
  const maxValue = 100;
  const width = 100;
  const height = 100;

  // Generate SVG path for CPU
  const cpuPath = data
    .map((point, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (point.cpu / maxValue) * height;
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(" ");

  // Generate SVG path for GPU
  const gpuPath = data
    .map((point, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (point.gpu / maxValue) * height;
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(" ");

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((value) => (
          <line
            key={value}
            x1="0"
            y1={height - (value / maxValue) * height}
            x2={width}
            y2={height - (value / maxValue) * height}
            stroke="#262626"
            strokeWidth="0.5"
          />
        ))}

        {/* GPU Area (background) */}
        <path
          d={`${gpuPath} L ${width} ${height} L 0 ${height} Z`}
          fill="url(#gpuGradient)"
          opacity="0.6"
        />

        {/* CPU Area (foreground) */}
        <path
          d={`${cpuPath} L ${width} ${height} L 0 ${height} Z`}
          fill="url(#cpuGradient)"
          opacity="0.8"
        />

        {/* GPU Line */}
        <path
          d={gpuPath}
          fill="none"
          stroke="#10b981"
          strokeWidth="2"
        />

        {/* CPU Line */}
        <path
          d={cpuPath}
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gpuGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-neutral-600 -ml-8">
        <span>100</span>
        <span>75</span>
        <span>50</span>
        <span>25</span>
        <span>0</span>
      </div>

      {/* X-axis labels */}
      <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-neutral-600 mt-2">
        {data.filter((_, i) => i % Math.floor(data.length / 5) === 0).map((point, i) => (
          <span key={i}>{point.time}</span>
        ))}
      </div>
    </div>
  );
}

type DataPoint = {
  time: string;
  value: number;
};

type LineChartProps = {
  data: DataPoint[];
  color?: string;
};

export default function LineChart({ data, color = "#06b6d4" }: LineChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));
  const width = 100;
  const height = 100;

  // Generate SVG path
  const path = data
    .map((point, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (point.value / maxValue) * height;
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
            y1={(value / 100) * height}
            x2={width}
            y2={(value / 100) * height}
            stroke="#262626"
            strokeWidth="0.5"
          />
        ))}

        {/* Line */}
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((point, i) => {
          const x = (i / (data.length - 1)) * width;
          const y = height - (point.value / maxValue) * height;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="1.5"
              fill={color}
              className="drop-shadow-lg"
            />
          );
        })}
      </svg>

      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-neutral-600 -ml-8">
        <span>{maxValue}</span>
        <span>{Math.round(maxValue * 0.75)}</span>
        <span>{Math.round(maxValue * 0.5)}</span>
        <span>{Math.round(maxValue * 0.25)}</span>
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

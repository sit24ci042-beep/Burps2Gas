import { useMemo } from "react";

interface GasGaugeProps {
  value: number;
  max?: number;
}

const GasGauge = ({ value, max = 1000 }: GasGaugeProps) => {
  const clampedValue = Math.min(value, max);
  const percentage = clampedValue / max;

  const { color, label } = useMemo(() => {
    if (value <= 200) return { color: "hsl(var(--safe))", label: "Safe" };
    if (value <= 400) return { color: "hsl(var(--warning))", label: "Warning" };
    return { color: "hsl(var(--danger))", label: "Danger" };
  }, [value]);

  // SVG arc for semicircle gauge (180 degrees)
  const radius = 80;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 200 120" className="w-full max-w-[280px]">
        {/* Track */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="hsl(var(--gauge-track))"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-700 ease-out"
          style={{
            filter: `drop-shadow(0 0 8px ${color})`,
          }}
        />
        {/* Center value */}
        <text
          x="100"
          y="85"
          textAnchor="middle"
          className="text-3xl font-bold"
          fill={color}
          style={{ fontSize: "28px", fontFamily: "monospace" }}
        >
          {value}
        </text>
        <text
          x="100"
          y="105"
          textAnchor="middle"
          fill="hsl(var(--muted-foreground))"
          style={{ fontSize: "11px" }}
        >
          PPM
        </text>
        {/* Scale labels */}
        <text x="15" y="115" fill="hsl(var(--muted-foreground))" style={{ fontSize: "9px" }}>0</text>
        <text x="170" y="115" fill="hsl(var(--muted-foreground))" style={{ fontSize: "9px" }}>{max}</text>
      </svg>
      <span
        className="text-sm font-semibold px-3 py-1 rounded-full transition-colors duration-500"
        style={{ backgroundColor: color, color: "hsl(var(--background))" }}
      >
        {label}
      </span>
    </div>
  );
};

export default GasGauge;

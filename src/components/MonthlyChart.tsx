import { TrendingUp, Award, Calendar, ChevronRight } from 'lucide-react';
import { MonthlyData } from '../types';

interface MonthlyChartProps {
  data: MonthlyData[];
  onMonthClick?: (month: MonthlyData) => void;
  selectedMonthId?: string;
}

export default function MonthlyChart({ data, onMonthClick, selectedMonthId }: MonthlyChartProps) {
  // SVG proportions
  const svgWidth = 600;
  const svgHeight = 240;
  const paddingLeft = 50;
  const paddingRight = 50;
  const paddingTop = 40;
  const paddingBottom = 40;

  // Find max and min values for dynamic scale
  const completedCounts = data.map((d) => d.completedUsers);
  const maxVal = Math.max(...completedCounts, 100);
  const minVal = Math.min(...completedCounts, 0);
  
  // Scale factor: leave some margin at the top
  const yMaxScale = maxVal * 1.15;

  // Calculate coordinates
  const points = data.map((item, index) => {
    const x = paddingLeft + (index / Math.max(1, data.length - 1)) * (svgWidth - paddingLeft - paddingRight);
    // Inverse coordinate system mapping (0 is top)
    const ratio = item.completedUsers / yMaxScale;
    const y = svgHeight - paddingBottom - ratio * (svgHeight - paddingTop - paddingBottom);
    return {
      ...item,
      x,
      y,
      isMax: item.completedUsers === maxVal,
    };
  });

  // Build the SVG path string
  let linePath = '';
  if (points.length > 0) {
    linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      linePath += ` L ${points[i].x} ${points[i].y}`;
    }
  }

  // Build the secondary closed path for gradient fill beneath the line
  let areaPath = '';
  if (points.length > 0) {
    areaPath = `${linePath} L ${points[points.length - 1].x} ${svgHeight - paddingBottom} L ${points[0].x} ${svgHeight - paddingBottom} Z`;
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-zinc-200/80 shadow-xs flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 tracking-tight flex items-center gap-2">
            Crecimiento Mensual Personas con al menos 1 curso completado
          </h2>
          <p className="text-xs text-zinc-500 mt-1 font-sans">
            Evolución histórica - Seguimiento Estratégico Meta 2026
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase bg-zinc-100 text-zinc-700 px-3 py-1.5 rounded-md border border-zinc-200 font-sans">
            Análisis Mensual
          </span>
        </div>
      </div>

      {/* SVG Canvas with aspect-ratio for responsiveness */}
      <div className="relative w-full overflow-hidden flex-1 min-h-[220px]">
        <svg 
          viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
          className="w-full h-full overflow-visible"
        >
          {/* Gradients */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4153c3" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#4153c3" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7183f5" />
              <stop offset="50%" stopColor="#5d6fed" />
              <stop offset="100%" stopColor="#4153c3" />
            </linearGradient>
          </defs>

          {/* Grid lines (horizontal) */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
            const h = svgHeight - paddingBottom - ratio * (svgHeight - paddingTop - paddingBottom);
            const gridVal = Math.round(ratio * yMaxScale);
            return (
              <g key={idx} className="opacity-40">
                <line 
                  x1={paddingLeft - 10} 
                  y1={h} 
                  x2={svgWidth - paddingRight + 10} 
                  y2={h} 
                  stroke="#e2e8f0" 
                  strokeDasharray="4,4" 
                />
                <text 
                  x={paddingLeft - 15} 
                  y={h + 4} 
                  textAnchor="end" 
                  className="fill-zinc-400 text-[10px] font-mono"
                >
                  {gridVal}
                </text>
              </g>
            );
          })}

          {/* Dotted lines dropping from each point */}
          {points.map((p, i) => (
            <line
              key={`dotline-${i}`}
              x1={p.x}
              y1={p.y}
              x2={p.x}
              y2={svgHeight - paddingBottom}
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="2,2"
              className="opacity-70"
            />
          ))}

          {/* Shaded Area under path */}
          {areaPath && (
            <path 
              d={areaPath} 
              fill="url(#chartGradient)" 
              className="transition-all duration-500 ease-in-out" 
            />
          )}

          {/* Main Chart Line */}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500 ease-in-out"
            />
          )}

          {/* Points, Tooltips & Click Targets */}
          {points.map((p, i) => {
            const isSelected = selectedMonthId === p.id;
            
            return (
              <g 
                key={p.id} 
                onClick={() => onMonthClick && onMonthClick(p)}
                className="group/pt cursor-pointer focus:outline-none"
              >
                {/* Visual Circle Marker (animated hover radius) */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSelected ? "7" : "5"}
                  fill={p.isMax ? "#03bc7c" : "#ffffff"}
                  stroke={p.isMax ? "#ffffff" : "#4153c3"}
                  strokeWidth={isSelected ? "3" : "2"}
                  className="transition-all duration-300 drop-shadow-sm group-hover/pt:r-7 group-hover/pt:stroke-emerald-500"
                />

                {/* Numeric value labels wrapped inside simulated boxes */}
                {/* SVG Rect backdrops for indicators */}
                <rect
                  x={p.x - 20}
                  y={p.y - 28}
                  width="40"
                  height="18"
                  rx="4"
                  fill={p.isMax ? "#03bc7c" : "#eaeefb"}
                  stroke={p.isMax ? "#029f69" : "#d9e2f8"}
                  strokeWidth="1"
                  className="transition-all duration-300 drop-shadow-2xs"
                />
                <text
                  x={p.x}
                  y={p.y - 15}
                  textAnchor="middle"
                  className={`text-[9.5px] font-mono font-bold ${
                    p.isMax ? 'fill-white' : 'fill-zinc-700'
                  }`}
                >
                  {p.completedUsers}
                </text>

                {/* X-axis Month Label */}
                <text
                  x={p.x}
                  y={svgHeight - 15}
                  textAnchor="middle"
                  className={`text-[10px] font-sans transition-all duration-300 ${
                    i === points.length - 1 
                      ? 'fill-[#4153c3] font-bold' 
                      : isSelected 
                        ? 'fill-zinc-800 font-semibold' 
                        : 'fill-zinc-400 font-medium'
                  }`}
                >
                  {p.month.slice(0, 3).toUpperCase()}
                </text>

                {/* Large Invisible hover touch point target */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="18"
                  fill="transparent"
                  className="cursor-pointer"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Legend details */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-zinc-100 mt-4 text-center">
        {points.map((p) => {
          const isSelected = selectedMonthId === p.id;
          return (
            <button
              key={p.id}
              onClick={() => onMonthClick && onMonthClick(p)}
              className={`p-2 rounded-lg border transition-all text-left ${
                isSelected 
                  ? 'bg-blue-50/70 border-blue-200' 
                  : 'bg-zinc-50/50 border-transparent hover:bg-zinc-50'
              }`}
            >
              <span className="block text-[11px] text-zinc-400 font-medium font-mono uppercase tracking-wider">
                {p.month}
              </span>
              <span className="block text-sm font-bold text-zinc-800 font-sans mt-0.5">
                {p.completedUsers} <span className="text-[10px] font-normal text-zinc-400">usuarios</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

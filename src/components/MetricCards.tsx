import { TrendingUp, Users, CheckSquare, Globe, Edit3, ArrowRight } from 'lucide-react';
import { PlatformMetrics } from '../types';
import { formatNum } from '../utils';

interface MetricCardsProps {
  metrics: PlatformMetrics;
  onEditMetricsClick: () => void;
}

export default function MetricCards({ metrics, onEditMetricsClick }: MetricCardsProps) {
  const { metaGoal, metaAchieved, totalRegistered, totalInternal, totalExternal } = metrics;
  
  // Calculate percentage progress Safely
  const progressPercent = Math.min(
    100,
    parseFloat(((metaAchieved / (metaGoal || 1)) * 100).toFixed(2))
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* CARD 1: META TRACKER PROGRESS (Green/Teal Radiant Gradient) */}
      <div 
        id="meta-card"
        className="relative overflow-hidden bg-gradient-to-br from-[#009e66] via-[#008052] to-[#016441] text-white rounded-xl p-5 shadow-sm border border-[#007048] flex flex-col justify-between group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
      >
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs font-semibold tracking-wider text-emerald-100 uppercase opacity-90">
            META 2026
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-300" />
            <button
              onClick={onEditMetricsClick}
              className="p-1 hover:bg-white/10 rounded text-emerald-100 transition-colors cursor-pointer"
              title="Ajustar todas las métricas"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="my-3">
          <div className="text-3xl font-bold tracking-tight text-white mb-1 font-sans">
            {formatNum(metaAchieved)}
            <span className="text-emerald-100/60 font-medium text-lg mx-1.5">/</span>
            <span className="text-emerald-200 text-xl font-medium">{formatNum(metaGoal)}</span>
          </div>
          <p className="text-xs text-emerald-100/80 leading-relaxed font-sans line-clamp-2 pr-4">
            Personas con al menos 1 curso completado
          </p>
        </div>

        <div className="mt-4">
          <div className="w-full bg-emerald-950/40 rounded-full h-2 overflow-hidden mb-2">
            <div 
              className="bg-[#09dc90] h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-xs font-mono font-bold text-emerald-200">
              {progressPercent}% Progress
            </span>
            <span className="text-[10px] font-bold tracking-wider bg-emerald-900/40 backdrop-blur-xs text-white border border-emerald-300/20 px-2 py-0.5 rounded-full uppercase">
              En Progreso
            </span>
          </div>
        </div>
      </div>

      {/* CARD 2: TOTAL REGISTRADOS */}
      <div 
        id="metric-card-registered"
        className="bg-white rounded-xl p-5 border border-zinc-200/80 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group min-h-[160px]"
      >
        <div className="flex justify-between items-start gap-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 leading-tight">
            TOTAL DE USUARIOS REGISTRADOS EN LA PLATAFORMA
          </div>
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100 transition-colors shrink-0">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between">
          <div className="text-4xl sm:text-5xl font-extrabold text-zinc-900 font-sans tracking-tight leading-none">
            {formatNum(totalRegistered)}
          </div>
          <button 
            onClick={onEditMetricsClick}
            className="text-xs text-zinc-400 hover:text-blue-600 p-1.5 hover:bg-zinc-100 rounded transition-colors self-end"
            title="Editar métrica"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CARD 3: USUARIOS INTERNOS */}
      <div 
        id="metric-card-internal"
        className="bg-white rounded-xl p-5 border border-zinc-200/80 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group min-h-[160px]"
      >
        <div className="flex justify-between items-start gap-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 leading-tight">
            TOTAL DE USUARIOS INTERNOS CON AL MENOS 1 CURSO COMPLETADO
          </div>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-100 transition-colors shrink-0">
            <CheckSquare className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between">
          <div className="text-4xl sm:text-5xl font-extrabold text-zinc-900 font-sans tracking-tight leading-none">
            {formatNum(totalInternal)}
          </div>
          <button 
            onClick={onEditMetricsClick}
            className="text-xs text-zinc-400 hover:text-emerald-600 p-1.5 hover:bg-zinc-100 rounded transition-colors self-end"
            title="Editar métrica"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* CARD 4: USUARIOS EXTERNOS */}
      <div 
        id="metric-card-external"
        className="bg-white rounded-xl p-5 border border-zinc-200/80 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group min-h-[160px]"
      >
        <div className="flex justify-between items-start gap-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 leading-tight">
            TOTAL DE USUARIOS EXTERNOS CON AL MENOS 1 CURSO COMPLETADO
          </div>
          <div className="p-2 bg-[#f0ecfe] text-[#7183f5] rounded-lg group-hover:bg-[#e4defl] transition-colors shrink-0">
            <Globe className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-5 flex items-baseline justify-between">
          <div className="text-4xl sm:text-5xl font-extrabold text-zinc-900 font-sans tracking-tight leading-none">
            {formatNum(totalExternal)}
          </div>
          <button 
            onClick={onEditMetricsClick}
            className="text-xs text-zinc-400 hover:text-[#7183f5] p-1.5 hover:bg-zinc-100 rounded transition-colors self-end"
            title="Editar métrica"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

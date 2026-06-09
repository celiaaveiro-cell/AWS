import { CheckCircle2, Lightbulb, Edit3, Check, X } from 'lucide-react';
import { useState } from 'react';
import { ExecutiveSummary } from '../types';

interface ExecutiveSummaryPanelProps {
  summary: ExecutiveSummary;
  onSaveSummary: (newSummary: ExecutiveSummary) => void;
}

export default function ExecutiveSummaryPanel({
  summary,
  onSaveSummary,
}: ExecutiveSummaryPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [perfText, setPerfText] = useState(summary.performanceText);
  const [insightText, setInsightText] = useState(summary.insightKeyText);

  const handleSubmit = () => {
    onSaveSummary({
      performanceText: perfText,
      insightKeyText: insightText,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setPerfText(summary.performanceText);
    setInsightText(summary.insightKeyText);
    setIsEditing(false);
  };

  return (
    <div className="bg-[#f6f5f1] rounded-xl p-6 border border-zinc-200/80 flex flex-col justify-between h-full relative group">
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-zinc-900 font-sans tracking-tight">
            Executive Summary
          </h2>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 hover:bg-zinc-200 rounded text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer"
              title="Editar análisis"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                Rendimiento (Checkbox Verde)
              </label>
              <textarea
                value={perfText}
                onChange={(e) => setPerfText(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500"
                rows={3}
                placeholder="Rendimiento del periodo..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                Insight Clave (Foco Azul)
              </label>
              <textarea
                value={insightText}
                onChange={(e) => setInsightText(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500"
                rows={4}
                placeholder="Revelación analítica..."
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={handleCancel}
                className="inline-flex items-center gap-1 bg-zinc-200 hover:bg-zinc-300 text-zinc-700 text-xs px-2.5 py-1.5 rounded transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancelar</span>
              </button>
              <button
                onClick={handleSubmit}
                className="inline-flex items-center gap-1 bg-[#006c44] hover:bg-[#005232] text-white text-xs px-2.5 py-1.5 rounded transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Guardar</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* ITEM 1: RENDIMIENTO */}
            <div className="flex gap-3 items-start">
              <div className="mt-0.5 p-1 text-emerald-600 bg-white rounded-full border border-emerald-100 shadow-3xs shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest mb-1">
                  Rendimiento
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                  {summary.performanceText}
                </p>
              </div>
            </div>

            {/* ITEM 2: INSIGHT CLAVE */}
            <div className="flex gap-3 items-start">
              <div className="mt-0.5 p-1 text-blue-600 bg-white rounded-full border border-blue-100 shadow-3xs shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest mb-1">
                  Insight Clave
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                  {summary.insightKeyText}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

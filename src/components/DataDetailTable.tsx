import { Edit2, Save, Trash2, RotateCcw, AlertCircle, Plus, Sparkles } from 'lucide-react';
import React, { useState, FormEvent } from 'react';
import { MonthlyData } from '../types';
import { calculateVariations, formatNum } from '../utils';

interface DataDetailTableProps {
  data: MonthlyData[];
  onUpdateData: (newData: MonthlyData[]) => void;
  onResetData: () => void;
}

export default function DataDetailTable({ data, onUpdateData, onResetData }: DataDetailTableProps) {
  // Variations computed live based on dataset
  const rows = calculateVariations(data);

  // States for line edits
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMonthName, setEditMonthName] = useState('');
  const [editCompletedCount, setEditCompletedCount] = useState<number>(0);

  // States for adding a new month row
  const [isAdding, setIsAdding] = useState(false);
  const [newMonthName, setNewMonthName] = useState('');
  const [newCompletedCount, setNewCompletedCount] = useState<number | ''>('');

  const startEdit = (row: MonthlyData) => {
    setEditingId(row.id);
    setEditMonthName(row.month);
    setEditCompletedCount(row.completedUsers);
  };

  const saveEdit = (id: string) => {
    const updated = data.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          month: editMonthName,
          completedUsers: Math.max(0, editCompletedCount),
        };
      }
      return item;
    });
    onUpdateData(updated);
    setEditingId(null);
  };

  const deleteRow = (id: string) => {
    // Prevent empty lists
    if (data.length <= 1) {
      alert('Se requiere mantener al menos un mes en el desglose.');
      return;
    }
    const updated = data.filter((item) => item.id !== id);
    onUpdateData(updated);
  };

  const handleAddNew = (e: FormEvent) => {
    e.preventDefault();
    if (!newMonthName.trim() || newCompletedCount === '') return;

    const newObj: MonthlyData = {
      id: Date.now().toString(),
      month: newMonthName.trim(),
      completedUsers: Number(newCompletedCount),
    };

    onUpdateData([...data, newObj]);
    setNewMonthName('');
    setNewCompletedCount('');
    setIsAdding(false);
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-zinc-200/80 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-zinc-100 mb-5">
        <div className="flex items-center gap-2">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 tracking-tight">
              Detalle de Crecimiento Mensual
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">Calculadoras de tasa de conversión e histograma acumulado</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* LEGENDS */}
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-emerald-600">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block animate-pulse" />
              <span>● CRECIMIENTO</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-rose-600">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full inline-block" />
              <span>● DECRECIMIENTO</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAdding(!isAdding)}
              className="inline-flex items-center gap-2 bg-[#006c44] hover:bg-[#005133] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Agregar Mes</span>
            </button>
            <button
              onClick={onResetData}
              className="p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-md transition-colors cursor-pointer"
              title="Restaurar valores de la imagen"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ADD ROW MINI FORM */}
      {isAdding && (
        <form onSubmit={handleAddNew} className="bg-zinc-50 border border-zinc-200 p-4 rounded-xl mb-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Nombre del Mes</label>
            <input
              type="text"
              required
              className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500"
              placeholder="e.g. Junio"
              value={newMonthName}
              onChange={(e) => setNewMonthName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Usuarios Completados</label>
            <input
              type="number"
              required
              min="0"
              className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500"
              placeholder="e.g. 500"
              value={newCompletedCount}
              onChange={(e) => setNewCompletedCount(e.target.value !== '' ? parseInt(e.target.value, 10) : '')}
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-[#006c44] hover:bg-[#005133] text-white text-xs font-bold p-2 px-3 rounded transition-colors"
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="bg-zinc-200 hover:bg-zinc-300 text-zinc-700 text-xs font-bold p-2 px-3 rounded transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* RESPONSIVE TABLE CONTAINER */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/70 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
              <th className="py-3.5 px-4 font-mono">Mes</th>
              <th className="py-3.5 px-4 font-mono text-right">Usuarios Culminados</th>
              <th className="py-3.5 px-4 font-mono text-center">Variación Absoluta</th>
              <th className="py-3.5 px-4 font-mono text-center">% Variación</th>
              <th className="py-3.5 px-4 font-mono text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-sm">
            {rows.map((row) => {
              const isEditing = editingId === row.id;
              
              // Determine direction style classes
              const isGrowth = row.absoluteVariation !== null && row.absoluteVariation >= 0;
              const varColorClass = row.absoluteVariation === null
                ? 'text-zinc-400 font-mono text-center'
                : isGrowth 
                  ? 'text-emerald-600 font-bold font-mono text-center' 
                  : 'text-rose-600 font-bold font-mono text-center';

              const formattedAbs = row.absoluteVariation === null 
                ? '—' 
                : (isGrowth ? `+${formatNum(row.absoluteVariation)}` : formatNum(row.absoluteVariation));
                
              const formattedPct = row.percentVariation === null 
                ? '—' 
                : (isGrowth ? `+${row.percentVariation}%` : `${row.percentVariation}%`);

              return (
                <tr 
                  key={row.id} 
                  className={`hover:bg-zinc-50/50 transition-all ${
                    isEditing ? 'bg-zinc-50/80 font-medium' : ''
                  }`}
                >
                  {/* MONTH NAME */}
                  <td className="py-3 px-4 font-semibold text-zinc-800">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editMonthName}
                        onChange={(e) => setEditMonthName(e.target.value)}
                        className="p-1 px-2 border border-zinc-200 bg-white rounded text-xs w-28 font-mono focus:outline-indigo-500"
                        title="Modificar mes"
                      />
                    ) : (
                      <span>{row.month}</span>
                    )}
                  </td>

                  {/* USER COUNT */}
                  <td className="py-3 px-4 text-right font-semibold text-zinc-900 font-mono">
                    {isEditing ? (
                      <input
                        type="number"
                        value={editCompletedCount}
                        onChange={(e) => setEditCompletedCount(Number(e.target.value))}
                        className="p-1 px-2 border border-zinc-200 bg-white rounded text-xs w-24 text-right font-mono focus:outline-indigo-500"
                        min="0"
                        title="Introducir número de usuarios culminados"
                      />
                    ) : (
                      <span>{formatNum(row.completedUsers)}</span>
                    )}
                  </td>

                  {/* ABSOLUTE VARIATION */}
                  <td className={`py-3 px-4 ${varColorClass}`}>
                    <span className={row.absoluteVariation !== null ? (isGrowth ? 'bg-emerald-50 px-1.5 py-0.5 rounded' : 'bg-rose-50 px-1.5 py-0.5 rounded') : ''}>
                      {formattedAbs}
                    </span>
                  </td>

                  {/* PERCENTAGE VARIATION */}
                  <td className={`py-3 px-4 ${varColorClass}`}>
                    <span className={row.absoluteVariation !== null ? (isGrowth ? 'bg-emerald-50 px-1.5 py-0.5 rounded' : 'bg-rose-50 px-1.5 py-0.5 rounded') : ''}>
                      {formattedPct}
                    </span>
                  </td>

                  {/* ACTIONS CELL */}
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => saveEdit(row.id)}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors h-8 w-8 inline-flex items-center justify-center cursor-pointer"
                            title="Confirmar cambios"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="p-1.5 text-zinc-400 hover:bg-zinc-100 rounded-md transition-colors h-8 w-8 inline-flex items-center justify-center cursor-pointer"
                            title="Cancelar edits"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(row)}
                            className="p-1.5 text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 rounded-md transition-colors h-8 w-8 inline-flex items-center justify-center cursor-pointer"
                            title="Editar fila"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteRow(row.id)}
                            className="p-1.5 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors h-8 w-8 inline-flex items-center justify-center cursor-pointer"
                            title="Eliminar fila"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-3 bg-zinc-50 rounded-lg flex items-start gap-2.5 text-xs text-zinc-500">
        <AlertCircle className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
        <p className="font-sans">
          Las variaciones estadísticas se recalculan en tiempo real usando un modelo matemático de cadena secuencial. Modificar o remover filas afecta de manera descendente a los periodos subsiguientes.
        </p>
      </div>
    </div>
  );
}

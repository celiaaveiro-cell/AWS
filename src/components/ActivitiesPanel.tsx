import { Plus, Edit2, Trash2, Calendar, LayoutGrid, Check, X, Search, Filter, List } from 'lucide-react';
import React, { useState, FormEvent } from 'react';
import { Activity } from '../types';

interface ActivitiesPanelProps {
  activities: Activity[];
  onUpdateActivities: (newActivities: Activity[]) => void;
}

export default function ActivitiesPanel({ activities, onUpdateActivities }: ActivitiesPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMonth, setFilterMonth] = useState('TODOS');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  
  // Create / Edit states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Temp form fields
  const [formMonth, setFormMonth] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formColor, setFormColor] = useState<Activity['colorTheme']>('gray');

  const uniqueMonths = Array.from(new Set(activities.map(a => a.month)));

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormMonth('Junio');
    setFormTitle('');
    setFormDesc('');
    setFormColor('gray');
    setIsFormOpen(true);
  };

  const handleOpenEdit = (act: Activity) => {
    setEditingId(act.id);
    setFormMonth(act.month);
    setFormTitle(act.title);
    setFormDesc(act.description);
    setFormColor(act.colorTheme);
    setIsFormOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!formMonth.trim() || !formDesc.trim()) return;

    if (editingId) {
      // Update
      const updated = activities.map((item) => {
        if (item.id === editingId) {
          return {
            ...item,
            month: formMonth,
            title: formTitle.trim() || formMonth,
            description: formDesc.trim(),
            colorTheme: formColor,
          };
        }
        return item;
      });
      onUpdateActivities(updated);
    } else {
      // Create
      const newAct: Activity = {
        id: `act-${Date.now()}`,
        month: formMonth,
        title: formTitle.trim() || formMonth,
        description: formDesc.trim(),
        colorTheme: formColor,
      };
      onUpdateActivities([...activities, newAct]);
    }
    setIsFormOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Realmente desea eliminar esta actividad mensual?')) {
      onUpdateActivities(activities.filter(a => a.id !== id));
    }
  };

  // Filter & Search computation
  const filteredActivities = activities.filter((act) => {
    const matchesSearch = 
      act.month.toLowerCase().includes(searchTerm.toLowerCase()) ||
      act.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      act.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterMonth === 'TODOS') return matchesSearch;
    return act.month === filterMonth && matchesSearch;
  });

  // Background/text decoration resolver according to mockup choices
  const getThemeClasses = (color: Activity['colorTheme']) => {
    switch (color) {
      case 'green':
        return {
          card: 'bg-[#e2f9f0] border-emerald-300 hover:border-emerald-400',
          badge: 'bg-emerald-600 text-white',
          text: 'text-emerald-950',
          icon: 'text-emerald-600',
        };
      case 'teal':
        return {
          card: 'bg-teal-50/80 border-teal-200 hover:border-teal-300',
          badge: 'bg-teal-600 text-white',
          text: 'text-teal-950',
          icon: 'text-teal-600',
        };
      case 'blue':
        return {
          card: 'bg-blue-50/60 border-blue-200 hover:border-blue-300',
          badge: 'bg-blue-600 text-white',
          text: 'text-blue-950',
          icon: 'text-blue-600',
        };
      case 'purple':
        return {
          card: 'bg-purple-50/60 border-purple-200 hover:border-purple-300',
          badge: 'bg-purple-600 text-white',
          text: 'text-purple-950',
          icon: 'text-purple-600',
        };
      case 'gray':
      default:
        return {
          card: 'bg-[#f4f3ef] border-zinc-200 hover:border-zinc-300',
          badge: 'bg-zinc-600 text-white',
          text: 'text-zinc-900',
          icon: 'text-zinc-500',
        };
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-zinc-200/80 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-zinc-100 mb-6">
        <div>
          <h2 className="text-lg font-bold text-zinc-900 tracking-tight">
            Actividades Mensuales
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">Control de bitácoras, tácticas corporativas y metas alcanzadas</p>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          {/* View Mode Toggle Group */}
          <div className="flex items-center bg-zinc-100 p-1 rounded-lg border border-zinc-200/60 shadow-inner">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-zinc-900 shadow-xs border border-zinc-200/40'
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
              title="Vista en Listado (Líneas una abajo de otra)"
            >
              <List className="w-3.5 h-3.5" />
              <span>Listado (Líneas)</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-zinc-900 shadow-xs border border-zinc-200/40'
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
              title="Vista en Tarjetas"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Tarjetas</span>
            </button>
          </div>

          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center justify-center gap-2 bg-[#09dc90] hover:bg-[#08cb84] text-[#1a1c1e] text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-2xs hover:shadow active:scale-98 cursor-pointer font-sans h-[34px]"
          >
            <Plus className="w-4 h-4 text-zinc-900 stroke-[2.5]" />
            <span>NUEVA ACTIVIDAD</span>
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6 bg-zinc-50 p-3 rounded-lg border border-zinc-200/50">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            className="w-full text-xs pl-8 pr-3 py-2 bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 font-sans"
            placeholder="Buscar en descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-zinc-400" />
          <select
            className="text-xs p-2 py-1.5 bg-white border border-zinc-200 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 flex-1 font-sans"
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
          >
            <option value="TODOS">Todos los meses</option>
            {uniqueMonths.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="text-right flex items-center justify-end text-xs text-zinc-500 font-mono">
          <span>Mostrando {filteredActivities.length} de {activities.length} bitácoras</span>
        </div>
      </div>

      {/* DYNAMIC FORM DRAWER */}
      {isFormOpen && (
        <div className="bg-zinc-50/80 p-5 rounded-lg border border-emerald-200/80 mb-6 transition-all">
          <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <LayoutGrid className="w-3.5 h-3.5 text-emerald-600" />
            <span>{editingId ? 'Editar Detalle de Actividad' : 'Agregar Nueva Actividad Corporativa'}</span>
          </h3>

          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Periodo/Mes</label>
              <input
                type="text"
                required
                className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500 font-mono"
                placeholder="e.g. Junio"
                value={formMonth}
                onChange={(e) => setFormMonth(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Título Corto</label>
              <input
                type="text"
                className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500 font-sans"
                placeholder="Lanzamiento / Expansión"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Contraste visual</label>
              <select
                className="w-full text-xs p-2 bg-white border border-zinc-200 rounded focus:outline-emerald-500 font-sans"
                value={formColor}
                onChange={(e) => setFormColor(e.target.value as Activity['colorTheme'])}
              >
                <option value="gray">Gris (Normal/Auxiliar)</option>
                <option value="green">Verde Mentol (Emblemática/Destacada)</option>
                <option value="blue">Azul (Enlace Tecnológico)</option>
                <option value="teal">Turquesa (Médio)</option>
                <option value="purple">Violeta (Externos)</option>
              </select>
            </div>

            <div className="sm:col-span-2 md:col-span-4 mt-2">
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Descripción de Objetivos</label>
              <textarea
                required
                className="w-full text-xs p-3 bg-white border border-zinc-200 rounded focus:outline-emerald-500 font-sans"
                rows={2}
                placeholder="Redacte la síntesis de acciones implementadas..."
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
              />
            </div>

            <div className="flex gap-2 sm:col-span-2 md:col-span-4 justify-end mt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="bg-zinc-200 hover:bg-zinc-300 text-zinc-700 text-xs font-bold py-2 px-4 rounded-md cursor-pointer transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-[#006c44] hover:bg-[#005232] text-white text-xs font-bold py-2 px-5 rounded-md cursor-pointer transition-colors"
              >
                {editingId ? 'Aplicar Cambios' : 'Anexar Bitácora'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* RENDER ACTIVITIES CONDITIONAL VIEWS */}
      {viewMode === 'list' ? (
        <div className="flex flex-col gap-3.5" id="activities-lines-list-view">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((act) => {
              const styles = getThemeClasses(act.colorTheme);
              return (
                <div
                  key={act.id}
                  className="border-l-4 rounded-r-xl border border-y border-r p-4.5 bg-white hover:border-zinc-300 hover:shadow-xs transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                  style={{
                    borderLeftColor: act.colorTheme === 'green' ? '#10b981' : act.colorTheme === 'blue' ? '#3b82f6' : act.colorTheme === 'teal' ? '#14b8a6' : act.colorTheme === 'purple' ? '#a855f7' : '#71717a'
                  }}
                >
                  {/* Left Column: Period & Title */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:w-1/4 shrink-0">
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-md tracking-wider uppercase inline-block text-center min-w-[75px] ${styles.badge}`}>
                      {act.month}
                    </span>
                    <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-tight">
                      {act.title}
                    </h3>
                  </div>

                  {/* Center Column: Full Description without block limit constraints */}
                  <div className="flex-1 text-xs text-zinc-700 font-sans leading-relaxed">
                    {act.description}
                  </div>

                  {/* Right Column: Colors & Action Tools */}
                  <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-zinc-100">
                    <span 
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold border font-mono capitalize"
                      style={{
                        borderColor: act.colorTheme === 'green' ? '#a7f3d0' : act.colorTheme === 'blue' ? '#bfdbfe' : act.colorTheme === 'teal' ? '#99f6e4' : act.colorTheme === 'purple' ? '#e9d5ff' : '#e4e4e7',
                        backgroundColor: act.colorTheme === 'green' ? '#f0fdf4' : act.colorTheme === 'blue' ? '#eff6ff' : act.colorTheme === 'teal' ? '#f0fdfa' : act.colorTheme === 'purple' ? '#faf5ff' : '#f4f4f5',
                        color: act.colorTheme === 'green' ? '#15803d' : act.colorTheme === 'blue' ? '#1d4ed8' : act.colorTheme === 'teal' ? '#0f766e' : act.colorTheme === 'purple' ? '#6b21a8' : '#71717a'
                      }}
                    >
                      <span 
                        className="w-1.5 h-1.5 rounded-full" 
                        style={{
                          backgroundColor: act.colorTheme === 'green' ? '#10b981' : act.colorTheme === 'blue' ? '#3b82f6' : act.colorTheme === 'teal' ? '#14b8a6' : act.colorTheme === 'purple' ? '#a855f7' : '#71717a'
                        }}
                      />
                      {act.colorTheme}
                    </span>

                    <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleOpenEdit(act)}
                        className="p-1 px-2 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors bg-white shadow-3xs"
                        title="Modificar bitácora"
                      >
                        <Edit2 className="w-3 h-3 text-zinc-600" />
                        <span>Editar</span>
                      </button>
                      <button
                        onClick={() => handleDelete(act.id)}
                        className="p-1 px-2 text-zinc-500 hover:text-rose-600 hover:bg-rose-50 border border-zinc-200 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors bg-white shadow-3xs"
                        title="Eliminar esta bitácora"
                      >
                        <Trash2 className="w-3 h-3 text-zinc-500 hover:text-rose-600" />
                        <span>Bajar</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="border border-dashed border-zinc-200 bg-zinc-50 p-8 rounded-xl text-center text-zinc-400 text-xs">
              No se encontraron actividades con los filtros actuales. Presione "+ NUEVA ACTIVIDAD" para reportar.
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="activities-cards-grid">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((act) => {
              const styles = getThemeClasses(act.colorTheme);
              return (
                <div
                  key={act.id}
                  className={`border rounded-xl p-5 flex flex-col justify-between transition-all duration-300 h-44 group shadow-3xs ${styles.card}`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider uppercase ${styles.badge}`}>
                        {act.month}
                      </span>
                      
                      <div className="flex items-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleOpenEdit(act)}
                          className="p-1 text-zinc-600 hover:text-zinc-900 rounded bg-white/70 hover:bg-white border border-zinc-200 cursor-pointer"
                          title="Modificar bitácora"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(act.id)}
                          className="p-1 text-zinc-600 hover:text-rose-600 rounded bg-white/70 hover:bg-white border border-zinc-200 cursor-pointer"
                          title="Eliminar esta tarjeta"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <h3 className={`text-xs font-bold tracking-tight uppercase ${styles.text} mb-1 border-b border-zinc-200/40 pb-1 inline-block`}>
                      {act.title}
                    </h3>

                    <p className="text-xs text-zinc-700 font-sans leading-relaxed line-clamp-3">
                      {act.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-zinc-400 mt-2 border-t border-zinc-200/20 pt-2 font-mono">
                    <span>ID: {act.id.slice(0, 8)}</span>
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full border border-dashed border-zinc-200 bg-zinc-50 p-8 rounded-xl text-center text-zinc-400 text-xs">
              No se encontraron actividades con los filtros actuales. Presione "+ NUEVA ACTIVIDAD" para reportar.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

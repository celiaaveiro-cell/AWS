import React, { useState, useEffect, useRef, RefObject, FormEvent } from 'react';
import { 
  TrendingUp, 
  Users, 
  CheckSquare, 
  Lock, 
  HelpCircle, 
  ShieldAlert, 
  Settings, 
  Briefcase, 
  LogOut, 
  Clock, 
  Sparkles,
  Info,
  Layers,
  ChevronRight,
  Database,
  RefreshCw,
  FileText,
  BookmarkCheck,
  CalendarDays,
  Upload,
  X
} from 'lucide-react';
import { PlatformMetrics, MonthlyData, ExecutiveSummary, Activity } from './types';
import { 
  defaultPlatformMetrics, 
  defaultMonthlyData, 
  defaultExecutiveSummary, 
  defaultActivities 
} from './initialData';
import { exportToCSV } from './utils';

// Component imports
import Header from './components/Header';
import MetricCards from './components/MetricCards';
import MonthlyChart from './components/MonthlyChart';
import ExecutiveSummaryPanel from './components/ExecutiveSummaryPanel';
import DataDetailTable from './components/DataDetailTable';
import ActivitiesPanel from './components/ActivitiesPanel';

export default function App() {
  // --- PERSISTENT STATE USING LOCAL STORAGE ---
  const [customLogo, setCustomLogo] = useState<string | null>(() => {
    return localStorage.getItem('aws_dashboard_custom_logo') || null;
  });

  const [headerTitle, setHeaderTitle] = useState<string>(() => {
    return localStorage.getItem('aws_dashboard_header_title') || 'entrena';
  });

  const [headerSubtitle, setHeaderSubtitle] = useState<string>(() => {
    return localStorage.getItem('aws_dashboard_header_subtitle') || 'PARAGUAY';
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('El archivo es demasiado grande. El límite es de 2 MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setCustomLogo(base64);
        localStorage.setItem('aws_dashboard_custom_logo', base64);

        // If they had default branding, change to custom text
        if (headerTitle === 'entrena') {
          setHeaderTitle('mi reporte');
          localStorage.setItem('aws_dashboard_header_title', 'mi reporte');
        }
        if (headerSubtitle === 'PARAGUAY') {
          setHeaderSubtitle('PERSONAL');
          localStorage.setItem('aws_dashboard_header_subtitle', 'PERSONAL');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoRemove = () => {
    setCustomLogo(null);
    localStorage.removeItem('aws_dashboard_custom_logo');
    
    // Reset to brand defaults
    setHeaderTitle('entrena');
    setHeaderSubtitle('PARAGUAY');
    localStorage.removeItem('aws_dashboard_header_title');
    localStorage.removeItem('aws_dashboard_header_subtitle');

    // Also reset file input value
    const input = document.getElementById('logo-upload-input') as HTMLInputElement;
    if (input) input.value = '';
  };

  const [metrics, setMetrics] = useState<PlatformMetrics>(() => {
    const saved = localStorage.getItem('aws_dashboard_metrics');
    return saved ? JSON.parse(saved) : defaultPlatformMetrics;
  });

  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>(() => {
    const saved = localStorage.getItem('aws_dashboard_monthly');
    return saved ? JSON.parse(saved) : defaultMonthlyData;
  });

  const [summary, setSummary] = useState<ExecutiveSummary>(() => {
    const saved = localStorage.getItem('aws_dashboard_summary');
    return saved ? JSON.parse(saved) : defaultExecutiveSummary;
  });

  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('aws_dashboard_activities');
    return saved ? JSON.parse(saved) : defaultActivities;
  });

  const [reportDateTitle, setReportDateTitle] = useState(() => {
    const saved = localStorage.getItem('aws_dashboard_report_title');
    return saved || 'AWS reporte al 26-05';
  });

  // --- UI CONTROLLERS ---
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isEditMetricsOpen, setIsEditMetricsOpen] = useState(false);
  const [selectedMonthId, setSelectedMonthId] = useState<string | undefined>('4'); // Default highlight on Abril
  const [activeSection, setActiveSection] = useState<'exec' | 'charts' | 'table' | 'activities'>('exec');

  // References to scroll directly to anchor components
  const execRef = useRef<HTMLDivElement>(null);
  const chartsRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const activitiesRef = useRef<HTMLDivElement>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('aws_dashboard_metrics', JSON.stringify(metrics));
  }, [metrics]);

  useEffect(() => {
    localStorage.setItem('aws_dashboard_monthly', JSON.stringify(monthlyData));
  }, [monthlyData]);

  useEffect(() => {
    localStorage.setItem('aws_dashboard_summary', JSON.stringify(summary));
  }, [summary]);

  useEffect(() => {
    localStorage.setItem('aws_dashboard_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('aws_dashboard_report_title', reportDateTitle);
  }, [reportDateTitle]);

  // Handle section jumping
  const scrollToSection = (section: 'exec' | 'charts' | 'table' | 'activities') => {
    setActiveSection(section);
    let targetRef: RefObject<HTMLDivElement | null> | null = null;
    
    if (section === 'exec') targetRef = execRef;
    if (section === 'charts') targetRef = chartsRef;
    if (section === 'table') targetRef = tableRef;
    if (section === 'activities') targetRef = activitiesRef;

    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Reset metrics back to default mocked screen values
  const handleResetToDefaults = () => {
    if (confirm('¿Desea restaurar todos los datos originales del reporte? Sus cambios actuales serán sustituidos.')) {
      setMetrics(defaultPlatformMetrics);
      setMonthlyData(defaultMonthlyData);
      setSummary(defaultExecutiveSummary);
      setActivities(defaultActivities);
      setReportDateTitle('AWS reporte al 26-05');
      setSelectedMonthId('4');
    }
  };

  // Helper calculation for exporting CSV reports
  const handleExportCSV = () => {
    exportToCSV(monthlyData, metrics, activities);
  };

  // Save general metrics modifier modal values
  const [modalGoal, setModalGoal] = useState(metrics.metaGoal);
  const [modalAchieved, setModalAchieved] = useState(metrics.metaAchieved);
  const [modalReg, setModalReg] = useState(metrics.totalRegistered);
  const [modalInt, setModalInt] = useState(metrics.totalInternal);
  const [modalExt, setModalExt] = useState(metrics.totalExternal);

  const openEditMetrics = () => {
    setModalGoal(metrics.metaGoal);
    setModalAchieved(metrics.metaAchieved);
    setModalReg(metrics.totalRegistered);
    setModalInt(metrics.totalInternal);
    setModalExt(metrics.totalExternal);
    setIsEditMetricsOpen(true);
  };

  const handleSaveMetrics = (e: FormEvent) => {
    e.preventDefault();
    setMetrics({
      metaGoal: Number(modalGoal),
      metaAchieved: Number(modalAchieved),
      totalRegistered: Number(modalReg),
      totalInternal: Number(modalInt),
      totalExternal: Number(modalExt),
    });
    setIsEditMetricsOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fcf9f4] flex text-[#1c1c19] overflow-x-hidden font-sans selection:bg-emerald-200">
      
      {/* SIDEBAR NAVIGATION - Responsive left rail */}
      <aside 
        className={`bg-[#f4f1eb] border-r border-zinc-200 w-64 fixed top-0 bottom-0 left-0 z-40 transition-transform duration-300 transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col justify-between`}
      >
        <div>
          {/* Brand Logo Header */}
          <div className="p-6 border-b border-zinc-200/80 flex items-center justify-between bg-[#ece8df]">
            {/* Elegant rendering of logo */}
            <div className="flex flex-col gap-1.5 cursor-pointer" onClick={() => scrollToSection('exec')}>
              <div className="flex items-center gap-3">
                {customLogo ? (
                  <div className="relative group/logo-badge shrink-0 flex items-center">
                    <img 
                      src={customLogo} 
                      alt="Logo Personalizado" 
                      className="max-w-[88px] max-h-12 object-contain rounded bg-white/40 border border-zinc-300/60 shadow-3xs p-1" 
                      referrerPolicy="no-referrer"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLogoRemove();
                      }}
                      className="absolute -top-1.5 -right-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full p-0.5 shadow-xs opacity-0 group-hover/logo-badge:opacity-100 transition-opacity duration-150 cursor-pointer"
                      title="Volver al logo AWS"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ) : (
                  /* AWS Icon with orange arrow smile */
                  <svg viewBox="0 0 512 512" className="w-8 h-8 fill-[#ff9900]" xmlns="http://www.w3.org/2000/svg">
                    <path d="M256 0c141.385 0 256 114.615 256 256S397.385 512 256 512 0 397.385 0 256 114.615 0 256 0zm-15.65 190.6c-4.48 4.48-10.42.14-10.42-3.14V146.5c0-1.82 2.66-2.52 3.64-1.54l10.42 10.42c1.9 1.9 1.9 5.04 0 6.94l-3.64 28.28zM317.06 322c3.21-1.35 6-3.83 8-7 4-6 10-14 10-24 0-14-11-26-25-26h-42v69h24c9.35 0 18-4.21 21-8 2.6-3.3 3.6-4.5 4-4zm-25-39v18h16c5 0 8-4 8-9s-3-9-8-9h-16zm-50.56-18c-8.84 0-16 7.16-16 16v50c0 1.66 1.34 3 3 3h20c1.66 0 3-1.34 3-3V281c0-1.66-1.34-3-3-3h-7zm-40-10l-16-43c-.5-1.35-1.93-2.25-3.38-2.25H162.7c-2.4 0-4.01 2.4-3.14 4.64l24.48 64c.9 2.36 3.16 3.91 5.7 3.91h22.6c2.4 0 4.01-2.4 3.14-4.64L201.5 255z"/>
                    {/* Subtle arrow smile */}
                    <path d="M150 370c40 30 110 40 180 20 20-5 40-15 48-24 5-5-2-12-8-8-45 30-105 32-155 18-20-6-45-17-55-24-6-4-15 3-10 8z" fill="#ff9900" />
                  </svg>
                )}
                <div className="text-left select-none overflow-hidden max-w-[125px]">
                  <span className="text-sm font-black text-zinc-800 tracking-tighter block leading-none truncate uppercase">
                    {headerTitle}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase block leading-none mt-1 truncate">
                    {headerSubtitle}
                  </span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1 hover:bg-zinc-200 rounded text-zinc-500"
              title="Cerrar navegación"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Hidden file input for logo load */}
          <input 
            type="file" 
            id="logo-upload-input" 
            accept="image/*" 
            onChange={handleLogoUpload} 
            className="hidden" 
          />

          {/* Sider Navigation Menu Lists */}
          <nav className="p-4 space-y-1.5 flex-1">
            <div className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase px-3 mb-2">
              SECCIONES REPORTE
            </div>
            
            <button
              onClick={() => scrollToSection('exec')}
              className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeSection === 'exec'
                  ? 'bg-emerald-100 text-emerald-950 border-emerald-300 font-bold border'
                  : 'text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900'
              }`}
            >
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>Resumen Ejecutivo</span>
            </button>

            <button
              onClick={() => scrollToSection('charts')}
              className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeSection === 'charts'
                  ? 'bg-indigo-50 text-indigo-950 border-indigo-200 font-bold border'
                  : 'text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span>Crecimiento Mensual</span>
            </button>

            <button
              onClick={() => scrollToSection('table')}
              className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeSection === 'table'
                  ? 'bg-amber-50 text-amber-950 border-amber-200 font-bold border'
                  : 'text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900'
              }`}
            >
              <Database className="w-4 h-4 text-amber-600" />
              <span>Detalle de Datos</span>
            </button>

            <button
              onClick={() => scrollToSection('activities')}
              className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeSection === 'activities'
                  ? 'bg-teal-50 text-teal-950 border-teal-200 font-bold border'
                  : 'text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900'
              }`}
            >
              <CalendarDays className="w-4 h-4 text-teal-600" />
              <span>Actividades</span>
            </button>

            <div className="pt-6">
              <div className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase px-3 mb-2">
                ACCIONES RÁPIDAS
              </div>
              <button
                onClick={openEditMetrics}
                className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Settings className="w-4 h-4 text-zinc-400" />
                <span>Ajustar Todas las Metas</span>
              </button>

              <button
                onClick={() => document.getElementById('logo-upload-input')?.click()}
                className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900 rounded-lg text-xs font-semibold cursor-pointer"
                title="Cargue una imagen de su computadora como logotipo"
              >
                <Upload className="w-4 h-4 text-[#7183f5]" />
                <span className="font-semibold text-[#4153c3]">Subir Mi Propio Logo</span>
              </button>

              {/* Panel para personalizar textos de marca */}
              <div className="px-3.5 py-2 mt-1 mb-2 space-y-1.5 bg-zinc-200/30 rounded-lg border border-zinc-300/30">
                <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest block select-none">
                  Texto del Cabezal
                </div>
                <div className="space-y-1">
                  <input
                    type="text"
                    value={headerTitle}
                    onChange={(e) => {
                      const val = e.target.value;
                      setHeaderTitle(val);
                      localStorage.setItem('aws_dashboard_header_title', val);
                    }}
                    placeholder="Título (ej: entrena)"
                    className="w-full text-xs px-2 py-1 bg-white/70 border border-zinc-200 rounded focus:outline-none focus:border-zinc-400 font-semibold text-zinc-800"
                    title="Editar título del cabezal"
                  />
                  <input
                    type="text"
                    value={headerSubtitle}
                    onChange={(e) => {
                      const val = e.target.value;
                      setHeaderSubtitle(val);
                      localStorage.setItem('aws_dashboard_header_subtitle', val);
                    }}
                    placeholder="Subtítulo (ej: PARAGUAY)"
                    className="w-full text-[10px] px-2 py-1 bg-white/70 border border-zinc-200 rounded focus:outline-none focus:border-zinc-400 font-bold uppercase text-zinc-500 tracking-wider"
                    title="Editar subtítulo del cabezal"
                  />
                </div>
              </div>

              {customLogo && (
                <button
                  onClick={handleLogoRemove}
                  className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 text-rose-600 hover:bg-rose-50 hover:text-rose-950 rounded-lg text-xs font-semibold cursor-pointer"
                  title="Eliminar logo personalizado y restablecer predeterminado"
                >
                  <X className="w-4 h-4 text-rose-500" />
                  <span>Volver a Logo AWS</span>
                </button>
              )}
              
              <button
                onClick={handleResetToDefaults}
                className="w-full text-left flex items-center gap-3 px-3.5 py-2.5 text-zinc-600 hover:bg-zinc-200/50 hover:text-zinc-900 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-zinc-400" />
                <span>Restaurar Predeterminados</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 bg-[#ece8df] border-t border-zinc-200 text-[11px] text-zinc-500 font-mono">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span className="font-bold text-emerald-800">Sincronizado Local</span>
          </div>
          <p>Licencia Apache-2.0</p>
        </div>
      </aside>

      {/* BACKDROP FOR SIDEBAR ON TABLETS/MOBILE */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-xs z-35"
        />
      )}

      {/* MAIN CONTAINER FRAME */}
      <div 
        className={`flex-1 min-h-screen flex flex-col transition-all duration-300 ${
          isSidebarOpen ? 'lg:pl-64' : 'pl-0'
        }`}
      >
        {/* Header Navigation Bar */}
        <Header 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onExport={handleExportCSV}
          reportDateTitle={reportDateTitle}
          setReportDateTitle={setReportDateTitle}
        />

        {/* MAIN BODY AND DATA CONTENT */}
        <main className="p-6 md:p-8 space-y-8 flex-1 max-w-[1440px] mx-auto w-full">
          {/* Quick Info Bar */}
          <div className="bg-[#edece6] border border-zinc-200 p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#09dc90]/10 text-emerald-800 rounded-lg shrink-0">
                <Info className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <p className="text-zinc-800 text-xs font-semibold">
                  Bienvenido al panel estratégico de fomento técnico corporativo de AWS paraguay.
                </p>
                <p className="text-zinc-500 text-[11px]">
                  Todos los cálculos estadísticos de decrecimiento absoluto y coeficiente de porcentaje mensual se actualizan dinámicamente.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={openEditMetrics}
                className="bg-white hover:bg-zinc-50 text-zinc-800 text-[11px] font-bold py-1.5 px-3 border border-zinc-200. shadow-3xs rounded-md transition-colors"
              >
                Ajustar Escalas de Meta
              </button>
            </div>
          </div>

          {/* ROW 1: METRICS EXECUTIVE CARDS */}
          <div ref={execRef} className="scroll-mt-20">
            <MetricCards 
              metrics={metrics} 
              onEditMetricsClick={openEditMetrics}
            />
          </div>

          {/* ROW 2: CHART & EXECUTIVE NARRATIVE */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Area */}
            <div ref={chartsRef} className="lg:col-span-2 scroll-mt-20">
              <MonthlyChart 
                data={monthlyData} 
                onMonthClick={(m) => setSelectedMonthId(m.id)}
                selectedMonthId={selectedMonthId}
              />
            </div>

            {/* Narrative area */}
            <div className="lg:col-span-1">
              <ExecutiveSummaryPanel 
                summary={summary} 
                onSaveSummary={setSummary} 
              />
            </div>
          </div>

          {/* ROW 3: DETALLE DATA TABLE */}
          <div ref={tableRef} className="scroll-mt-20">
            <DataDetailTable 
              data={monthlyData} 
              onUpdateData={setMonthlyData}
              onResetData={handleResetToDefaults}
            />
          </div>

          {/* ROW 4: MONTHLY BITACORAS (Actividades) */}
          <div ref={activitiesRef} className="scroll-mt-20">
            <ActivitiesPanel 
              activities={activities}
              onUpdateActivities={setActivities}
            />
          </div>
        </main>

        {/* Footer info brand elements */}
        <footer className="bg-white border-t border-zinc-200 py-6 px-8 text-center text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-4 mt-12">
          <p className="font-sans">
            © 2026 Entrena Paraguay. Plataforma habilitada por AWS - Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4 text-zinc-400 font-mono text-[10px]">
            <span>SISTEMA: AWS CLOUD NATIVE 1.5</span>
            <span className="text-zinc-200">|</span>
            <span>LICENCIA: APACHE-2.0</span>
          </div>
        </footer>
      </div>

      {/* GLOBAL FLOATING EDIT METRICS MODAL FORM */}
      {isEditMetricsOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-zinc-200 shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start pb-4 border-b border-zinc-100 mb-4">
              <div>
                <h3 className="text-md font-bold text-zinc-900 font-sans">
                  Ajustar Métricas de la Plataforma
                </h3>
                <p className="text-xs text-zinc-400 mt-1">Configure las metas del año y los registros acumulados</p>
              </div>
              <button 
                onClick={() => setIsEditMetricsOpen(false)}
                className="text-zinc-400 hover:text-zinc-600 p-1 rounded-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMetrics} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                  Meta Objetivo Anual 2026 (e.g. 10,000)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={modalGoal}
                  onChange={(e) => setModalGoal(Number(e.target.value))}
                  className="w-full text-xs p-2 pb-2 bg-zinc-50 border border-zinc-200 rounded font-mono focus:outline-emerald-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                  Meta Lograda Actualmente (e.g. 1,665)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={modalAchieved}
                  onChange={(e) => setModalAchieved(Number(e.target.value))}
                  className="w-full text-xs p-2 bg-zinc-50 border border-zinc-200 rounded font-mono focus:outline-emerald-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                  Total de Usuarios Registrados (e.g. 3,744)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={modalReg}
                  onChange={(e) => setModalReg(Number(e.target.value))}
                  className="w-full text-xs p-2 bg-zinc-50 border border-zinc-200 rounded font-mono focus:outline-emerald-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                  Total Usuarios Internos Completados (e.g. 932)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={modalInt}
                  onChange={(e) => setModalInt(Number(e.target.value))}
                  className="w-full text-xs p-2 bg-zinc-50 border border-zinc-200 rounded font-mono focus:outline-emerald-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">
                  Total Usuarios Externos Completados (e.g. 732)
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={modalExt}
                  onChange={(e) => setModalExt(Number(e.target.value))}
                  className="w-full text-xs p-2 bg-zinc-50 border border-zinc-200 rounded font-mono focus:outline-emerald-500 font-bold"
                />
              </div>

              <div className="flex gap-2 pt-4 border-t border-zinc-100 justify-end">
                <button
                  type="button"
                  onClick={() => setIsEditMetricsOpen(false)}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold py-2 px-4 rounded-md transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-[#006c44] hover:bg-[#005232] text-white text-xs font-bold py-2 px-6 rounded-md transition-colors shadow-2xs"
                >
                  Guardar Métricas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

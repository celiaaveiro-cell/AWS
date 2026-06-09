import { Menu, FileSpreadsheet, Plus, Calendar, CloudLightning } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  onExport: () => void;
  reportDateTitle: string;
  setReportDateTitle: (val: string) => void;
}

export default function Header({
  onToggleSidebar,
  onExport,
  reportDateTitle,
  setReportDateTitle,
}: HeaderProps) {
  return (
    <header className="bg-white border-b border-zinc-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between sticky top-0 z-30 transition-all">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 text-zinc-600 hover:bg-zinc-100 rounded-md transition-colors mr-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
          id="sidebar-toggle-btn"
          aria-label="Toggle Navigation Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          {/* Editable Title input to make the report fully customizable */}
          <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200/80 rounded-md px-2.5 py-1">
            <span className="text-xs font-mono font-medium text-emerald-800 uppercase tracking-widest bg-emerald-100 px-1.5 py-0.5 rounded">
              AWS LIVE
            </span>
            <input
              type="text"
              value={reportDateTitle}
              onChange={(e) => setReportDateTitle(e.target.value)}
              className="font-semibold text-zinc-900 bg-transparent border-none p-0 focus:outline-none focus:ring-0 text-md sm:text-lg w-48 md:w-64"
              placeholder="Reporte Titulado"
              title="Personalizar título del reporte"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-3 sm:mt-0">
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
          <Calendar className="w-3.5 h-3.5 text-zinc-400" />
          <span>Último Sinc: Hoy</span>
        </div>
        <button
          onClick={onExport}
          className="inline-flex items-center justify-center gap-2 bg-[#4153c3] hover:bg-[#3142ab] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-all shadow-sm hover:shadow active:scale-98 cursor-pointer"
          id="export-report-btn"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Exportar Reporte</span>
        </button>
      </div>
    </header>
  );
}

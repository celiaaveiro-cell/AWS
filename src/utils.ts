import { MonthlyData } from './types';

export interface CalculatedRow {
  id: string;
  month: string;
  completedUsers: number;
  absoluteVariation: number | null; // null if first month
  percentVariation: number | null; // null if first month
}

/**
 * Computes statistical variations between consecutive months
 */
export function calculateVariations(data: MonthlyData[]): CalculatedRow[] {
  return data.map((item, index) => {
    if (index === 0) {
      return {
        id: item.id,
        month: item.month,
        completedUsers: item.completedUsers,
        absoluteVariation: null,
        percentVariation: null,
      };
    }

    const previous = data[index - 1];
    const absoluteVariation = item.completedUsers - previous.completedUsers;
    const percentVariation = previous.completedUsers === 0 
      ? 0 
      : parseFloat(((absoluteVariation / previous.completedUsers) * 100).toFixed(1));

    return {
      id: item.id,
      month: item.month,
      completedUsers: item.completedUsers,
      absoluteVariation,
      percentVariation,
    };
  });
}

/**
 * Formats large numbers with thousands separators
 */
export function formatNum(num: number): string {
  return new Intl.NumberFormat('es-PY').format(num);
}

/**
 * Generates and triggers downloading of the data in CSV format
 */
export function exportToCSV(data: MonthlyData[], metrics: any, activities: any[]) {
  let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
  
  // Section 1: General Metrics
  csvContent += "=== METRICAS DE LA PLATAFORMA ===\n";
  csvContent += `Meta Objetivo;${metrics.metaGoal}\n`;
  csvContent += `Meta Lograda;${metrics.metaAchieved}\n`;
  csvContent += `Porcentaje de Progreso;${((metrics.metaAchieved / metrics.metaGoal) * 100).toFixed(2)}%\n`;
  csvContent += `Total Registrados;${metrics.totalRegistered}\n`;
  csvContent += `Total Internos;${metrics.totalInternal}\n`;
  csvContent += `Total Externos;${metrics.totalExternal}\n\n`;

  // Section 2: Monthly Data
  csvContent += "=== DETALLE DE CRECIMIENTO MENSUAL ===\n";
  csvContent += "Mes;Usuarios Culminados;Variacion Absoluta;% Variacion\n";
  
  const calculated = calculateVariations(data);
  calculated.forEach(row => {
    const absVar = row.absoluteVariation === null ? "—" : (row.absoluteVariation >= 0 ? `+${row.absoluteVariation}` : row.absoluteVariation);
    const pctVar = row.percentVariation === null ? "—" : (row.percentVariation >= 0 ? `+${row.percentVariation}%` : `${row.percentVariation}%`);
    csvContent += `${row.month};${row.completedUsers};${absVar};${pctVar}\n`;
  });
  
  csvContent += "\n";

  // Section 3: Monthly Activities
  csvContent += "=== ACTIVIDADES RELEVANTES ===\n";
  csvContent += "Mes;Actividad;Descripcion;Impacto\n";
  activities.forEach(act => {
    csvContent += `${act.month};${act.title};"${act.description.replace(/"/g, '""')}";${act.colorTheme}\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `Reporte_AWS_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

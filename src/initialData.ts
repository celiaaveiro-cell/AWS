import { PlatformMetrics, MonthlyData, ExecutiveSummary, Activity } from './types';

export const defaultPlatformMetrics: PlatformMetrics = {
  metaGoal: 10000,
  metaAchieved: 1665,
  totalRegistered: 3744,
  totalInternal: 932,
  totalExternal: 732,
};

export const defaultMonthlyData: MonthlyData[] = [
  { id: '1', month: 'Enero', completedUsers: 487 },
  { id: '2', month: 'Febrero', completedUsers: 304 },
  { id: '3', month: 'Marzo', completedUsers: 264 },
  { id: '4', month: 'Abril', completedUsers: 766 },
  { id: '5', month: 'Mayo', completedUsers: 208 },
];

export const defaultExecutiveSummary: ExecutiveSummary = {
  performanceText: 'Sólido crecimiento en el segmento interno con una base de 932 usuarios completados.',
  insightKeyText: 'En abril se empezó a difundir internamente el curso, lo que resultó en un crecimiento significativo del 190.1%.',
};

export const defaultActivities: Activity[] = [
  {
    id: 'act-1',
    month: 'Enero',
    title: 'Lanzamiento Inicial',
    description: 'Lanzamiento inicial de la plataforma y configuración de KPIs.',
    colorTheme: 'blue',
  },
  {
    id: 'act-2',
    month: 'Febrero',
    title: 'Métricas de Seguimiento',
    description: 'Seguimiento de métricas y ajustes en la experiencia de usuario.',
    colorTheme: 'gray',
  },
  {
    id: 'act-3',
    month: 'Marzo',
    title: 'Optimización de Canales',
    description: 'Optimización de canales de comunicación y soporte técnico.',
    colorTheme: 'gray',
  },
  {
    id: 'act-4',
    month: 'Abril',
    title: 'Difusión Interna Masiva',
    description: 'Difusión Interna Masiva: Campaña estratégica en toda la organización.',
    colorTheme: 'green',
  },
  {
    id: 'act-5',
    month: 'Mayo',
    title: 'Consolidación de Resultados',
    description: 'Consolidación de resultados y preparación de reportes ejecutivos.',
    colorTheme: 'gray',
  },
];

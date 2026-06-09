export interface MonthlyData {
  id: string;
  month: string;
  completedUsers: number;
}

export interface ExecutiveSummary {
  performanceText: string;
  insightKeyText: string;
}

export interface Activity {
  id: string;
  month: string;
  title: string;
  description: string;
  colorTheme: 'teal' | 'gray' | 'blue' | 'green' | 'purple';
}

export interface PlatformMetrics {
  metaGoal: number;
  metaAchieved: number;
  totalRegistered: number;
  totalInternal: number;
  totalExternal: number;
}

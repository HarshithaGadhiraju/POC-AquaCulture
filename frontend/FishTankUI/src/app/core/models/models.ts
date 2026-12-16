export interface User {
  username: string;
  password: string;
  displayName: string;
}

export interface FishTank {
  id: string;
  name: string;
  type: string;
  status: 'Healthy' | 'Warning' | 'Critical';
  cropStartDate: string;
  owner: string;
  capacity: number;
  fishCount: number;
  waterParams: WaterParams;
  fishDetails: FishDetail[];
  feeding: FeedingInfo;
  alerts: AlertsHistory;
}

export interface WaterParams {
  temperature: number;
  ph: number;
  oxygen: number;
  ammonia: number;
  quality: 'Excellent' | 'Good' | 'Fair' | 'Poor';
}

export interface FishDetail {
  species: string;
  count: number;
  health: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  ageMonths: number;
}

export interface FeedingInfo {
  schedule: string;
  lastFeeding: string;
  nextFeeding: string;
  maintenanceStatus: 'Up to Date' | 'Due Soon' | 'Overdue';
}

export interface AlertsHistory {
  recentAlerts: Alert[];
  maintenanceHistory: string[];
  activityLogs: string[];
  notifications: string[];
}

export interface Alert {
  message: string;
  severity: 'info' | 'warning' | 'critical';
  date: string;
}

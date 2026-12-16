import { User, FishTank } from '../models/models';

export const MOCK_USERS: User[] = [
  { username: 'admin', password: 'admin123', displayName: 'Administrator' },
  { username: 'user1', password: 'user123', displayName: 'Alice Johnson' },
  { username: 'user2', password: 'user123', displayName: 'Bob Smith' },
];

export const MOCK_TANKS: FishTank[] = [
  {
    id: 'TK-001', name: 'Chevuru Prime', type: 'Freshwater', status: 'Healthy', cropStartDate: '2025-01-10', owner: 'admin',
    capacity: 40, fishCount: 18,
    waterParams: { temperature: 26.5, ph: 7.2, oxygen: 7.8, ammonia: 0.01, quality: 'Excellent' },
    fishDetails: [
      { species: 'Rohu', count: 10, health: 'Excellent', ageMonths: 8 },
      { species: 'Catla', count: 8, health: 'Good', ageMonths: 10 },
    ],
    feeding: { schedule: 'Twice Daily', lastFeeding: '2025-07-14 08:00', nextFeeding: '2025-07-14 18:00', maintenanceStatus: 'Up to Date' },
    alerts: {
      recentAlerts: [{ message: 'pH slightly elevated', severity: 'info', date: '2025-07-13' }],
      maintenanceHistory: ['2025-07-01: Full water change', '2025-06-15: Filter cleaned'],
      activityLogs: ['2025-07-14: Morning feeding completed', '2025-07-13: Water parameters checked'],
      notifications: ['Next maintenance due: 2025-07-20'],
    },
  },
  {
    id: 'TK-002', name: 'Chevuru Junior', type: 'Freshwater', status: 'Warning', cropStartDate: '2025-02-15', owner: 'admin',
    capacity: 30, fishCount: 14,
    waterParams: { temperature: 27.0, ph: 7.5, oxygen: 6.8, ammonia: 0.04, quality: 'Fair' },
    fishDetails: [
      { species: 'Rohu', count: 8, health: 'Good', ageMonths: 6 },
      { species: 'Mrigal', count: 6, health: 'Fair', ageMonths: 7 },
    ],
    feeding: { schedule: 'Twice Daily', lastFeeding: '2025-07-14 09:00', nextFeeding: '2025-07-14 19:00', maintenanceStatus: 'Due Soon' },
    alerts: {
      recentAlerts: [
        { message: 'Ammonia trace detected', severity: 'warning', date: '2025-07-13' },
        { message: 'Oxygen level dropping', severity: 'warning', date: '2025-07-12' },
      ],
      maintenanceHistory: ['2025-07-05: Partial water change', '2025-06-20: Filter checked'],
      activityLogs: ['2025-07-14: Feeding done', '2025-07-13: Water sample taken'],
      notifications: ['Water change due: 2025-07-16'],
    },
  },
  {
    id: 'TK-003', name: 'Achavaram Waters', type: 'Freshwater', status: 'Healthy', cropStartDate: '2025-03-05', owner: 'admin',
    capacity: 60, fishCount: 30,
    waterParams: { temperature: 26.0, ph: 7.0, oxygen: 8.2, ammonia: 0.0, quality: 'Good' },
    fishDetails: [
      { species: 'Catla', count: 15, health: 'Excellent', ageMonths: 12 },
      { species: 'Rohu', count: 15, health: 'Good', ageMonths: 10 },
    ],
    feeding: { schedule: 'Twice Daily', lastFeeding: '2025-07-14 08:30', nextFeeding: '2025-07-14 18:30', maintenanceStatus: 'Up to Date' },
    alerts: {
      recentAlerts: [],
      maintenanceHistory: ['2025-07-03: Water change 30%', '2025-06-18: Filter media replaced'],
      activityLogs: ['2025-07-14: Morning feeding', '2025-07-12: pH checked'],
      notifications: ['All systems normal'],
    },
  },
  {
    id: 'TK-004', name: 'Pillalu Tank', type: 'Freshwater', status: 'Critical', cropStartDate: '2025-04-20', owner: 'admin',
    capacity: 20, fishCount: 10,
    waterParams: { temperature: 29.0, ph: 8.1, oxygen: 5.5, ammonia: 0.15, quality: 'Poor' },
    fishDetails: [
      { species: 'Rohu', count: 6, health: 'Poor', ageMonths: 4 },
      { species: 'Catla', count: 4, health: 'Fair', ageMonths: 4 },
    ],
    feeding: { schedule: 'Once Daily', lastFeeding: '2025-07-14 10:00', nextFeeding: '2025-07-15 10:00', maintenanceStatus: 'Overdue' },
    alerts: {
      recentAlerts: [
        { message: 'Critical: High ammonia levels!', severity: 'critical', date: '2025-07-14' },
        { message: 'Oxygen critically low', severity: 'critical', date: '2025-07-13' },
      ],
      maintenanceHistory: ['2025-07-12: Emergency water change', '2025-07-10: Aerator checked'],
      activityLogs: ['2025-07-14: Emergency alert triggered', '2025-07-13: Water tested'],
      notifications: ['URGENT: Immediate maintenance required!'],
    },
  },
];

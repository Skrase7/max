export interface MockSettings {
  theme: string;
  language: string;
  timeFormat: string;
  notifyTaskAssigned: boolean;
  notifyTaskDueSoon: boolean;
  notifyTaskBlocked: boolean;
  dndUntil: string | null;
  workHoursEnabled: boolean;
  workDays: number[];
  workHoursStart: string;
  workHoursEnd: string;
}

export const MOCK_SETTINGS: Record<string, MockSettings> = {
  '11111111-1111-1111-1111-111111111111': {
    theme: 'light',
    language: 'ru',
    timeFormat: '24h',
    notifyTaskAssigned: true,
    notifyTaskDueSoon: true,
    notifyTaskBlocked: false,
    dndUntil: null,
    workHoursEnabled: true,
    workDays: [1, 2, 3, 4, 5],
    workHoursStart: '09:00',
    workHoursEnd: '18:00',
  },
  '22222222-2222-2222-2222-222222222222': {
    theme: 'dark',
    language: 'ru',
    timeFormat: '12h',
    notifyTaskAssigned: true,
    notifyTaskDueSoon: true,
    notifyTaskBlocked: true,
    dndUntil: null,
    workHoursEnabled: false,
    workDays: [1, 2, 3, 4, 5],
    workHoursStart: '09:00',
    workHoursEnd: '18:00',
  },
};

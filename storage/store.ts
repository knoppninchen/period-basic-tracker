import AsyncStorage from '@react-native-async-storage/async-storage';
import { Cycle, formatDate, todayStr } from './cycles';
import type { Locale } from '../i18n';

export type ThemeName = 'light-pink' | 'dark-blue';

export type Settings = {
  theme: ThemeName;
  averageWindow: number;
  defaultCycleLength: number;
  defaultBleedingLength: number;
  locale: Locale | null;
  welcomeShown: boolean;
  email: {
    enabled: boolean;
    frequency: 'weekly' | 'monthly';
    recipient: string | null;
  };
  upcomingReminder: {
    enabled: boolean;
    leadDays: number;
  };
};

export type Pregnancy = {
  startDate: string;
  registeredAt: string;
  endedAt?: string;
};

export type AppState = {
  cycles: Cycle[];
  pregnancy: Pregnancy | null;
  previousPregnancies: Pregnancy[];
  settings: Settings;
};

const KEY = 'app.state.v1';

export const DEFAULT_SETTINGS: Settings = {
  theme: 'light-pink',
  averageWindow: 6,
  defaultCycleLength: 28,
  defaultBleedingLength: 5,
  locale: null,
  welcomeShown: false,
  email: { enabled: false, frequency: 'monthly', recipient: null },
  upcomingReminder: { enabled: false, leadDays: 2 },
};

// Generate sample cycles for demo/screenshots
function generateSampleCycles(): Cycle[] {
  const today = new Date();
  const cycles: Cycle[] = [];

  // Cycle 1: ~3 months ago
  let date1 = new Date(today);
  date1.setMonth(date1.getMonth() - 3);
  date1.setDate(1);
  const start1 = formatDate(date1);
  const end1Date = new Date(date1);
  end1Date.setDate(end1Date.getDate() + 4);
  const end1 = formatDate(end1Date);
  const ov1Date = new Date(date1);
  ov1Date.setDate(ov1Date.getDate() + 13);
  const ov1 = formatDate(ov1Date);

  cycles.push({
    id: 'demo-1',
    bleedingStart: start1,
    bleedingEnd: end1,
    ovulationDate: ov1,
  });

  // Cycle 2: ~1 month ago
  let date2 = new Date(date1);
  date2.setDate(date2.getDate() + 28);
  const start2 = formatDate(date2);
  const end2Date = new Date(date2);
  end2Date.setDate(end2Date.getDate() + 4);
  const end2 = formatDate(end2Date);
  const ov2Date = new Date(date2);
  ov2Date.setDate(ov2Date.getDate() + 13);
  const ov2 = formatDate(ov2Date);

  cycles.push({
    id: 'demo-2',
    bleedingStart: start2,
    bleedingEnd: end2,
    ovulationDate: ov2,
  });

  // Cycle 3: Current month (just started)
  let date3 = new Date(date2);
  date3.setDate(date3.getDate() + 28);
  const start3 = formatDate(date3);
  const end3Date = new Date(date3);
  end3Date.setDate(end3Date.getDate() + 4);
  const end3 = formatDate(end3Date);
  const ov3Date = new Date(date3);
  ov3Date.setDate(ov3Date.getDate() + 13);
  const ov3 = formatDate(ov3Date);

  cycles.push({
    id: 'demo-3',
    bleedingStart: start3,
    bleedingEnd: end3,
    ovulationDate: ov3,
  });

  return cycles;
}

export const DEFAULT_STATE: AppState = {
  cycles: generateSampleCycles(),
  pregnancy: null,
  previousPregnancies: [],
  settings: DEFAULT_SETTINGS,
};

function parsePregnancy(input: any): Pregnancy | null {
  if (!input || typeof input !== 'object') return null;
  if (typeof input.startDate !== 'string') return null;
  return {
    startDate: input.startDate,
    registeredAt: typeof input.registeredAt === 'string' ? input.registeredAt : input.startDate,
    endedAt: typeof input.endedAt === 'string' ? input.endedAt : undefined,
  };
}

function mergeSettings(s: Partial<Settings> | undefined): Settings {
  if (!s) return DEFAULT_SETTINGS;
  return {
    ...DEFAULT_SETTINGS,
    ...s,
    email: { ...DEFAULT_SETTINGS.email, ...(s.email || {}) },
    upcomingReminder: {
      ...DEFAULT_SETTINGS.upcomingReminder,
      ...(s.upcomingReminder || {}),
    },
  };
}

function parsePreviousPregnancies(input: any): Pregnancy[] {
  if (!Array.isArray(input)) return [];
  return input.map(parsePregnancy).filter((p): p is Pregnancy => p !== null);
}

export async function loadState(): Promise<AppState> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      cycles: Array.isArray(parsed.cycles) ? parsed.cycles : [],
      pregnancy: parsePregnancy(parsed.pregnancy),
      previousPregnancies: parsePreviousPregnancies(parsed.previousPregnancies),
      settings: mergeSettings(parsed.settings),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export async function saveState(state: AppState): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}

export function validateImported(input: unknown): AppState | null {
  if (!input || typeof input !== 'object') return null;
  const obj = input as any;
  if (!Array.isArray(obj.cycles)) return null;
  for (const c of obj.cycles) {
    if (
      typeof c?.id !== 'string' ||
      typeof c?.bleedingStart !== 'string' ||
      (c?.bleedingEnd !== null && typeof c?.bleedingEnd !== 'string') ||
      (c?.ovulationDate !== null && typeof c?.ovulationDate !== 'string')
    ) {
      return null;
    }
  }
  return {
    cycles: obj.cycles,
    pregnancy: parsePregnancy(obj.pregnancy),
    previousPregnancies: parsePreviousPregnancies(obj.previousPregnancies),
    settings: mergeSettings(obj.settings),
  };
}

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
  locale: 'en',
  welcomeShown: true,
  email: { enabled: false, frequency: 'monthly', recipient: null },
  upcomingReminder: { enabled: false, leadDays: 2 },
};

// Generate sample cycles for demo/screenshots
function generateSampleCycles(): Cycle[] {
  const today = new Date();
  const cycles: Cycle[] = [];

  // Cycle lengths that vary slightly (26-30 days)
  const cycleLengths = [26, 28, 29, 27, 30, 28];

  // Last cycle starts last week (7 days ago)
  let currentDate = new Date(today);
  currentDate.setDate(currentDate.getDate() - 7);

  // Work backwards to find the start of the first cycle
  let totalDays = 0;
  for (let i = cycleLengths.length - 1; i > 0; i--) {
    totalDays += cycleLengths[i];
  }
  currentDate.setDate(currentDate.getDate() - totalDays);

  for (let i = 0; i < 6; i++) {
    const cycleLength = cycleLengths[i];
    const start = formatDate(currentDate);

    const endDate = new Date(currentDate);
    endDate.setDate(endDate.getDate() + 4);
    const end = formatDate(endDate);

    const ovDate = new Date(currentDate);
    ovDate.setDate(ovDate.getDate() + 13);
    const ov = formatDate(ovDate);

    cycles.push({
      id: `demo-${i + 1}`,
      bleedingStart: start,
      bleedingEnd: end,
      ovulationDate: ov,
    });

    // Move to next cycle
    currentDate.setDate(currentDate.getDate() + cycleLength);
  }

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

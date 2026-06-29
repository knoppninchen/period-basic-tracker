export type Cycle = {
  id: string;
  bleedingStart: string;
  bleedingEnd: string | null;
  ovulationDate: string | null;
};

export function parseDate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayStr(): string {
  return formatDate(new Date());
}

export function diffDays(a: string, b: string): number {
  const ms = parseDate(a).getTime() - parseDate(b).getTime();
  return Math.round(ms / 86400000);
}

export function addDays(s: string, n: number): string {
  const d = parseDate(s);
  d.setDate(d.getDate() + n);
  return formatDate(d);
}

export function sortedCycles(cycles: Cycle[]): Cycle[] {
  return [...cycles].sort((a, b) => a.bleedingStart.localeCompare(b.bleedingStart));
}

export function cycleLengths(cycles: Cycle[]): number[] {
  const sorted = sortedCycles(cycles);
  const out: number[] = [];
  for (let i = 1; i < sorted.length; i++) {
    out.push(diffDays(sorted[i].bleedingStart, sorted[i - 1].bleedingStart));
  }
  return out;
}

export function meanCycleLength(cycles: Cycle[], N: number): number | null {
  const lens = cycleLengths(cycles);
  if (lens.length < 1) return null;
  const slice = lens.slice(-N);
  const totalWeight = slice.reduce((s, _, i) => s + (i + 1), 0);
  return slice.reduce((s, v, i) => s + v * (i + 1), 0) / totalWeight;
}

export function bleedingLengths(cycles: Cycle[]): number[] {
  return sortedCycles(cycles)
    .filter((c) => c.bleedingEnd)
    .map((c) => diffDays(c.bleedingEnd!, c.bleedingStart) + 1);
}

export function meanBleedingLength(cycles: Cycle[], N: number): number | null {
  const lens = bleedingLengths(cycles);
  if (lens.length < 1) return null;
  const slice = lens.slice(-N);
  const totalWeight = slice.reduce((s, _, i) => s + (i + 1), 0);
  return slice.reduce((s, v, i) => s + v * (i + 1), 0) / totalWeight;
}

export function predictedNextStart(cycles: Cycle[], N: number): string | null {
  if (cycles.length < 2) return null;
  const sorted = sortedCycles(cycles);
  const last = sorted[sorted.length - 1].bleedingStart;
  const mean = meanCycleLength(cycles, N);
  if (mean === null) return null;
  return addDays(last, Math.round(mean));
}

export function predictedNextStartRange(
  cycles: Cycle[],
  N: number,
): { center: string; low: string; high: string } | null {
  const center = predictedNextStart(cycles, N);
  if (!center) return null;
  const sd = stdDev(cycleLengths(cycles).slice(-N));
  if (sd < 0.5) return null;
  const margin = Math.ceil(sd);
  return { center, low: addDays(center, -margin), high: addDays(center, margin) };
}

export function predictedOvulation(cycles: Cycle[], N: number): string | null {
  const next = predictedNextStart(cycles, N);
  if (!next) return null;
  return addDays(next, -14);
}

export function daysUntilNextPeriod(
  cycles: Cycle[],
  N: number,
  today: string,
): number | null {
  const next = predictedNextStart(cycles, N);
  if (!next) return null;
  return diffDays(next, today);
}

export function stdDev(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const sq = values.map((v) => (v - mean) ** 2);
  return Math.sqrt(sq.reduce((a, b) => a + b, 0) / values.length);
}

export function findCycleForOvulation(cycles: Cycle[], date: string): Cycle | null {
  const sorted = sortedCycles(cycles);
  let candidate: Cycle | null = null;
  for (const c of sorted) {
    if (c.bleedingStart <= date) candidate = c;
    else break;
  }
  return candidate;
}

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export const PREGNANCY_TOTAL_WEEKS = 40;

export function pregnancyWeekAndDay(
  startDate: string,
  today: string,
): { week: number; day: number; totalDays: number } {
  const totalDays = Math.max(0, diffDays(today, startDate));
  return { week: Math.floor(totalDays / 7), day: totalDays % 7, totalDays };
}

export function lastBleedingStart(cycles: Cycle[]): string | null {
  const sorted = sortedCycles(cycles);
  return sorted.length > 0 ? sorted[sorted.length - 1].bleedingStart : null;
}

export type DayEventInfo = {
  hasBleedingStart: boolean;
  hasBleedingEnd: boolean;
  hasOvulation: boolean;
  cycleId: string | null;
};

export function getDayEvents(cycles: Cycle[], date: string): DayEventInfo {
  let hasBleedingStart = false;
  let hasBleedingEnd = false;
  let hasOvulation = false;
  let cycleId: string | null = null;

  for (const c of cycles) {
    // Exact start match
    if (c.bleedingStart === date) {
      hasBleedingStart = true;
      cycleId = c.id;
    }
    // Exact end match or any day inside the bleeding range
    if (c.bleedingEnd && c.bleedingStart <= date && date <= c.bleedingEnd) {
      hasBleedingEnd = true;
      cycleId = cycleId ?? c.id;
      // Also expose the start so user can delete the whole cycle entry
      if (!hasBleedingStart) {
        hasBleedingStart = true;
        cycleId = c.id;
      }
    }
    if (c.ovulationDate === date) {
      hasOvulation = true;
      cycleId = cycleId ?? c.id;
    }
  }
  return { hasBleedingStart, hasBleedingEnd, hasOvulation, cycleId };
}

export function deleteBleedingStart(cycles: Cycle[], id: string): Cycle[] {
  return cycles.filter((c) => c.id !== id);
}

export function deleteBleedingEnd(cycles: Cycle[], id: string): Cycle[] {
  return cycles.map((c) => (c.id === id ? { ...c, bleedingEnd: null } : c));
}

export function deleteOvulation(cycles: Cycle[], id: string): Cycle[] {
  return cycles.map((c) => (c.id === id ? { ...c, ovulationDate: null } : c));
}

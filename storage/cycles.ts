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
  return slice.reduce((a, b) => a + b, 0) / slice.length;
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
  return slice.reduce((a, b) => a + b, 0) / slice.length;
}

export function predictedNextStart(cycles: Cycle[], N: number): string | null {
  if (cycles.length < 2) return null;
  const sorted = sortedCycles(cycles);
  const last = sorted[sorted.length - 1].bleedingStart;
  const mean = meanCycleLength(cycles, N);
  if (mean === null) return null;
  return addDays(last, Math.round(mean));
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

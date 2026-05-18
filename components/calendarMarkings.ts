import { Palette } from '../themes/palettes';
import {
  Cycle,
  addDays,
  meanBleedingLength,
  predictedNextStart,
  predictedOvulation,
  sortedCycles,
  lastBleedingStart,
} from '../storage/cycles';
import { Settings } from '../storage/store';

export type Markings = Record<
  string,
  { customStyles: { container: any; text: any } }
>;

const FERTILE_WINDOW_BEFORE_OV = 5;

export function buildMarkings(
  cycles: Cycle[],
  settings: Settings,
  palette: Palette,
  today: string,
  pregnant: boolean = false,
): Markings {
  const marks: Markings = {};

  const setMark = (date: string, container: any, text: any) => {
    marks[date] = { customStyles: { container, text } };
  };

  const setFertile = (date: string) => {
    if (marks[date]) return;
    setMark(
      date,
      { backgroundColor: palette.fertile, borderRadius: 18 },
      { color: palette.text },
    );
  };

  const setOvulationLight = (date: string) => {
    if (marks[date]) return;
    setMark(
      date,
      { backgroundColor: palette.ovulationLight, borderRadius: 18 },
      { color: palette.text },
    );
  };

  // Past/current bleeding + user-marked ovulation
  for (const c of sortedCycles(cycles)) {
    setMark(
      c.bleedingStart,
      { backgroundColor: palette.primary, borderRadius: 18 },
      { color: palette.buttonText, fontWeight: '700' },
    );
    if (c.bleedingEnd) {
      let d = c.bleedingStart;
      while (true) {
        d = addDays(d, 1);
        if (d > c.bleedingEnd) break;
        setMark(
          d,
          { backgroundColor: palette.primaryLight, borderRadius: 18 },
          { color: palette.text },
        );
      }
    }
    if (c.ovulationDate) {
      // 5 fertile days before, then solid ovulation day
      for (let i = FERTILE_WINDOW_BEFORE_OV; i >= 1; i--) {
        setFertile(addDays(c.ovulationDate, -i));
      }
      setMark(
        c.ovulationDate,
        { backgroundColor: palette.ovulation, borderRadius: 18 },
        { color: palette.buttonText, fontWeight: '700' },
      );
    }
  }

  if (!pregnant) {
    const nextStart = predictedNextStart(cycles, settings.averageWindow);
    if (nextStart) {
      const meanBleed = meanBleedingLength(cycles, settings.averageWindow);
      const bleedLen = Math.max(
        1,
        Math.round(meanBleed ?? settings.defaultBleedingLength),
      );
      for (let i = 0; i < bleedLen; i++) {
        const d = addDays(nextStart, i);
        if (marks[d]) continue;
        setMark(
          d,
          {
            borderWidth: 1.5,
            borderColor: i === 0 ? palette.primary : palette.primaryLight,
            borderRadius: 18,
          },
          { color: palette.textMuted },
        );
      }
    }

    // Only show predicted ovulation if the last cycle has no user-logged ovulation
    const lastStart = lastBleedingStart(cycles);
    const lastCycle = lastStart
      ? sortedCycles(cycles).find((c) => c.bleedingStart === lastStart)
      : null;
    const lastCycleHasOvulation = lastCycle?.ovulationDate != null;

    if (!lastCycleHasOvulation) {
      const predOv = predictedOvulation(cycles, settings.averageWindow);
      if (predOv) {
        for (let i = FERTILE_WINDOW_BEFORE_OV; i >= 1; i--) {
          setFertile(addDays(predOv, -i));
        }
        setOvulationLight(predOv);
      }
    }
  }

  if (marks[today]) {
    marks[today].customStyles.container = {
      ...marks[today].customStyles.container,
      borderWidth: 2,
      borderColor: palette.today,
    };
  } else {
    setMark(
      today,
      { borderWidth: 2, borderColor: palette.today, borderRadius: 18 },
      { color: palette.text, fontWeight: '700' },
    );
  }

  return marks;
}

import { Palette } from '../themes/palettes';
import {
  Cycle,
  addDays,
  meanBleedingLength,
  predictedNextStart,
  predictedOvulation,
  sortedCycles,
} from '../storage/cycles';
import { Settings } from '../storage/store';

export type Markings = Record<
  string,
  { customStyles: { container: any; text: any } }
>;

export function buildMarkings(
  cycles: Cycle[],
  settings: Settings,
  palette: Palette,
  today: string,
): Markings {
  const marks: Markings = {};

  const setMark = (
    date: string,
    container: any,
    text: any,
  ) => {
    marks[date] = { customStyles: { container, text } };
  };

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
      setMark(
        c.ovulationDate,
        { backgroundColor: palette.ovulation, borderRadius: 18 },
        { color: palette.buttonText, fontWeight: '700' },
      );
    }
  }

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

  const predOv = predictedOvulation(cycles, settings.averageWindow);
  if (predOv && !marks[predOv]) {
    setMark(
      predOv,
      { backgroundColor: palette.ovulationLight, borderRadius: 18 },
      { color: palette.text },
    );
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

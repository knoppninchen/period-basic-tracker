import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import EventButtons, { EventType } from '../components/EventButtons';
import LogEventModal from '../components/LogEventModal';
import NextPeriodCard from '../components/NextPeriodCard';
import { buildMarkings } from '../components/calendarMarkings';
import {
  Cycle,
  daysUntilNextPeriod,
  findCycleForOvulation,
  newId,
  sortedCycles,
  todayStr,
} from '../storage/cycles';
import { useApp } from '../themes/ThemeContext';
import { rescheduleUpcomingReminder } from '../notifications/scheduler';
import { refreshAllWidgets } from '../widget/refreshWidget';

export default function HomeScreen() {
  const { state, setState, palette, t, locale } = useApp();
  const [modalType, setModalType] = useState<EventType | null>(null);

  const today = todayStr();
  const markings = useMemo(
    () => buildMarkings(state.cycles, state.settings, palette, today),
    [state.cycles, state.settings, palette, today],
  );
  const daysUntil = daysUntilNextPeriod(state.cycles, state.settings.averageWindow, today);

  async function handleConfirm(date: string) {
    let cycles: Cycle[] = state.cycles.slice();
    if (modalType === 'start') {
      cycles.push({ id: newId(), bleedingStart: date, bleedingEnd: null, ovulationDate: null });
    } else if (modalType === 'end') {
      const sorted = sortedCycles(cycles);
      for (let i = sorted.length - 1; i >= 0; i--) {
        if (!sorted[i].bleedingEnd && sorted[i].bleedingStart <= date) {
          const id = sorted[i].id;
          cycles = cycles.map((c) => (c.id === id ? { ...c, bleedingEnd: date } : c));
          break;
        }
      }
    } else if (modalType === 'ovulation') {
      const target = findCycleForOvulation(cycles, date);
      if (target) {
        cycles = cycles.map((c) => (c.id === target.id ? { ...c, ovulationDate: date } : c));
      }
    }
    const nextState = { ...state, cycles };
    await setState(nextState);
    setModalType(null);
    rescheduleUpcomingReminder(nextState).catch(() => {});
    refreshAllWidgets().catch(() => {});
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <NextPeriodCard days={daysUntil} palette={palette} t={t} />
        <View style={[styles.calendarWrap, { borderColor: palette.border, backgroundColor: palette.surface }]}>
          <Calendar
            key={locale}
            markingType="custom"
            markedDates={markings}
            theme={{
              calendarBackground: palette.surface,
              dayTextColor: palette.text,
              monthTextColor: palette.text,
              textDisabledColor: palette.textMuted,
              arrowColor: palette.primary,
              textSectionTitleColor: palette.textMuted,
            }}
          />
        </View>
        <EventButtons palette={palette} t={t} onPress={setModalType} />
        <View style={{ height: 24 }} />
      </ScrollView>
      <LogEventModal
        visible={modalType !== null}
        type={modalType}
        palette={palette}
        t={t}
        onCancel={() => setModalType(null)}
        onConfirm={handleConfirm}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 16,
    paddingTop: 24,
  },
  calendarWrap: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
});

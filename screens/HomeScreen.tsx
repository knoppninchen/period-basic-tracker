import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import DeleteEventModal from '../components/DeleteEventModal';
import EventButtons, { EventType } from '../components/EventButtons';
import LogFromDayModal from '../components/LogFromDayModal';
import LogEventModal from '../components/LogEventModal';
import NextPeriodCard from '../components/NextPeriodCard';
import PregnancyCard from '../components/PregnancyCard';
import PredictionCard from '../components/PredictionCard';
import RegisterPregnancyModal from '../components/RegisterPregnancyModal';
import WelcomeModal from '../components/WelcomeModal';
import { buildMarkings } from '../components/calendarMarkings';
import {
  Cycle,
  DayEventInfo,
  addDays,
  deleteBleedingEnd,
  deleteBleedingStart,
  deleteOvulation,
  daysUntilNextPeriod,
  findCycleForOvulation,
  getDayEvents,
  lastBleedingStart,
  meanBleedingLength,
  meanCycleLength,
  newId,
  pregnancyWeekAndDay,
  predictedOvulation,
  sortedCycles,
  todayStr,
} from '../storage/cycles';
import { useApp } from '../themes/ThemeContext';
import { rescheduleUpcomingReminder } from '../notifications/scheduler';
import { refreshAllWidgets } from '../widget/refreshWidget';

export default function HomeScreen() {
  const { state, setState, palette, t, locale } = useApp();
  const [modalType, setModalType] = useState<EventType | null>(null);
  const [pregnancyModalOpen, setPregnancyModalOpen] = useState(false);
  const [deleteInfo, setDeleteInfo] = useState<{ date: string; info: DayEventInfo } | null>(null);
  const [logFromDay, setLogFromDay] = useState<string | null>(null);
  const [calendarResetKey, setCalendarResetKey] = useState(0);
  const [displayedMonth, setDisplayedMonth] = useState(todayStr().slice(0, 7));

  const today = todayStr();
  const pregnant = state.pregnancy !== null;
  const markings = useMemo(
    () => buildMarkings(state.cycles, state.settings, palette, today, pregnant),
    [state.cycles, state.settings, palette, today, pregnant],
  );
  const daysUntil = daysUntilNextPeriod(state.cycles, state.settings.averageWindow, today);
  const nextOvulation = predictedOvulation(state.cycles, state.settings.averageWindow);
  const cycleLength = meanCycleLength(state.cycles, state.settings.averageWindow);
  const pregnancyProgress = state.pregnancy
    ? pregnancyWeekAndDay(state.pregnancy.startDate, today)
    : null;

  const showWelcome = !state.settings.welcomeShown;

  function notifyAlert(title: string, msg: string) {
    if (Platform.OS === 'web') {
      window.alert(`${title}\n\n${msg}`);
    } else {
      Alert.alert(title, msg);
    }
  }

  async function confirm(title: string, msg: string, confirmLabel: string): Promise<boolean> {
    if (Platform.OS === 'web') {
      return window.confirm(`${title}\n\n${msg}`);
    }
    return await new Promise<boolean>((resolve) => {
      Alert.alert(title, msg, [
        { text: t('modal_cancel'), style: 'cancel', onPress: () => resolve(false) },
        { text: confirmLabel, style: 'destructive', onPress: () => resolve(true) },
      ]);
    });
  }

  async function dismissWelcome() {
    await setState({ ...state, settings: { ...state.settings, welcomeShown: true } });
  }

  async function handleConfirm(date: string) {
    let cycles: Cycle[] = state.cycles.slice();
    if (modalType === 'start') {
      const meanBl = meanBleedingLength(state.cycles, state.settings.averageWindow)
        ?? state.settings.defaultBleedingLength;
      const predictedEnd = addDays(date, Math.round(meanBl) - 1);
      cycles.push({ id: newId(), bleedingStart: date, bleedingEnd: predictedEnd, ovulationDate: null });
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

  function handleDayPress(day: { dateString: string }) {
    const info = getDayEvents(state.cycles, day.dateString);
    if (info.hasBleedingStart || info.hasBleedingEnd || info.hasOvulation) {
      setDeleteInfo({ date: day.dateString, info });
    } else if (day.dateString <= today) {
      setLogFromDay(day.dateString);
    }
  }

  async function handleLogFromDay(type: EventType, date: string) {
    setLogFromDay(null);
    let cycles = state.cycles.slice();
    if (type === 'start') {
      const meanBl = meanBleedingLength(state.cycles, state.settings.averageWindow)
        ?? state.settings.defaultBleedingLength;
      const predictedEnd = addDays(date, Math.round(meanBl) - 1);
      cycles.push({ id: newId(), bleedingStart: date, bleedingEnd: predictedEnd, ovulationDate: null });
    } else if (type === 'end') {
      const sorted = sortedCycles(cycles);
      for (let i = sorted.length - 1; i >= 0; i--) {
        if (!sorted[i].bleedingEnd && sorted[i].bleedingStart <= date) {
          const id = sorted[i].id;
          cycles = cycles.map((c) => (c.id === id ? { ...c, bleedingEnd: date } : c));
          break;
        }
      }
    } else if (type === 'ovulation') {
      const target = findCycleForOvulation(cycles, date);
      if (target) {
        cycles = cycles.map((c) => (c.id === target.id ? { ...c, ovulationDate: date } : c));
      }
    }
    const nextState = { ...state, cycles };
    await setState(nextState);
    rescheduleUpcomingReminder(nextState).catch(() => {});
    refreshAllWidgets().catch(() => {});
  }

  async function handleDelete(kind: 'bleedingStart' | 'bleedingEnd' | 'ovulation') {
    if (!deleteInfo) return;
    const id = deleteInfo.info.cycleId!;
    let cycles: Cycle[];
    if (kind === 'bleedingStart') {
      cycles = deleteBleedingStart(state.cycles, id);
    } else if (kind === 'bleedingEnd') {
      cycles = deleteBleedingEnd(state.cycles, id);
    } else {
      cycles = deleteOvulation(state.cycles, id);
    }
    const nextState = { ...state, cycles };
    await setState(nextState);
    setDeleteInfo(null);
    rescheduleUpcomingReminder(nextState).catch(() => {});
    refreshAllWidgets().catch(() => {});
  }

  function openPregnancyModal() {
    if (lastBleedingStart(state.cycles) === null) {
      notifyAlert(t('pregnancy_no_cycle_title'), t('pregnancy_no_cycle_body'));
      return;
    }
    setPregnancyModalOpen(true);
  }

  async function confirmPregnancy(lmp: string) {
    const nextState = {
      ...state,
      pregnancy: { startDate: lmp, registeredAt: today },
    };
    await setState(nextState);
    setPregnancyModalOpen(false);
    rescheduleUpcomingReminder(nextState).catch(() => {});
    refreshAllWidgets().catch(() => {});
  }

  async function endPregnancy() {
    const ok = await confirm(
      t('pregnancy_end_confirm_title'),
      t('pregnancy_end_confirm_body'),
      t('pregnancy_end_btn'),
    );
    if (!ok) return;
    const ended = state.pregnancy
      ? { ...state.pregnancy, endedAt: today }
      : null;
    const nextState = {
      ...state,
      pregnancy: null,
      previousPregnancies: ended
        ? [...(state.previousPregnancies ?? []), ended]
        : state.previousPregnancies ?? [],
    };
    await setState(nextState);
    rescheduleUpcomingReminder(nextState).catch(() => {});
    refreshAllWidgets().catch(() => {});
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {pregnant && pregnancyProgress ? (
          <PregnancyCard
            week={pregnancyProgress.week}
            day={pregnancyProgress.day}
            palette={palette}
            t={t}
            onEnd={endPregnancy}
          />
        ) : (
          <NextPeriodCard days={daysUntil} palette={palette} t={t} />
        )}
        <View style={[styles.calendarWrap, { borderColor: palette.border, backgroundColor: palette.surface }]}>
          <Calendar
            key={`${locale}-${calendarResetKey}`}
            firstDay={1}
            enableSwipeMonths
            markingType="custom"
            markedDates={markings}
            onDayPress={handleDayPress}
            onMonthChange={(m) => setDisplayedMonth(m.dateString.slice(0, 7))}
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
        {displayedMonth !== today.slice(0, 7) && (
          <Pressable
            onPress={() => { setCalendarResetKey(k => k + 1); setDisplayedMonth(today.slice(0, 7)); }}
            style={({ pressed }) => [styles.todayBtn, { borderColor: palette.primary, opacity: pressed ? 0.7 : 1 }]}
          >
            <Text style={[styles.todayBtnText, { color: palette.primary }]}>← Today</Text>
          </Pressable>
        )}

        {/* Calendar legend */}
        <View style={[styles.legend, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: palette.primary }]} />
            <Text style={[styles.legendText, { color: palette.text }]}>Period</Text>
            <View style={[styles.legendDot, { backgroundColor: palette.ovulation }]} />
            <Text style={[styles.legendText, { color: palette.text }]}>Ovulation</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: palette.fertile }]} />
            <Text style={[styles.legendText, { color: palette.text }]}>Fertile window</Text>
            <View style={[styles.legendDot, { borderWidth: 2, borderColor: palette.primary, backgroundColor: 'transparent' }]} />
            <Text style={[styles.legendText, { color: palette.text }]}>Predicted</Text>
          </View>
        </View>

        <EventButtons palette={palette} t={t} onPress={setModalType} pregnant={pregnant} />
        {!pregnant && (
          <Pressable
            onPress={openPregnancyModal}
            style={({ pressed }) => [
              styles.pregnancyBtn,
              { borderColor: palette.ovulation, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={[styles.pregnancyBtnText, { color: palette.ovulation }]}>
              {t('pregnancy_register_btn')}
            </Text>
          </Pressable>
        )}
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
      <RegisterPregnancyModal
        visible={pregnancyModalOpen}
        initialDate={lastBleedingStart(state.cycles)}
        palette={palette}
        t={t}
        onCancel={() => setPregnancyModalOpen(false)}
        onConfirm={confirmPregnancy}
      />
      {deleteInfo && (
        <DeleteEventModal
          visible={true}
          dayInfo={deleteInfo.info}
          palette={palette}
          t={t}
          onDelete={handleDelete}
          onCancel={() => setDeleteInfo(null)}
        />
      )}
      {logFromDay && (
        <LogFromDayModal
          visible={true}
          date={logFromDay}
          palette={palette}
          t={t}
          pregnant={pregnant}
          onSelect={handleLogFromDay}
          onCancel={() => setLogFromDay(null)}
        />
      )}
      {/* Commented out for screenshots - showing rating popup during review */}
      {/* <WelcomeModal
        visible={showWelcome}
        palette={palette}
        t={t}
        onDismiss={dismissWelcome}
      /> */}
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
  legend: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  legendText: {
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
  todayBtn: {
    alignSelf: 'center',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderWidth: 1,
    borderRadius: 20,
  },
  todayBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  pregnancyBtn: {
    marginTop: 14,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  pregnancyBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});

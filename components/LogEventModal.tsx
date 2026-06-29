import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Palette } from '../themes/palettes';
import { addDays, todayStr } from '../storage/cycles';
import { EventType } from './EventButtons';
import { T, MessageKey } from '../i18n';

type Props = {
  visible: boolean;
  type: EventType | null;
  palette: Palette;
  t: T;
  onCancel: () => void;
  onConfirm: (date: string) => void;
};

const TITLE_KEYS: Record<EventType, MessageKey> = {
  start: 'modal_title_start',
  end: 'modal_title_end',
  ovulation: 'modal_title_ovulation',
};

const QUICK_OFFSETS = [0, 1, 2, 3, 4, 5, 6];

function offsetLabel(offset: number, t: T): string {
  if (offset === 0) return t('modal_quick_today');
  if (offset === 1) return t('modal_quick_yesterday');
  return t('modal_quick_days_ago', { n: offset });
}

export default function LogEventModal({ visible, type, palette, t, onCancel, onConfirm }: Props) {
  const today = todayStr();
  const [picked, setPicked] = useState<string>(today);
  const [showCalendar, setShowCalendar] = useState(false);

  React.useEffect(() => {
    if (visible) {
      setPicked(today);
      setShowCalendar(false);
    }
  }, [visible, today]);

  if (!type) return null;

  const pickedOffset = QUICK_OFFSETS.find(o => addDays(today, -o) === picked);
  const isQuickPick = pickedOffset !== undefined;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.title, { color: palette.text }]}>{t(TITLE_KEYS[type])}</Text>

          {/* Quick-pick chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipScroll}
            contentContainerStyle={styles.chipRow}
          >
            {QUICK_OFFSETS.map((offset) => {
              const date = addDays(today, -offset);
              const active = picked === date && isQuickPick;
              return (
                <Pressable
                  key={offset}
                  onPress={() => { setPicked(date); setShowCalendar(false); }}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? palette.primary : palette.surfaceAlt,
                      borderColor: active ? palette.primary : palette.border,
                    },
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? palette.buttonText : palette.text }]}>
                    {offsetLabel(offset, t)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Toggle calendar for older dates */}
          <Pressable
            onPress={() => setShowCalendar(v => !v)}
            style={({ pressed }) => [styles.calendarToggle, { opacity: pressed ? 0.7 : 1 }]}
          >
            <Text style={[styles.calendarToggleText, { color: palette.primary }]}>
              {showCalendar ? t('modal_hide_calendar') : t('modal_pick_older')}
            </Text>
          </Pressable>

          {showCalendar && (
            <Calendar
              current={picked}
              maxDate={today}
              onDayPress={(d) => setPicked(d.dateString)}
              markedDates={{
                [picked]: {
                  selected: true,
                  selectedColor: palette.primary,
                  selectedTextColor: palette.buttonText,
                },
              }}
              theme={{
                calendarBackground: palette.surface,
                dayTextColor: palette.text,
                monthTextColor: palette.text,
                textDisabledColor: palette.textMuted,
                todayTextColor: palette.primary,
                arrowColor: palette.primary,
                textSectionTitleColor: palette.textMuted,
              }}
            />
          )}

          <Text style={[styles.picked, { color: palette.textMuted }]}>{t('modal_picked', { date: picked })}</Text>

          <View style={styles.row}>
            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: palette.surfaceAlt, opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <Text style={[styles.btnText, { color: palette.text }]}>{t('modal_cancel')}</Text>
            </Pressable>
            <Pressable
              onPress={() => onConfirm(picked)}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.btnText, { color: palette.buttonText }]}>{t('modal_save')}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  chipScroll: { flexGrow: 0 },
  chipRow: { gap: 8, paddingVertical: 4 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  chipText: { fontSize: 14, fontWeight: '600' },
  calendarToggle: { alignSelf: 'center', marginTop: 10 },
  calendarToggleText: { fontSize: 13, fontWeight: '600', textDecorationLine: 'underline' },
  picked: { fontSize: 13, marginTop: 10, textAlign: 'center' },
  row: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btn: { flex: 1, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  btnText: { fontSize: 15, fontWeight: '700' },
});

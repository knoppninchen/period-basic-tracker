import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Palette } from '../themes/palettes';
import { todayStr } from '../storage/cycles';
import { EventType } from './EventButtons';

type Props = {
  visible: boolean;
  type: EventType | null;
  palette: Palette;
  onCancel: () => void;
  onConfirm: (date: string) => void;
};

const TITLES: Record<EventType, string> = {
  start: 'Start of bleeding',
  end: 'End of bleeding',
  ovulation: 'Ovulation',
};

export default function LogEventModal({ visible, type, palette, onCancel, onConfirm }: Props) {
  const today = todayStr();
  const [picked, setPicked] = useState<string>(today);

  React.useEffect(() => {
    if (visible) setPicked(today);
  }, [visible, today]);

  if (!type) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.title, { color: palette.text }]}>{TITLES[type]}</Text>
          <Text style={[styles.subtitle, { color: palette.textMuted }]}>
            Defaults to today. Tap a previous day to backdate.
          </Text>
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
          <Text style={[styles.picked, { color: palette.text }]}>Picked: {picked}</Text>
          <View style={styles.row}>
            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: palette.surfaceAlt, opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <Text style={[styles.btnText, { color: palette.text }]}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={() => onConfirm(picked)}
              style={({ pressed }) => [
                styles.btn,
                { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.btnText, { color: palette.buttonText }]}>Save</Text>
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    marginBottom: 12,
  },
  picked: {
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  btn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});

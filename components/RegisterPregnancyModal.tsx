import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';
import { todayStr } from '../storage/cycles';

type Props = {
  visible: boolean;
  initialDate: string | null;
  palette: Palette;
  t: T;
  onCancel: () => void;
  onConfirm: (date: string) => void;
};

export default function RegisterPregnancyModal({
  visible,
  initialDate,
  palette,
  t,
  onCancel,
  onConfirm,
}: Props) {
  const today = todayStr();
  const [picked, setPicked] = useState<string>(initialDate ?? today);

  useEffect(() => {
    if (visible) setPicked(initialDate ?? today);
  }, [visible, initialDate, today]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <ScrollView>
            <Text style={[styles.title, { color: palette.text }]}>{t('pregnancy_modal_title')}</Text>
            <Text style={[styles.note, { color: palette.textMuted }]}>
              {t('pregnancy_modal_note')}
            </Text>
            <Text style={[styles.lmpLabel, { color: palette.text }]}>
              {t('pregnancy_modal_lmp_label')} {picked}
            </Text>
            <Calendar
              current={picked}
              maxDate={today}
              onDayPress={(d) => setPicked(d.dateString)}
              markedDates={{
                [picked]: {
                  selected: true,
                  selectedColor: palette.ovulation,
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
          </ScrollView>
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
                { backgroundColor: palette.ovulation, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.btnText, { color: palette.buttonText }]}>
                {t('pregnancy_modal_confirm')}
              </Text>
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
    maxHeight: '90%',
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 6 },
  note: { fontSize: 13, marginBottom: 12, lineHeight: 18 },
  lmpLabel: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btn: { flex: 1, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  btnText: { fontSize: 15, fontWeight: '700' },
});

import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';
import { DayEventInfo } from '../storage/cycles';

type Props = {
  visible: boolean;
  dayInfo: DayEventInfo;
  palette: Palette;
  t: T;
  onDelete: (kind: 'bleedingStart' | 'bleedingEnd' | 'ovulation') => void;
  onCancel: () => void;
};

export default function DeleteEventModal({ visible, dayInfo, palette, t, onDelete, onCancel }: Props) {
  const options: { kind: 'bleedingStart' | 'bleedingEnd' | 'ovulation'; label: string }[] = [];
  if (dayInfo.hasBleedingStart) options.push({ kind: 'bleedingStart', label: t('delete_bleeding_start') });
  if (dayInfo.hasBleedingEnd) options.push({ kind: 'bleedingEnd', label: t('delete_bleeding_end') });
  if (dayInfo.hasOvulation) options.push({ kind: 'ovulation', label: t('delete_ovulation') });

  if (options.length === 0) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={[styles.sheet, { backgroundColor: palette.surface }]} onPress={() => {}}>
          <Text style={[styles.title, { color: palette.text }]}>{t('delete_event_title')}</Text>
          {options.map(({ kind, label }) => (
            <Pressable
              key={kind}
              onPress={() => onDelete(kind)}
              style={({ pressed }) => [
                styles.option,
                { borderColor: palette.primary, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.optionText, { color: palette.primary }]}>{label}</Text>
            </Pressable>
          ))}
          <Pressable
            onPress={onCancel}
            style={({ pressed }) => [styles.cancelBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.cancelText, { color: palette.textMuted }]}>{t('modal_cancel')}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  sheet: {
    width: '100%',
    borderRadius: 20,
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  option: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
  },
  cancelBtn: {
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  cancelText: {
    fontSize: 15,
  },
});

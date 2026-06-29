import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';
import { EventType } from './EventButtons';

type Props = {
  visible: boolean;
  date: string;
  palette: Palette;
  t: T;
  pregnant: boolean;
  onSelect: (type: EventType, date: string) => void;
  onCancel: () => void;
};

export default function LogFromDayModal({ visible, date, palette, t, pregnant, onSelect, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.title, { color: palette.text }]}>{t('log_from_day_title')}</Text>
          <Text style={[styles.date, { color: palette.textMuted }]}>{date}</Text>

          <Pressable
            onPress={() => onSelect('start', date)}
            style={({ pressed }) => [styles.btn, { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 }]}
          >
            <Text style={[styles.btnText, { color: palette.buttonText }]}>{t('modal_title_start')}</Text>
          </Pressable>

          <Pressable
            onPress={() => onSelect('end', date)}
            style={({ pressed }) => [styles.btn, { backgroundColor: palette.primaryLight, opacity: pressed ? 0.85 : 1 }]}
          >
            <Text style={[styles.btnText, { color: palette.text }]}>{t('modal_title_end')}</Text>
          </Pressable>

          {!pregnant && (
            <Pressable
              onPress={() => onSelect('ovulation', date)}
              style={({ pressed }) => [styles.btn, { backgroundColor: palette.ovulation, opacity: pressed ? 0.85 : 1 }]}
            >
              <Text style={[styles.btnText, { color: palette.buttonText }]}>{t('modal_title_ovulation')}</Text>
            </Pressable>
          )}

          <Pressable
            onPress={onCancel}
            style={({ pressed }) => [styles.cancelBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.cancelText, { color: palette.textMuted }]}>{t('modal_cancel')}</Text>
          </Pressable>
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
    padding: 32,
  },
  card: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    gap: 10,
  },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 2 },
  date: { fontSize: 14, marginBottom: 4 },
  btn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnText: { fontSize: 15, fontWeight: '700' },
  cancelBtn: { alignItems: 'center', paddingVertical: 8, marginTop: 2 },
  cancelText: { fontSize: 14 },
});

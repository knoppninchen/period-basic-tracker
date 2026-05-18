import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';
import { PREGNANCY_TOTAL_WEEKS } from '../storage/cycles';

type Props = {
  week: number;
  day: number;
  palette: Palette;
  t: T;
  onEnd: () => void;
};

export default function PregnancyCard({ week, day, palette, t, onEnd }: Props) {
  const past = week >= PREGNANCY_TOTAL_WEEKS;
  const label = week === 1 ? t('pregnancy_card_label_one') : t('pregnancy_card_label_other');
  const extra = day > 0
    ? day === 1 ? t('pregnancy_card_extra_one', { d: day }) : t('pregnancy_card_extra_other', { d: day })
    : '';

  return (
    <View style={[styles.card, { backgroundColor: palette.ovulation }]}>
      <Text style={[styles.big, { color: palette.buttonText }]}>{week}</Text>
      <Text style={[styles.label, { color: palette.buttonText }]}>{label}</Text>
      <Text style={[styles.sub, { color: palette.buttonText }]}>
        {t('pregnancy_card_of')}
        {extra ? `  ${extra}` : ''}
      </Text>
      {past && (
        <Text style={[styles.note, { color: palette.buttonText }]}>
          {t('pregnancy_card_done')}
        </Text>
      )}
      <Pressable
        onPress={onEnd}
        style={({ pressed }) => [
          styles.endBtn,
          { borderColor: palette.buttonText, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Text style={[styles.endBtnText, { color: palette.buttonText }]}>
          {t('pregnancy_end_btn')}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  big: {
    fontSize: 56,
    fontWeight: '800',
    lineHeight: 64,
  },
  label: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.95,
  },
  sub: {
    fontSize: 12,
    marginTop: 2,
    opacity: 0.85,
  },
  note: {
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.95,
  },
  endBtn: {
    marginTop: 16,
    borderWidth: 1.5,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  endBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
});

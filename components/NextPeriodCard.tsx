import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';

type Props = {
  days: number | null;
  palette: Palette;
  t: T;
};

export default function NextPeriodCard({ days, palette, t }: Props) {
  const insufficient = days === null;
  const overdue = !insufficient && days < 0;
  const isToday = !insufficient && days === 0;

  let big: string;
  let label: string;
  if (insufficient) {
    big = t('none_dash');
    label = t('next_period_card_empty');
  } else if (isToday) {
    big = t('next_period_today');
    label = t('next_period_today_label');
  } else if (overdue) {
    big = t('next_period_overdue', { n: -days });
    label = t('next_period_overdue_label');
  } else {
    big = t('next_period_days', { n: days });
    label =
      days === 1
        ? t('next_period_days_label_one')
        : t('next_period_days_label_other');
  }

  return (
    <View style={[styles.card, { backgroundColor: palette.primary }]}>
      <Text style={[styles.big, { color: palette.buttonText }]}>{big}</Text>
      <Text style={[styles.label, { color: palette.buttonText }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  big: {
    fontSize: 44,
    fontWeight: '800',
    lineHeight: 52,
  },
  label: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.9,
  },
});

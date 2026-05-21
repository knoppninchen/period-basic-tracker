import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';
import { T } from '../i18n';
import { addDays } from '../storage/cycles';

type Props = {
  nextOvulation: string | null;
  cycleLength: number | null;
  today: string;
  palette: Palette;
  t: T;
};

export default function PredictionCard({
  nextOvulation,
  cycleLength,
  today,
  palette,
  t,
}: Props) {
  if (!nextOvulation || !cycleLength) {
    return null;
  }

  const daysUntilOv = parseInt(nextOvulation) - parseInt(today);
  const ovulationDaysNum = Math.ceil(
    (new Date(nextOvulation).getTime() - new Date(today).getTime()) / 86400000,
  );

  // Fertile window: 5 days before ovulation to ovulation day
  const fertileStart = addDays(nextOvulation, -5);
  const fertileEnd = nextOvulation;

  return (
    <View style={[styles.card, { backgroundColor: palette.ovulation }]}>
      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={[styles.value, { color: palette.buttonText }]}>
            {ovulationDaysNum >= 0 ? ovulationDaysNum : '—'}
          </Text>
          <Text style={[styles.label, { color: palette.buttonText }]}>
            {t('prediction_ovulation_days') || 'Days to ovulation'}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.col}>
          <Text style={[styles.label, { color: palette.buttonText, marginBottom: 4 }]}>
            {t('prediction_fertile_window') || 'Fertile window'}
          </Text>
          <Text style={[styles.dates, { color: palette.buttonText }]}>
            {fertileStart.split('-').slice(1).join('/')} – {fertileEnd.split('-').slice(1).join('/')}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 12,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  col: {
    flex: 1,
    alignItems: 'center',
  },
  value: {
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 44,
  },
  label: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.9,
    textAlign: 'center',
  },
  dates: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  divider: {
    width: 1.5,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 12,
  },
});

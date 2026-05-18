import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';

type Props = {
  days: number | null;
  palette: Palette;
};

export default function NextPeriodCard({ days, palette }: Props) {
  const insufficient = days === null;
  const overdue = !insufficient && days < 0;
  const today = !insufficient && days === 0;

  let big: string;
  let label: string;
  if (insufficient) {
    big = '—';
    label = 'Log 2 cycles to see prediction';
  } else if (today) {
    big = 'today';
    label = 'Next period predicted';
  } else if (overdue) {
    big = `${-days}d`;
    label = 'overdue';
  } else {
    big = `${days}`;
    label = days === 1 ? 'day until next period' : 'days until next period';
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
    opacity: 0.9,
  },
});

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import TrendChart from '../components/TrendChart';
import { bleedingLengths, cycleLengths, stdDev } from '../storage/cycles';
import { useApp } from '../themes/ThemeContext';
import NumberStepper from '../components/NumberStepper';

export default function InsightsScreen() {
  const { state, setState, palette } = useApp();
  const { settings } = state;
  const cl = cycleLengths(state.cycles);
  const bl = bleedingLengths(state.cycles);
  const meanCl = cl.length ? cl.reduce((a, b) => a + b, 0) / cl.length : null;
  const meanBl = bl.length ? bl.reduce((a, b) => a + b, 0) / bl.length : null;

  const updateSetting = async <K extends keyof typeof settings>(key: K, value: typeof settings[K]) => {
    await setState({ ...state, settings: { ...settings, [key]: value } });
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text style={[styles.h1, { color: palette.text }]}>Insights</Text>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Defaults</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>
          Used as a fallback until you have logged 2 cycles.
        </Text>
        <NumberStepper
          palette={palette}
          label="Typical cycle length (days)"
          value={settings.defaultCycleLength}
          min={15}
          max={60}
          onChange={(v) => updateSetting('defaultCycleLength', v)}
        />
        <NumberStepper
          palette={palette}
          label="Typical bleeding length (days)"
          value={settings.defaultBleedingLength}
          min={1}
          max={14}
          onChange={(v) => updateSetting('defaultBleedingLength', v)}
        />
        <NumberStepper
          palette={palette}
          label="Rolling-average window (N cycles)"
          value={settings.averageWindow}
          min={2}
          max={24}
          onChange={(v) => updateSetting('averageWindow', v)}
        />
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>Stats</Text>
        <Text style={[styles.statRow, { color: palette.text }]}>
          Cycles logged: <Text style={{ fontWeight: '700' }}>{state.cycles.length}</Text>
        </Text>
        <Text style={[styles.statRow, { color: palette.text }]}>
          Mean cycle length:{' '}
          <Text style={{ fontWeight: '700' }}>
            {meanCl !== null ? `${meanCl.toFixed(1)} d (±${stdDev(cl).toFixed(1)})` : '—'}
          </Text>
        </Text>
        <Text style={[styles.statRow, { color: palette.text }]}>
          Mean bleeding length:{' '}
          <Text style={{ fontWeight: '700' }}>
            {meanBl !== null ? `${meanBl.toFixed(1)} d (±${stdDev(bl).toFixed(1)})` : '—'}
          </Text>
        </Text>
      </View>

      <TrendChart values={cl.slice(-12)} palette={palette} label="Cycle length over time" />
      <TrendChart values={bl.slice(-12)} palette={palette} label="Bleeding length over time" />
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '800', marginBottom: 12 },
  h2: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  help: { fontSize: 13, marginBottom: 12 },
  section: { borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 16 },
  statRow: { fontSize: 14, marginBottom: 6 },
});

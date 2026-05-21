import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import TrendChart from '../components/TrendChart';
import {
  addDays,
  bleedingLengths,
  cycleLengths,
  diffDays,
  daysUntilNextPeriod,
  meanCycleLength,
  parseDate,
  predictedNextStart,
  predictedOvulation,
  stdDev,
  todayStr,
} from '../storage/cycles';
import { useApp } from '../themes/ThemeContext';
import NumberStepper from '../components/NumberStepper';

export default function InsightsScreen() {
  const { state, setState, palette, t } = useApp();
  const { settings } = state;
  const cl = cycleLengths(state.cycles);
  const bl = bleedingLengths(state.cycles);
  const meanCl = cl.length ? cl.reduce((a, b) => a + b, 0) / cl.length : null;
  const meanBl = bl.length ? bl.reduce((a, b) => a + b, 0) / bl.length : null;

  // Predictions
  const today = todayStr();
  const nextPeriodDate = predictedNextStart(state.cycles, settings.averageWindow);
  const nextOvulationDate = predictedOvulation(state.cycles, settings.averageWindow);
  const daysUntilPeriod = daysUntilNextPeriod(state.cycles, settings.averageWindow, today);
  const daysUntilOvulation = nextOvulationDate
    ? diffDays(nextOvulationDate, today)
    : null;
  const fertileStart = nextOvulationDate ? addDays(nextOvulationDate, -5) : null;
  const fertileEnd = nextOvulationDate;

  const updateSetting = async <K extends keyof typeof settings>(key: K, value: typeof settings[K]) => {
    await setState({ ...state, settings: { ...settings, [key]: value } });
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text style={[styles.h1, { color: palette.text }]}>{t('insights_title')}</Text>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('defaults_section')}</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>{t('defaults_help')}</Text>
        <NumberStepper
          palette={palette}
          label={t('typical_cycle_length')}
          value={settings.defaultCycleLength}
          min={15}
          max={60}
          onChange={(v) => updateSetting('defaultCycleLength', v)}
        />
        <NumberStepper
          palette={palette}
          label={t('typical_bleeding_length')}
          value={settings.defaultBleedingLength}
          min={1}
          max={14}
          onChange={(v) => updateSetting('defaultBleedingLength', v)}
        />
        <NumberStepper
          palette={palette}
          label={t('rolling_average_window')}
          value={settings.averageWindow}
          min={2}
          max={24}
          onChange={(v) => updateSetting('averageWindow', v)}
        />
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('prediction_section')}</Text>
        <Text style={[styles.help, { color: palette.textMuted }]}>
          {state.cycles.length < 2 ? t('prediction_help_insufficient') : t('prediction_help')}
        </Text>
        {state.cycles.length >= 2 ? (
          <>
            <Text style={[styles.statRow, { color: palette.text }]}>
              {t('prediction_next_period')}{' '}
              <Text style={{ fontWeight: '700' }}>
                {nextPeriodDate
                  ? `${nextPeriodDate.split('-').slice(1).join('/')} (${daysUntilPeriod}d)`
                  : t('none_dash')}
              </Text>
            </Text>
            <Text style={[styles.statRow, { color: palette.text }]}>
              {t('prediction_next_ovulation')}{' '}
              <Text style={{ fontWeight: '700' }}>
                {nextOvulationDate
                  ? `${nextOvulationDate.split('-').slice(1).join('/')} (${daysUntilOvulation}d)`
                  : t('none_dash')}
              </Text>
            </Text>
            {fertileStart && fertileEnd && (
              <Text style={[styles.statRow, { color: palette.text }]}>
                {t('prediction_fertile_window')}{' '}
                <Text style={{ fontWeight: '700' }}>
                  {fertileStart.split('-').slice(1).join('/')} – {fertileEnd.split('-').slice(1).join('/')}
                </Text>
              </Text>
            )}
            <Text style={[styles.statRow, { color: palette.text }]}>
              {t('prediction_cycle_length')}{' '}
              <Text style={{ fontWeight: '700' }}>
                {meanCl !== null ? meanCl.toFixed(1) : t('none_dash')}
              </Text>
            </Text>
          </>
        ) : (
          <Text style={[styles.statRow, { color: palette.textMuted }]}>{t('prediction_insufficient')}</Text>
        )}
      </View>

      <View style={[styles.section, { borderColor: palette.border, backgroundColor: palette.surface }]}>
        <Text style={[styles.h2, { color: palette.text }]}>{t('stats_section')}</Text>
        <Text style={[styles.statRow, { color: palette.text }]}>
          {t('cycles_logged')} <Text style={{ fontWeight: '700' }}>{state.cycles.length}</Text>
        </Text>
        <Text style={[styles.statRow, { color: palette.text }]}>
          {t('mean_cycle_length')}{' '}
          <Text style={{ fontWeight: '700' }}>
            {meanCl !== null
              ? t('stat_value', { value: meanCl.toFixed(1), sd: stdDev(cl).toFixed(1) })
              : t('none_dash')}
          </Text>
        </Text>
        <Text style={[styles.statRow, { color: palette.text }]}>
          {t('mean_bleeding_length')}{' '}
          <Text style={{ fontWeight: '700' }}>
            {meanBl !== null
              ? t('stat_value', { value: meanBl.toFixed(1), sd: stdDev(bl).toFixed(1) })
              : t('none_dash')}
          </Text>
        </Text>
      </View>

      <TrendChart values={cl.slice(-12)} palette={palette} t={t} label={t('chart_cycle_length')} />
      <TrendChart values={bl.slice(-12)} palette={palette} t={t} label={t('chart_bleeding_length')} />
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

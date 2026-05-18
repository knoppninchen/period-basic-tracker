import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';
import { Palette } from '../themes/palettes';

type Props = {
  values: number[];
  palette: Palette;
  label: string;
  unit?: string;
  height?: number;
};

export default function TrendChart({ values, palette, label, unit = 'd', height = 160 }: Props) {
  if (values.length < 2) {
    return (
      <View style={[styles.empty, { borderColor: palette.border }]}>
        <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
        <Text style={[styles.emptyText, { color: palette.textMuted }]}>
          Need at least 2 data points
        </Text>
      </View>
    );
  }

  const w = 320;
  const h = height;
  const pad = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const yMin = min - range * 0.15;
  const yMax = max + range * 0.15;
  const yRange = yMax - yMin;

  const xStep = (w - pad * 2) / (values.length - 1);
  const pts = values
    .map((v, i) => {
      const x = pad + i * xStep;
      const y = pad + ((yMax - v) / yRange) * (h - pad * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const meanY = pad + ((yMax - mean) / yRange) * (h - pad * 2);

  return (
    <View style={[styles.container, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
        <Text style={[styles.mean, { color: palette.textMuted }]}>
          mean {mean.toFixed(1)}{unit}
        </Text>
      </View>
      <Svg width={w} height={h}>
        <Line
          x1={pad}
          y1={meanY}
          x2={w - pad}
          y2={meanY}
          stroke={palette.textMuted}
          strokeDasharray="4,4"
          strokeWidth={1}
        />
        <Polyline points={pts} fill="none" stroke={palette.primary} strokeWidth={2} />
        {values.map((v, i) => {
          const x = pad + i * xStep;
          const y = pad + ((yMax - v) / yRange) * (h - pad * 2);
          return <Circle key={i} cx={x} cy={y} r={3.5} fill={palette.primary} />;
        })}
        <SvgText x={pad} y={pad - 8} fill={palette.textMuted} fontSize={10}>
          {yMax.toFixed(0)}
        </SvgText>
        <SvgText x={pad} y={h - pad + 14} fill={palette.textMuted} fontSize={10}>
          {yMin.toFixed(0)}
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  empty: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    minHeight: 80,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: { fontSize: 15, fontWeight: '600' },
  mean: { fontSize: 12 },
  emptyText: { fontSize: 13, marginTop: 4 },
});

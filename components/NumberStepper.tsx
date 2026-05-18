import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';

type Props = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  palette: Palette;
};

export default function NumberStepper({ label, value, min, max, onChange, palette }: Props) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
      <View style={styles.controls}>
        <Pressable
          onPress={() => onChange(clamp(value - 1))}
          style={({ pressed }) => [
            styles.btn,
            { backgroundColor: palette.surfaceAlt, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.text }]}>−</Text>
        </Pressable>
        <Text style={[styles.value, { color: palette.text }]}>{value}</Text>
        <Pressable
          onPress={() => onChange(clamp(value + 1))}
          style={({ pressed }) => [
            styles.btn,
            { backgroundColor: palette.surfaceAlt, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text style={[styles.btnText, { color: palette.text }]}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  label: { fontSize: 14, flex: 1, paddingRight: 8 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontSize: 18, fontWeight: '700' },
  value: { fontSize: 16, fontWeight: '700', minWidth: 28, textAlign: 'center' },
});

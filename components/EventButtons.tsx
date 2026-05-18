import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Palette } from '../themes/palettes';

export type EventType = 'start' | 'end' | 'ovulation';

type Props = {
  palette: Palette;
  onPress: (type: EventType) => void;
};

export default function EventButtons({ palette, onPress }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onPress('start')}
        style={({ pressed }) => [
          styles.btn,
          { backgroundColor: palette.primary, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.label, { color: palette.buttonText }]}>Start{`\n`}bleeding</Text>
      </Pressable>
      <Pressable
        onPress={() => onPress('end')}
        style={({ pressed }) => [
          styles.btn,
          { backgroundColor: palette.primaryLight, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.label, { color: palette.text }]}>End{`\n`}bleeding</Text>
      </Pressable>
      <Pressable
        onPress={() => onPress('ovulation')}
        style={({ pressed }) => [
          styles.btn,
          { backgroundColor: palette.ovulation, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.label, { color: palette.buttonText }]}>Ovulation</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  btn: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 72,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});

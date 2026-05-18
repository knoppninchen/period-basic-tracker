import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import { Palette } from '../themes/palettes';

type HexColor = `#${string}`;
const hex = (c: string) => c as HexColor;

export type PeriodWidgetProps = {
  days: number | null;
  palette: Palette;
};

export function PeriodWidget({ days, palette }: PeriodWidgetProps) {
  const insufficient = days === null;
  let big: string;
  let label: string;
  if (insufficient) {
    big = '—';
    label = 'log 2 cycles';
  } else if (days === 0) {
    big = 'today';
    label = 'predicted start';
  } else if (days < 0) {
    big = `${-days}d`;
    label = 'overdue';
  } else {
    big = `${days}`;
    label = days === 1 ? 'day to next period' : 'days to next period';
  }

  return (
    <FlexWidget
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundColor: hex(palette.primary),
        borderRadius: 24,
        padding: 16,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      clickAction="OPEN_APP"
    >
      <TextWidget
        text={big}
        style={{
          fontSize: 40,
          fontWeight: '700',
          color: hex(palette.buttonText),
        }}
      />
      <TextWidget
        text={label}
        style={{
          fontSize: 12,
          color: hex(palette.buttonText),
          marginTop: 4,
        }}
      />
    </FlexWidget>
  );
}

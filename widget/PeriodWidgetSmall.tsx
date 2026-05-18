import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import { Palette } from '../themes/palettes';

type HexColor = `#${string}`;
const hex = (c: string) => c as HexColor;

export type PeriodWidgetSmallProps = {
  days: number | null;
  palette: Palette;
};

export function PeriodWidgetSmall({ days, palette }: PeriodWidgetSmallProps) {
  let big: string;
  let label: string;
  if (days === null) {
    big = '—';
    label = 'log 2';
  } else if (days === 0) {
    big = '!';
    label = 'today';
  } else if (days < 0) {
    big = `${-days}`;
    label = 'over';
  } else {
    big = `${days}`;
    label = 'days';
  }

  return (
    <FlexWidget
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundColor: hex(palette.primary),
        borderRadius: 18,
        padding: 6,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      clickAction="OPEN_APP"
    >
      <TextWidget
        text={big}
        style={{
          fontSize: 26,
          fontWeight: '700',
          color: hex(palette.buttonText),
        }}
      />
      <TextWidget
        text={label}
        style={{
          fontSize: 10,
          color: hex(palette.buttonText),
        }}
      />
    </FlexWidget>
  );
}

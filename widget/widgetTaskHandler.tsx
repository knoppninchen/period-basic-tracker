import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { PeriodWidget } from './PeriodWidget';
import { PeriodWidgetSmall } from './PeriodWidgetSmall';
import { daysUntilNextPeriod, todayStr } from '../storage/cycles';
import { loadState } from '../storage/store';
import { paletteFor } from '../themes/palettes';

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const name = props.widgetInfo.widgetName;
  if (name !== 'PeriodWidget' && name !== 'PeriodWidgetSmall') return;

  const state = await loadState();
  const days = daysUntilNextPeriod(state.cycles, state.settings.averageWindow, todayStr());
  const palette = paletteFor(state.settings.theme);

  const render = () => {
    if (name === 'PeriodWidgetSmall') {
      props.renderWidget(<PeriodWidgetSmall days={days} palette={palette} />);
    } else {
      props.renderWidget(<PeriodWidget days={days} palette={palette} />);
    }
  };

  switch (props.widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED':
    case 'WIDGET_CLICK':
      render();
      break;
    case 'WIDGET_DELETED':
    default:
      break;
  }
}

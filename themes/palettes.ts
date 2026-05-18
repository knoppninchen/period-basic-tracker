export type Palette = {
  name: 'light-pink' | 'dark-blue';
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryLight: string;
  primaryDim: string;
  ovulation: string;
  ovulationLight: string;
  fertile: string;
  today: string;
  danger: string;
  success: string;
  buttonText: string;
};

export const lightPink: Palette = {
  name: 'light-pink',
  background: '#FFFFFF',
  surface: '#FFF5F8',
  surfaceAlt: '#FFE4EC',
  text: '#1F1B1D',
  textMuted: '#7A6F74',
  border: '#F2D3DD',
  primary: '#E91E63',
  primaryLight: '#F8BBD0',
  primaryDim: '#FCE4EC',
  ovulation: '#7E57C2',
  ovulationLight: '#B39DDB',
  fertile: '#E8DEF3',
  today: '#1F1B1D',
  danger: '#C62828',
  success: '#2E7D32',
  buttonText: '#FFFFFF',
};

export const darkBlue: Palette = {
  name: 'dark-blue',
  background: '#000000',
  surface: '#0E1721',
  surfaceAlt: '#152233',
  text: '#F2F4F8',
  textMuted: '#9AA5B5',
  border: '#1F2A3A',
  primary: '#2196F3',
  primaryLight: '#5DB9F7',
  primaryDim: '#0E2A44',
  ovulation: '#9575CD',
  ovulationLight: '#5E4B8A',
  fertile: '#2F2540',
  today: '#F2F4F8',
  danger: '#EF5350',
  success: '#66BB6A',
  buttonText: '#FFFFFF',
};

export function paletteFor(name: 'light-pink' | 'dark-blue'): Palette {
  return name === 'dark-blue' ? darkBlue : lightPink;
}

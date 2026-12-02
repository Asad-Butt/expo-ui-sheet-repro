import { useColorScheme } from 'react-native';

const light = {
  background: '#F4F3F8',
  sheet: '#FFFFFF',
  text: '#0E0E12',
  secondaryText: '#6E6E78',
  tertiaryText: '#A1A1AA',
  separator: 'rgba(60, 60, 67, 0.12)',
  field: '#F2F1F6',
  accent: '#5B4BFF',
  onAccent: '#FFFFFF',
  note: '#FFF4E5',
  noteText: '#8A4B00',
  fixed: '#E6F7EE',
  fixedText: '#0B6B3A',
};

const dark: typeof light = {
  background: '#0B0B0F',
  sheet: '#1C1C21',
  text: '#F4F4F6',
  secondaryText: '#9C9CA6',
  tertiaryText: '#6B6B75',
  separator: 'rgba(235, 235, 245, 0.12)',
  field: '#2A2A31',
  accent: '#8B7DFF',
  onAccent: '#FFFFFF',
  note: '#3A2A12',
  noteText: '#FFC98A',
  fixed: '#123A26',
  fixedText: '#8FE3B5',
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

/** Gradients for the home cards (top-left → bottom-right). */
export const gradients = {
  scrim: ['#FF7A59', '#FF3D7F'],
  corners: ['#7B61FF', '#3DA5FF'],
  keyboard: ['#00B894', '#00D2D3'],
  height: ['#FFB443', '#FF6A3D'],
} as const;

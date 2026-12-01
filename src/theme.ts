import { useColorScheme } from 'react-native';

const light = {
  background: '#F2F2F7',
  card: '#FFFFFF',
  text: '#0B0B0F',
  secondaryText: '#6B6B73',
  border: 'rgba(60, 60, 67, 0.12)',
  field: '#EFEFF4',
  accent: '#3B5BFD',
  accentText: '#FFFFFF',
  ios: '#0A84FF',
  android: '#2E9E5B',
};

const dark: typeof light = {
  background: '#000000',
  card: '#1C1C1E',
  text: '#F5F5F7',
  secondaryText: '#9A9AA3',
  border: 'rgba(235, 235, 245, 0.14)',
  field: '#2C2C2E',
  accent: '#6E86FF',
  accentText: '#FFFFFF',
  ios: '#409CFF',
  android: '#4CC27D',
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

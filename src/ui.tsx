import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from './theme';

export type Platform = 'iOS' | 'Android';

/** Small pill naming the platform a problem happens on. */
export function PlatformTag({ platform }: { platform: Platform }) {
  const theme = useTheme();
  const color = platform === 'iOS' ? theme.ios : theme.android;
  return (
    <View style={[styles.tag, { borderColor: color }]}>
      <Text style={[styles.tagText, { color }]}>{platform}</Text>
    </View>
  );
}

export function Button({
  label,
  onPress,
  variant = 'primary',
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}) {
  const theme = useTheme();
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: primary ? theme.accent : theme.field },
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.buttonLabel, { color: primary ? theme.accentText : theme.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Title, explanation and an "Expected" line shared by every demo sheet. */
export function SheetHeader({
  title,
  description,
  expected,
}: {
  title: string;
  description: string;
  expected: string;
}) {
  const theme = useTheme();
  return (
    <View style={styles.header}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.body, { color: theme.secondaryText }]}>{description}</Text>
      <Text style={[styles.body, { color: theme.secondaryText }]}>
        <Text style={[styles.bold, { color: theme.text }]}>Expected: </Text>
        {expected}
      </Text>
    </View>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

const styles = StyleSheet.create({
  tag: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: { fontSize: 12, fontWeight: '600' },
  button: {
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  buttonLabel: { fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.7 },
  header: { gap: 8 },
  title: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  body: { fontSize: 15, lineHeight: 21 },
  bold: { fontWeight: '600' },
  row: { flexDirection: 'row', gap: 6 },
});

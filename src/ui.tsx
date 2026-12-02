import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { useTheme } from './theme';
import { WITH_FIX } from './variant';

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
      <Text style={[styles.buttonLabel, { color: primary ? theme.onAccent : theme.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Small note at the bottom of each sheet: what the repro shows and what was expected. */
export function ReproNote({ issue, expected }: { issue: string; expected: string }) {
  const theme = useTheme();
  if (WITH_FIX) {
    return (
      <View style={[styles.note, { backgroundColor: theme.fixed }]}>
        <Text style={[styles.noteText, { color: theme.fixedText }]}>
          <Text style={styles.noteLabel}>With fix · </Text>
          {expected}
        </Text>
      </View>
    );
  }
  return (
    <View style={[styles.note, { backgroundColor: theme.note }]}>
      <Text style={[styles.noteText, { color: theme.noteText }]}>
        <Text style={styles.noteLabel}>Repro · </Text>
        {issue}
      </Text>
      <Text style={[styles.noteText, { color: theme.noteText }]}>
        <Text style={styles.noteLabel}>Expected · </Text>
        {expected}
      </Text>
    </View>
  );
}

/** Rounded gradient square, used as artwork and avatars. */
export function Artwork({
  colors,
  size,
  radius = 16,
  children,
  style,
}: {
  colors: readonly [string, string];
  size: number;
  radius?: number;
  children?: ReactNode;
  style?: ViewStyle;
}) {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ width: size, height: size, borderRadius: radius }, styles.center, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  buttonLabel: { fontSize: 17, fontWeight: '600' },
  pressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  note: { borderRadius: 14, padding: 12, gap: 4 },
  noteText: { fontSize: 13, lineHeight: 18 },
  noteLabel: { fontWeight: '700' },
  center: { alignItems: 'center', justifyContent: 'center' },
});

import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useTheme } from '../theme';
import { Button, ReproNote } from '../ui';
import type { DemoProps } from './types';

type Field = { label: string; placeholder: string; half?: boolean };

const FIELDS: Field[] = [
  { label: 'Full name', placeholder: 'Maya Fischer' },
  { label: 'Email', placeholder: 'maya@example.com' },
  { label: 'Street address', placeholder: '24 Harbour Lane' },
  { label: 'City', placeholder: 'Lisbon', half: true },
  { label: 'Postcode', placeholder: '1100-148', half: true },
  { label: 'Country', placeholder: 'Portugal' },
  { label: 'Delivery notes', placeholder: 'Leave at the door' },
];

/**
 * Problem (iOS and Android): focusing a field near the bottom of the sheet leaves it under the
 * keyboard. The focused field and everything below it (the Pay button) stay hidden and can't
 * be scrolled into view, although the default `contentWindowInsets` are documented to pad the
 * content clear of the keyboard on Android.
 */
export function KeyboardDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={onClose}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: theme.sheet }}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={[styles.step, { color: theme.accent }]}>Checkout · Step 2 of 3</Text>
          <Text style={[styles.title, { color: theme.text }]}>Shipping address</Text>
        </View>

        <ReproNote
          issue="tap Delivery notes, the last field. The keyboard covers it and the Pay button."
          expected="the focused field stays above the keyboard, and Pay can be reached by scrolling."
        />

        <View style={styles.form}>
          {groupRows(FIELDS).map((row) => (
            <View key={row.map((field) => field.label).join()} style={styles.row}>
              {row.map((field) => (
                <View key={field.label} style={styles.field}>
                  <Text style={[styles.label, { color: theme.secondaryText }]}>{field.label}</Text>
                  <TextInput
                    accessibilityLabel={field.label}
                    placeholder={field.placeholder}
                    placeholderTextColor={theme.tertiaryText}
                    style={[styles.input, { backgroundColor: theme.field, color: theme.text }]}
                  />
                </View>
              ))}
            </View>
          ))}
        </View>

        <Button label="Pay $48.00" onPress={onClose} />
      </ScrollView>
    </BottomSheet>
  );
}

/** Puts consecutive `half` fields side by side. */
function groupRows(fields: Field[]) {
  const rows: Field[][] = [];
  for (const field of fields) {
    const last = rows[rows.length - 1];
    if (field.half && last?.length === 1 && last[0].half) last.push(field);
    else rows.push([field]);
  }
  return rows;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, gap: 20 },
  header: { gap: 4 },
  step: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 24, fontWeight: '800', letterSpacing: -0.4 },
  form: { gap: 14 },
  row: { flexDirection: 'row', gap: 12 },
  field: { flex: 1, gap: 6 },
  label: { fontSize: 13, fontWeight: '600' },
  input: { height: 48, borderRadius: 14, paddingHorizontal: 14, fontSize: 16 },
});

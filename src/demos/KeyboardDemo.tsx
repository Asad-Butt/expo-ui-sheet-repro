import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useTheme } from '../theme';
import { Button, SheetHeader } from '../ui';
import type { DemoProps } from './types';

const FIELDS = ['Full name', 'Email', 'Phone', 'Company', 'Street', 'City', 'Postcode', 'Notes'];

/**
 * Problem (Android): focusing a field near the bottom of the sheet leaves it under the
 * keyboard. The sheet moves up, but the focused field and everything below it (Save) stay
 * hidden and can't be scrolled into view, although the default `contentWindowInsets` are
 * documented to pad the content clear of the keyboard.
 */
export function KeyboardDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={onClose}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: theme.card }}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <SheetHeader
          title="Keyboard"
          description="Tap Notes, the last field."
          expected="Notes stays above the keyboard, and Save can be reached by scrolling."
        />
        <View style={styles.form}>
          {FIELDS.map((label) => (
            <View key={label} style={styles.field}>
              <Text style={[styles.label, { color: theme.secondaryText }]}>{label}</Text>
              <TextInput
                accessibilityLabel={label}
                placeholder={label}
                placeholderTextColor={theme.secondaryText}
                style={[styles.input, { backgroundColor: theme.field, color: theme.text }]}
              />
            </View>
          ))}
        </View>
        <Button label="Save" onPress={onClose} />
      </ScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 24 },
  form: { gap: 14 },
  field: { gap: 6 },
  label: { fontSize: 13, fontWeight: '600' },
  input: { height: 46, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
});

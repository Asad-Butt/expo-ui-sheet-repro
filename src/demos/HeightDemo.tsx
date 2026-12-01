import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Button, SheetHeader } from '../ui';
import type { DemoProps } from './types';

const SHORT = 300;
const TALL = 560;
const EXTRA_ROWS = ['Delivery', 'Payment method', 'Promo code', 'Gift message'];

/**
 * Problem (iOS): when the sheet's height snap point changes while it is open (here because
 * the content grows), the sheet jumps to the new height in a single frame instead of
 * animating. A sheet that follows its content's height can't grow or shrink smoothly.
 */
export function HeightDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);
  const height = expanded ? TALL : SHORT;

  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={() => {
        setExpanded(false);
        onClose();
      }}
      enablePanDownToClose
      snapPoints={[height]}
      backgroundStyle={{ backgroundColor: theme.card }}>
      <View style={styles.content}>
        <SheetHeader
          title="Height change"
          description={`snapPoints={[${height}]}. Tap the button to change it while the sheet is open.`}
          expected="The sheet animates to the new height."
        />
        <Button
          label={expanded ? `Shrink to ${SHORT}` : `Grow to ${TALL}`}
          onPress={() => setExpanded((value) => !value)}
        />
        {expanded &&
          EXTRA_ROWS.map((row) => (
            <View key={row} style={[styles.row, { borderColor: theme.border }]}>
              <Text style={[styles.rowText, { color: theme.text }]}>{row}</Text>
            </View>
          ))}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 16 },
  row: { borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 12 },
  rowText: { fontSize: 16 },
});

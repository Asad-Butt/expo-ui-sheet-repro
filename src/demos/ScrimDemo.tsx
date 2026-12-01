import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';
import { Button, SheetHeader } from '../ui';
import type { DemoProps } from './types';

/**
 * Problem: the colour of the dim behind the sheet can't be set.
 * - iOS: there is no prop or SwiftUI modifier for the sheet's dimming colour.
 * - Android: Compose `ModalBottomSheet` has `scrimColor`, but the community `BottomSheet`
 *   doesn't pass one through (and `backdropComponent` has no effect on native).
 *
 * What we'd like to write:
 *   <BottomSheet scrimColor="rgba(0, 0, 0, 0.7)" … />
 */
export function ScrimDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={onClose}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: theme.card }}>
      <View style={styles.content}>
        <SheetHeader
          title="Scrim colour"
          description="The dim behind this sheet is the platform default. There is no prop to change it, on either platform."
          expected={'A way to set it, e.g. scrimColor="rgba(0, 0, 0, 0.7)" for a darker dim.'}
        />
        <Button label="Close" onPress={onClose} />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 24 },
});

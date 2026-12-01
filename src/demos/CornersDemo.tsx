import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { presentationCornerRadius } from '@expo/ui/swift-ui/modifiers';
import { Platform, StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';
import { Button, SheetHeader } from '../ui';
import type { DemoProps } from './types';

const RADIUS = 32;

/**
 * Problem (Android): the sheet's corner radius can't be changed. `ModalBottomSheet` always
 * uses Material3's default shape, and the radius in `backgroundStyle` is ignored.
 *
 * iOS works today with the `presentationCornerRadius` modifier, which this demo passes, so
 * the same design looks right on iOS and wrong on Android.
 */
export function CornersDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={onClose}
      enablePanDownToClose
      backgroundStyle={{
        backgroundColor: theme.card,
        borderTopLeftRadius: RADIUS, // ignored on both platforms
        borderTopRightRadius: RADIUS,
      }}
      modifiers={Platform.OS === 'ios' ? [presentationCornerRadius(RADIUS)] : undefined}>
      <View style={styles.content}>
        <SheetHeader
          title="Corner radius"
          description={
            Platform.OS === 'ios'
              ? `iOS: presentationCornerRadius(${RADIUS}) works. The same design can't be built on Android.`
              : `Android: this sheet asks for ${RADIUS} dp corners, but it always has Material3's default shape.`
          }
          expected={`${RADIUS} dp top corners on Android too, e.g. from backgroundStyle or a cornerRadius prop.`}
        />
        <Button label="Close" onPress={onClose} />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 24 },
});

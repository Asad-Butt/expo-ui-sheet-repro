import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { presentationCornerRadius } from '@expo/ui/swift-ui/modifiers';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Artwork, ReproNote } from '../ui';
import type { DemoProps } from './types';

const RADIUS = 36;

/**
 * Problem (Android): the sheet's corner radius can't be changed. `ModalBottomSheet` always
 * uses Material3's default shape, and the radius in `backgroundStyle` is ignored.
 *
 * iOS works today with the `presentationCornerRadius` modifier, which this demo passes, so
 * the same design looks right on iOS and not on Android.
 */
export function CornersDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={onClose}
      enablePanDownToClose
      backgroundStyle={{
        backgroundColor: theme.sheet,
        borderTopLeftRadius: RADIUS, // ignored on both platforms
        borderTopRightRadius: RADIUS,
      }}
      modifiers={Platform.OS === 'ios' ? [presentationCornerRadius(RADIUS)] : undefined}>
      <View style={styles.content}>
        <Artwork colors={['#7B61FF', '#3DA5FF']} size={200} radius={28} style={styles.art}>
          <Text style={styles.artText}>♪</Text>
        </Artwork>

        <View style={styles.track}>
          <Text style={[styles.title, { color: theme.text }]}>Midnight Drive</Text>
          <Text style={[styles.artist, { color: theme.secondaryText }]}>The Night Shift</Text>
        </View>

        <View style={styles.progress}>
          <View style={[styles.bar, { backgroundColor: theme.field }]}>
            <View style={[styles.barFill, { backgroundColor: theme.accent }]} />
          </View>
          <View style={styles.times}>
            <Text style={[styles.time, { color: theme.tertiaryText }]}>1:24</Text>
            <Text style={[styles.time, { color: theme.tertiaryText }]}>-2:08</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <Skip color={theme.text} direction="back" />
          <View style={[styles.play, { backgroundColor: theme.text }]}>
            <View style={[styles.pauseBar, { backgroundColor: theme.sheet }]} />
            <View style={[styles.pauseBar, { backgroundColor: theme.sheet }]} />
          </View>
          <Skip color={theme.text} direction="forward" />
        </View>

        <ReproNote
          issue={
            Platform.OS === 'ios'
              ? `${RADIUS} pt corners via presentationCornerRadius. Android can't match this.`
              : `this sheet asks for ${RADIUS} dp corners but keeps Material3's default shape.`
          }
          expected={`${RADIUS} dp top corners on Android too, from backgroundStyle or a cornerRadius prop.`}
        />
      </View>
    </BottomSheet>
  );
}

/** Two triangles, drawn with borders so they look the same on every platform. */
function Skip({ color, direction }: { color: string; direction: 'back' | 'forward' }) {
  const triangle = {
    width: 0,
    height: 0,
    borderTopWidth: 9,
    borderBottomWidth: 9,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    ...(direction === 'forward'
      ? { borderLeftWidth: 14, borderLeftColor: color }
      : { borderRightWidth: 14, borderRightColor: color }),
  };
  return (
    <View style={styles.skip}>
      <View style={triangle} />
      <View style={triangle} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24, gap: 22 },
  art: { alignSelf: 'center' },
  artText: { color: 'rgba(255,255,255,0.9)', fontSize: 72, fontWeight: '300' },
  track: { alignItems: 'center', gap: 4 },
  title: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  artist: { fontSize: 16 },
  progress: { gap: 6 },
  bar: { height: 6, borderRadius: 3, overflow: 'hidden' },
  barFill: { width: '40%', height: '100%', borderRadius: 3 },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  time: { fontSize: 12, fontVariant: ['tabular-nums'] },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 40 },
  skip: { flexDirection: 'row' },
  play: {
    width: 64,
    height: 64,
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  pauseBar: { width: 6, height: 22, borderRadius: 2 },
});

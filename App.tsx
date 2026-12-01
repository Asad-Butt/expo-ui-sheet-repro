import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { CornersDemo } from './src/demos/CornersDemo';
import { HeightDemo } from './src/demos/HeightDemo';
import { KeyboardDemo } from './src/demos/KeyboardDemo';
import { ScrimDemo } from './src/demos/ScrimDemo';
import { useTheme } from './src/theme';
import { PlatformTag, Row, type Platform as Os } from './src/ui';

type DemoId = 'scrim' | 'corners' | 'keyboard' | 'height';

const DEMOS: { id: DemoId; title: string; summary: string; platforms: Os[] }[] = [
  {
    id: 'scrim',
    title: 'Scrim colour',
    summary: 'The dim behind the sheet can’t be changed.',
    platforms: ['iOS', 'Android'],
  },
  {
    id: 'corners',
    title: 'Corner radius',
    summary: 'The sheet’s corner radius can’t be changed.',
    platforms: ['Android'],
  },
  {
    id: 'keyboard',
    title: 'Keyboard over focused field',
    summary: 'The focused field stays under the keyboard.',
    platforms: ['Android'],
  },
  {
    id: 'height',
    title: 'Height change',
    summary: 'A new height snap point jumps instead of animating.',
    platforms: ['iOS'],
  },
];

// Version of @expo/ui this build runs, shown so recordings are self-describing.
const uiVersion: string = require('@expo/ui/package.json').version;
const versionLabel = uiVersion.replace(/^(\d+\.\d+\.\d+-canary-\d{8}).*/, '$1');

// Colourful content behind the sheet makes the scrim and the corners easy to see.
const TILES = ['#FF9F0A', '#3B5BFD', '#30B0C7', '#FF375F', '#34C759', '#AF52DE'];

export default function App() {
  return (
    <SafeAreaProvider>
      <Home />
    </SafeAreaProvider>
  );
}

function Home() {
  const theme = useTheme();
  const [open, setOpen] = useState<DemoId | null>(null);
  const close = () => setOpen(null);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={[styles.eyebrow, { color: theme.accent }]}>@expo/ui · community BottomSheet</Text>
        <Text style={[styles.title, { color: theme.text }]}>Sheet repro</Text>
        <Text style={[styles.meta, { color: theme.secondaryText }]}>
          {versionLabel} · {Platform.OS === 'ios' ? 'iOS' : 'Android'} {String(Platform.Version)}
        </Text>
      </View>

      <View style={[styles.list, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {DEMOS.map((demo, index) => (
          <Pressable
            key={demo.id}
            accessibilityRole="button"
            accessibilityLabel={demo.title}
            onPress={() => setOpen(demo.id)}
            style={({ pressed }) => [
              styles.item,
              index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: theme.border },
              pressed && { backgroundColor: theme.field },
            ]}>
            <View style={[styles.badge, { backgroundColor: theme.field }]}>
              <Text style={[styles.badgeText, { color: theme.text }]}>{index + 1}</Text>
            </View>
            <View style={styles.itemBody}>
              <Text style={[styles.itemTitle, { color: theme.text }]}>{demo.title}</Text>
              <Text style={[styles.itemSummary, { color: theme.secondaryText }]}>{demo.summary}</Text>
              <Row>
                {demo.platforms.map((platform) => (
                  <PlatformTag key={platform} platform={platform} />
                ))}
              </Row>
            </View>
            <Text style={[styles.chevron, { color: theme.secondaryText }]}>›</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.tiles}>
        {[TILES.slice(0, 3), TILES.slice(3)].map((row, r) => (
          <View key={r} style={styles.tileRow}>
            {row.map((color) => (
              <View key={color} style={[styles.tile, { backgroundColor: color }]} />
            ))}
          </View>
        ))}
      </View>

      <ScrimDemo isOpen={open === 'scrim'} onClose={close} />
      <CornersDemo isOpen={open === 'corners'} onClose={close} />
      <KeyboardDemo isOpen={open === 'keyboard'} onClose={close} />
      <HeightDemo isOpen={open === 'height'} onClose={close} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20 },
  header: { paddingTop: 20, paddingBottom: 20, gap: 4 },
  eyebrow: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  title: { fontSize: 34, fontWeight: '800', letterSpacing: -0.8 },
  meta: { fontSize: 13, fontVariant: ['tabular-nums'] },
  list: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  badge: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 15, fontWeight: '700' },
  itemBody: { flex: 1, gap: 4 },
  itemTitle: { fontSize: 17, fontWeight: '600' },
  itemSummary: { fontSize: 14, lineHeight: 19, marginBottom: 4 },
  chevron: { fontSize: 26, fontWeight: '300' },
  tiles: { flex: 1, gap: 10, marginVertical: 20 },
  tileRow: { flex: 1, flexDirection: 'row', gap: 10 },
  tile: { flex: 1, borderRadius: 16 },
});

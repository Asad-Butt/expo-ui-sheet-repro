import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { CornersDemo } from './src/demos/CornersDemo';
import { HeightDemo } from './src/demos/HeightDemo';
import { KeyboardDemo } from './src/demos/KeyboardDemo';
import { ScrimDemo } from './src/demos/ScrimDemo';
import { gradients, useTheme } from './src/theme';

type DemoId = keyof typeof gradients;

const DEMOS: { id: DemoId; title: string; summary: string; platforms: string }[] = [
  { id: 'scrim', title: 'Scrim colour', summary: 'Share sheet', platforms: 'iOS · Android' },
  { id: 'corners', title: 'Corner radius', summary: 'Now playing', platforms: 'Android' },
  { id: 'keyboard', title: 'Keyboard', summary: 'Checkout form', platforms: 'iOS · Android' },
  { id: 'height', title: 'Height change', summary: 'Order summary', platforms: 'iOS' },
];

// Version of @expo/ui this build runs, so every recording says what it was made with.
const uiVersion: string = require('@expo/ui/package.json').version;
const versionLabel = uiVersion.replace(/^(\d+\.\d+\.\d+-canary-\d{8}).*/, '$1');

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
        <Text style={[styles.eyebrow, { color: theme.secondaryText }]}>
          @expo/ui · community BottomSheet
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>Sheet Lab</Text>
        <Text style={[styles.meta, { color: theme.tertiaryText }]}>
          {versionLabel} · {Platform.OS === 'ios' ? 'iOS' : 'Android'} {String(Platform.Version)}
        </Text>
      </View>

      <View style={styles.grid}>
        {[DEMOS.slice(0, 2), DEMOS.slice(2)].map((row, r) => (
          <View key={r} style={styles.gridRow}>
            {row.map((demo, i) => (
              <Pressable
                key={demo.id}
                accessibilityRole="button"
                accessibilityLabel={demo.title}
                onPress={() => setOpen(demo.id)}
                style={({ pressed }) => [styles.cardWrap, pressed && styles.pressed]}>
                <LinearGradient
                  colors={gradients[demo.id]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.card}>
                  <View style={styles.cardTop}>
                    <Text style={styles.number}>{String(r * 2 + i + 1).padStart(2, '0')}</Text>
                    <View style={styles.pill}>
                      <Text style={styles.pillText}>{demo.platforms}</Text>
                    </View>
                  </View>
                  <View>
                    <Text style={styles.cardSummary}>{demo.summary}</Text>
                    <Text style={styles.cardTitle}>{demo.title}</Text>
                  </View>
                </LinearGradient>
              </Pressable>
            ))}
          </View>
        ))}
      </View>

      <Text style={[styles.footer, { color: theme.tertiaryText }]}>
        Tap a card to open its sheet
      </Text>

      <ScrimDemo isOpen={open === 'scrim'} onClose={close} />
      <CornersDemo isOpen={open === 'corners'} onClose={close} />
      <KeyboardDemo isOpen={open === 'keyboard'} onClose={close} />
      <HeightDemo isOpen={open === 'height'} onClose={close} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16 },
  header: { paddingHorizontal: 4, paddingTop: 16, paddingBottom: 20, gap: 2 },
  eyebrow: { fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.6 },
  title: { fontSize: 40, fontWeight: '800', letterSpacing: -1.2 },
  meta: { fontSize: 13, fontVariant: ['tabular-nums'] },
  grid: { flex: 1, gap: 12 },
  gridRow: { flex: 1, flexDirection: 'row', gap: 12 },
  cardWrap: { flex: 1 },
  card: { flex: 1, borderRadius: 28, padding: 18, justifyContent: 'space-between' },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  number: { color: 'rgba(255,255,255,0.85)', fontSize: 15, fontWeight: '700', fontVariant: ['tabular-nums'] },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.24)',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  pillText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  cardSummary: { color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: '600', marginBottom: 2 },
  cardTitle: { color: '#fff', fontSize: 24, fontWeight: '800', letterSpacing: -0.5, lineHeight: 28 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  footer: { textAlign: 'center', fontSize: 13, paddingVertical: 14 },
});

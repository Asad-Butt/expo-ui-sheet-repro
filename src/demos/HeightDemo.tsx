import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Artwork, Button, ReproNote } from '../ui';
import type { DemoProps } from './types';

const COLLAPSED = 420;
const EXPANDED = 540;

/**
 * Problem (iOS): when the sheet's height snap point changes while it is open (here because
 * the order details are shown), the sheet jumps to the new height in a single frame instead
 * of animating. A sheet that follows its content's height can't grow or shrink smoothly.
 */
export function HeightDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);

  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={() => {
        setExpanded(false);
        onClose();
      }}
      enablePanDownToClose
      snapPoints={[expanded ? EXPANDED : COLLAPSED]}
      backgroundStyle={{ backgroundColor: theme.sheet }}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>Your order</Text>

        {ITEMS.map((item) => (
          <View key={item.name} style={styles.item}>
            <Artwork colors={item.colors} size={52} radius={14} />
            <View style={styles.itemText}>
              <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
              <Text style={[styles.itemMeta, { color: theme.secondaryText }]}>{item.meta}</Text>
            </View>
            <Text style={[styles.price, { color: theme.text }]}>{item.price}</Text>
          </View>
        ))}

        {expanded && (
          <View style={[styles.details, { borderColor: theme.separator }]}>
            {DETAILS.map(([label, value]) => (
              <View key={label} style={styles.detail}>
                <Text style={[styles.detailLabel, { color: theme.secondaryText }]}>{label}</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>{value}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.total}>
          <Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text>
          <Text style={[styles.totalValue, { color: theme.text }]}>$48.00</Text>
        </View>

        <Button
          variant="secondary"
          label={expanded ? 'Hide details' : 'Show details'}
          onPress={() => setExpanded((value) => !value)}
        />

        <ReproNote
          issue={`snapPoints goes from [${COLLAPSED}] to [${EXPANDED}]. The sheet jumps in one frame.`}
          expected="the sheet animates to the new height."
        />
      </View>
    </BottomSheet>
  );
}

const ITEMS = [
  { name: 'Ceramic pour-over', meta: 'Sand · 1 ×', price: '$32.00', colors: ['#FFB443', '#FF6A3D'] },
  { name: 'Single-origin beans', meta: 'Ethiopia · 250 g', price: '$16.00', colors: ['#00B894', '#00D2D3'] },
] as const;

const DETAILS = [
  ['Subtotal', '$48.00'],
  ['Shipping', 'Free'],
  ['Tax (included)', '$8.98'],
  ['Arrives', 'Thu, Dec 4'],
] as const;

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, gap: 16 },
  title: { fontSize: 24, fontWeight: '800', letterSpacing: -0.4 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  itemText: { flex: 1, gap: 2 },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemMeta: { fontSize: 14 },
  price: { fontSize: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
  details: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 14, gap: 10 },
  detail: { flexDirection: 'row', justifyContent: 'space-between' },
  detailLabel: { fontSize: 15 },
  detailValue: { fontSize: 15, fontWeight: '500' },
  total: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 18, fontWeight: '700' },
  totalValue: { fontSize: 18, fontWeight: '700', fontVariant: ['tabular-nums'] },
});

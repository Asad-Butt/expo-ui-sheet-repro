import { BottomSheet } from '@expo/ui/community/bottom-sheet';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../theme';
import { Artwork, ReproNote } from '../ui';
import type { DemoProps } from './types';

/**
 * Problem: the colour of the dim behind the sheet can't be set.
 * - iOS: there is no prop or SwiftUI modifier for the sheet's dimming colour.
 * - Android: Compose `ModalBottomSheet` has `scrimColor`, but the community `BottomSheet`
 *   doesn't pass one through (and `backdropComponent` has no effect on native).
 *
 * What we'd like to write:
 *   <BottomSheet scrimColor="rgba(8, 6, 20, 0.6)" … />
 */
export function ScrimDemo({ isOpen, onClose }: DemoProps) {
  const theme = useTheme();
  return (
    <BottomSheet
      index={isOpen ? 0 : -1}
      onClose={onClose}
      enablePanDownToClose
      scrimColor="rgba(8, 6, 20, 0.6)"
      backgroundStyle={{ backgroundColor: theme.sheet }}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Artwork colors={['#FF7A59', '#FF3D7F']} size={48} radius={12} />
          <View style={styles.headerText}>
            <Text style={[styles.title, { color: theme.text }]}>Sunday Brunch</Text>
            <Text style={[styles.subtitle, { color: theme.secondaryText }]}>Playlist · 24 songs</Text>
          </View>
        </View>

        <View style={styles.people}>
          {PEOPLE.map((person) => (
            <View key={person.name} style={styles.person}>
              <Artwork colors={person.colors} size={56} radius={28}>
                <Text style={styles.initials}>{person.name[0]}</Text>
              </Artwork>
              <Text style={[styles.personName, { color: theme.text }]}>{person.name}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.actions, { backgroundColor: theme.field }]}>
          {ACTIONS.map((action, index) => (
            <Pressable
              key={action}
              accessibilityRole="button"
              onPress={onClose}
              style={[
                styles.action,
                index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: theme.separator },
              ]}>
              <Text style={[styles.actionLabel, { color: theme.text }]}>{action}</Text>
            </Pressable>
          ))}
        </View>

        <ReproNote
          issue="the dim behind this sheet is the platform default. No prop changes it."
          expected={'scrimColor="rgba(8, 6, 20, 0.6)" gives a deeper dim on iOS and Android.'}
        />
      </View>
    </BottomSheet>
  );
}

const PEOPLE = [
  { name: 'Maya', colors: ['#FFB443', '#FF6A3D'] },
  { name: 'Leo', colors: ['#7B61FF', '#3DA5FF'] },
  { name: 'Ines', colors: ['#00B894', '#00D2D3'] },
  { name: 'Sam', colors: ['#FF7A59', '#FF3D7F'] },
] as const;

const ACTIONS = ['Copy link', 'Send in Messages', 'More options'];

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, gap: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerText: { gap: 2 },
  title: { fontSize: 17, fontWeight: '700' },
  subtitle: { fontSize: 14 },
  people: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 },
  person: { alignItems: 'center', gap: 6 },
  initials: { color: '#fff', fontSize: 20, fontWeight: '700' },
  personName: { fontSize: 13, fontWeight: '500' },
  actions: { borderRadius: 16, overflow: 'hidden' },
  action: { paddingHorizontal: 16, paddingVertical: 15 },
  actionLabel: { fontSize: 16, fontWeight: '500' },
});

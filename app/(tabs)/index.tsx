import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { PlayCircle, Shuffle as ShuffleIcon } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

const DEMO_STATEMENTS = [
  { id: 's1', text: 'The earth is flat', type: 'fact' },
  { id: 's2', text: 'Pineapple belongs on pizza', type: 'opinion' },
  { id: 's3', text: 'AI will replace most jobs by 2035', type: 'fact' },
  { id: 's4', text: 'Cats are better than dogs', type: 'opinion' },
  { id: 's5', text: 'Electric cars are greener than gas cars', type: 'fact' },
];

function useRandomStatement() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * DEMO_STATEMENTS.length));
  const statement = useMemo(() => DEMO_STATEMENTS[index], [index]);
  const shuffle = () => setIndex((prev) => {
    if (DEMO_STATEMENTS.length <= 1) return prev;
    let next = Math.floor(Math.random() * DEMO_STATEMENTS.length);
    if (next === prev) next = (next + 1) % DEMO_STATEMENTS.length;
    return next;
  });
  return { statement, shuffle };
}

export default function HomeScreen() {
  const { statement, shuffle } = useRandomStatement();
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <View style={styles.centerContent}>
        <ThemedText style={styles.badge}>{statement.type.toUpperCase()}</ThemedText>
        <ThemedText type="title" style={styles.statement}>{statement.text}</ThemedText>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [styles.outlineButton, pressed && { opacity: 0.9 }]}
          onPress={() => router.push({ pathname: '/conversation', params: { q: statement.text, t: statement.type } })}
          accessibilityRole="button"
          accessibilityLabel="Start conversation"
        >
          <View style={styles.buttonRow}>
            <PlayCircle size={20} color={Palette.blueDeep} />
            <ThemedText style={styles.outlineLabel}>Start</ThemedText>
          </View>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.outlineButton, pressed && { opacity: 0.9 }]}
          onPress={shuffle}
          accessibilityRole="button"
          accessibilityLabel="Shuffle statement"
        >
          <View style={styles.buttonRow}>
            <ShuffleIcon size={20} color={Palette.blueDeep} />
            <ThemedText style={styles.outlineLabel}>Shuffle</ThemedText>
          </View>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
  },
  badge: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: Palette.blueDeep,
    backgroundColor: 'rgba(23, 86, 118, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statement: {
    textAlign: 'center',
    color: Palette.blueDeep,
    fontSize: 36,
    lineHeight: 42,
  },
  actions: {
    width: '100%',
    gap: 12,
    paddingHorizontal: 12,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: Palette.blueDeep,
    borderWidth: 2,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  outlineLabel: {
    color: Palette.blueDeep,
    fontSize: 18,
    fontFamily: 'DMSans_700Bold',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});

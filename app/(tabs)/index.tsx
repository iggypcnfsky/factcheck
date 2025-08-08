import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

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
      <ThemedText style={styles.badge}>{statement.type.toUpperCase()}</ThemedText>
      <ThemedText type="title" style={styles.statement}>{statement.text}</ThemedText>
      <Pressable
        style={({ pressed }) => [styles.primaryButton, pressed && { transform: [{ scale: 0.98 }] }]}
        onPress={() => router.push({ pathname: '/conversation', params: { q: statement.text, t: statement.type } })}
        accessibilityRole="button"
        accessibilityLabel="Start conversation"
      >
        <ThemedText style={styles.primaryLabel}>Start</ThemedText>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.shuffleButton, pressed && { transform: [{ scale: 0.98 }] }]}
        onPress={shuffle}
        accessibilityRole="button"
        accessibilityLabel="Shuffle statement"
      >
        <ThemedText style={styles.shuffleLabel}>Shuffle</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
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
  },
  primaryButton: {
    backgroundColor: Palette.redPrimary,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    minWidth: 220,
    alignItems: 'center',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'DMSans_700Bold',
  },
  shuffleButton: {
    backgroundColor: '#FFFFFF',
    borderColor: Palette.redPrimary,
    borderWidth: 2,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
    minWidth: 160,
    alignItems: 'center',
  },
  shuffleLabel: {
    color: Palette.redPrimary,
    fontSize: 16,
    fontFamily: 'DMSans_700Bold',
  },
});

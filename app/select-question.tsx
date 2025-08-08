import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

const DEMO_STATEMENTS = [
  'The earth is flat',
  'Pineapple belongs on pizza',
  'AI will replace most jobs by 2035',
  'Cats are better than dogs',
  'Electric cars are greener than gas cars',
  'Coffee is healthier than tea',
  'Video games improve cognitive skills',
  'Remote work is more productive',
];

export default function SelectQuestionScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_STATEMENTS;
    return DEMO_STATEMENTS.filter((s) => s.toLowerCase().includes(q));
  }, [query]);

  return (
    <ThemedView style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Go back" style={styles.backBtn}>
          <ThemedText style={styles.backLabel}>{'<'} Back</ThemedText>
        </Pressable>
      </View>
      <ThemedText type="title" style={styles.title}>Select a Statement</ThemedText>
      <TextInput
        placeholder="Search or paste your own..."
        placeholderTextColor={'#7A8C98'}
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => router.push('/conversation')}>
            <ThemedText style={styles.rowText}>{item}</ThemedText>
          </Pressable>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 20,
    gap: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backLabel: {
    color: Palette.blueDeep,
    fontFamily: 'DMSans_700Bold',
  },
  title: {
    textAlign: 'center',
    color: Palette.blueDeep,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: 'rgba(0,0,0,0.06)',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0F172A',
    fontFamily: 'DMSans_400Regular',
  },
  listContent: {
    paddingVertical: 8,
  },
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    borderColor: 'rgba(0,0,0,0.06)',
    borderWidth: 1,
  },
  rowText: {
    color: Palette.blueDeep,
    fontSize: 16,
  },
});



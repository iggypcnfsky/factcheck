import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function AnalysisLoadingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const t = setTimeout(() => {
      router.replace({ pathname: '/analysis-results', params });
    }, 5000);
    return () => clearTimeout(t);
  }, [router, params]);

  return (
    <ThemedView style={styles.container}>
      <View style={styles.card}>
        <ActivityIndicator size="large" color={Palette.blueDeep} />
        <ThemedText type="title" style={styles.title}>Analyzing conversation…</ThemedText>
        <ThemedText style={styles.subtitle}>Running checks and building the report. This can take a few seconds.</ThemedText>

        <View style={styles.progressWrap}>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <View style={styles.steps}>
            <View style={styles.stepItem}>
              <View style={[styles.stepDot, { backgroundColor: Palette.blueDeep }]} />
              <ThemedText style={styles.stepText}>Fact-checking claims</ThemedText>
            </View>
            <View style={styles.stepItem}>
              <View style={[styles.stepDot, { backgroundColor: Palette.blueLight }]} />
              <ThemedText style={styles.stepText}>Mapping arguments</ThemedText>
            </View>
            <View style={styles.stepItem}>
              <View style={[styles.stepDot, { backgroundColor: Palette.redPrimary }]} />
              <ThemedText style={styles.stepText}>Summarizing discussion</ThemedText>
            </View>
          </View>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    alignItems: 'center',
    gap: 12,
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(23,86,118,0.12)',
    borderColor: 'rgba(23,86,118,0.16)',
    borderWidth: 1,
    width: '100%',
  },
  title: {
    textAlign: 'center',
    color: Palette.blueDeep,
  },
  subtitle: {
    textAlign: 'center',
  },
  progressWrap: {
    width: '100%',
    marginTop: 8,
    gap: 10,
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(23,86,118,0.12)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    width: '65%',
    height: '100%',
    backgroundColor: Palette.blueDeep,
  },
  steps: {
    gap: 6,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  stepText: {
    fontSize: 14,
  },
});



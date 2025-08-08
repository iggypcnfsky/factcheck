import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const VERDICT_COLORS = {
  trueBg: 'rgba(22,101,52,0.12)',
  trueBorder: 'rgba(22,101,52,0.24)',
  trueText: '#166534',
  falseBg: 'rgba(153,27,27,0.12)',
  falseBorder: 'rgba(153,27,27,0.24)',
  falseText: '#991B1B',
  unverifiedBg: 'rgba(146,64,14,0.12)',
  unverifiedBorder: 'rgba(146,64,14,0.24)',
  unverifiedText: '#92400E',
};

export default function AnalysisResultsScreen() {
  const router = useRouter();
  const { q, t, names } = useLocalSearchParams<{ q?: string; t?: string; names?: string }>();
  const speakers = useMemo(() => {
    try {
      return (names ? JSON.parse(String(names)) : ['Alice', 'Bob']) as string[];
    } catch {
      return ['Alice', 'Bob'];
    }
  }, [names]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.topBar}>
        <ThemedText style={styles.header}>Conversation Analysis</ThemedText>
      </View>

      {!!q && (
        <View style={styles.questionWrap}>
          {t ? <ThemedText style={styles.badge}>{String(t).toUpperCase()}</ThemedText> : null}
          <ThemedText type="subtitle" style={styles.question}>{q}</ThemedText>
        </View>
      )}

      <View style={styles.panel}>
        <ThemedText style={styles.panelTitle}>Fact Check (per speaker)</ThemedText>

        {/* Speaker A */}
        <View style={styles.personRow}>
          <View style={[styles.dot, { backgroundColor: Palette.blueDeep }]} />
          <View style={styles.personCol}>
            <ThemedText style={styles.personName}>{speakers[0] ?? 'Speaker A'}</ThemedText>
            <ThemedText style={styles.personDetail}>True: 2 • False: 1 • Unverified: 0</ThemedText>
          </View>
        </View>
        <View style={[styles.claimBlock, styles.claimBlockTrue]}>
          <View style={[styles.verdictPill, styles.truePill]}>
            <View style={styles.verdictRow}>
              <MaterialCommunityIcons name="check-circle" size={14} color={VERDICT_COLORS.trueText} />
              <ThemedText style={[styles.verdictText, styles.trueText]}>True</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.claimText}>“Global average temperatures have risen in recent decades.”</ThemedText>
          <ThemedText style={styles.claimNote}>Aligned with NASA/NOAA datasets; consistent warming trend observed.</ThemedText>
        </View>
        <View style={[styles.claimBlock, styles.claimBlockTrue]}>
          <View style={[styles.verdictPill, styles.truePill]}>
            <View style={styles.verdictRow}>
              <MaterialCommunityIcons name="check-circle" size={14} color={VERDICT_COLORS.trueText} />
              <ThemedText style={[styles.verdictText, styles.trueText]}>True</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.claimText}>“Sea levels have risen ~20 cm since 1900.”</ThemedText>
          <ThemedText style={styles.claimNote}>Supported by tide gauge and satellite altimetry records.</ThemedText>
        </View>
        <View style={[styles.claimBlock, styles.claimBlockFalse]}>
          <View style={[styles.verdictPill, styles.falsePill]}>
            <View style={styles.verdictRow}>
              <MaterialCommunityIcons name="close-circle" size={14} color={VERDICT_COLORS.falseText} />
              <ThemedText style={[styles.verdictText, styles.falseText]}>False</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.claimText}>“Current warming is mainly due to the sun’s activity.”</ThemedText>
          <ThemedText style={styles.claimNote}>Solar irradiance trends don’t match the recent warming pattern; GHGs are primary drivers.</ThemedText>
        </View>

        {/* Speaker B */}
        <View style={[styles.personRow, { marginTop: 10 }]}>
          <View style={[styles.dot, { backgroundColor: Palette.blueLight }]} />
          <View style={styles.personCol}>
            <ThemedText style={styles.personName}>{speakers[1] ?? 'Speaker B'}</ThemedText>
            <ThemedText style={styles.personDetail}>True: 1 • False: 0 • Unverified: 2</ThemedText>
          </View>
        </View>
        <View style={[styles.claimBlock, styles.claimBlockTrue]}>
          <View style={[styles.verdictPill, styles.truePill]}>
            <View style={styles.verdictRow}>
              <MaterialCommunityIcons name="check-circle" size={14} color={VERDICT_COLORS.trueText} />
              <ThemedText style={[styles.verdictText, styles.trueText]}>True</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.claimText}>“CO₂ concentrations surpassed 420 ppm recently.”</ThemedText>
          <ThemedText style={styles.claimNote}>Mauna Loa Observatory measurements confirm >420 ppm in recent years.</ThemedText>
        </View>
        <View style={[styles.claimBlock, styles.claimBlockUnverified]}>
          <View style={[styles.verdictPill, styles.unverifiedPill]}>
            <View style={styles.verdictRow}>
              <MaterialCommunityIcons name="help-circle" size={14} color={VERDICT_COLORS.unverifiedText} />
              <ThemedText style={[styles.verdictText, styles.unverifiedText]}>Unverified</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.claimText}>“Severe weather events have doubled in my city over 5 years.”</ThemedText>
          <ThemedText style={styles.claimNote}>Requires local time-series data; anecdotal without sources.</ThemedText>
        </View>
        <View style={[styles.claimBlock, styles.claimBlockUnverified]}>
          <View style={[styles.verdictPill, styles.unverifiedPill]}>
            <View style={styles.verdictRow}>
              <MaterialCommunityIcons name="help-circle" size={14} color={VERDICT_COLORS.unverifiedText} />
              <ThemedText style={[styles.verdictText, styles.unverifiedText]}>Unverified</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.claimText}>“Switching to EVs halves total emissions for everyone.”</ThemedText>
          <ThemedText style={styles.claimNote}>Depends on grid mix, driving patterns, and lifecycle assumptions.</ThemedText>
        </View>
      </View>

      <View style={styles.panel}>
        <ThemedText style={styles.panelTitle}>Argument Map</ThemedText>
        <ThemedText>
          {`${speakers[0] ?? 'Speaker A'} (A1): Human-driven warming; ${speakers[1] ?? 'Speaker B'} (B1): natural cycles; ${
            speakers[0] ?? 'Speaker A'
          } (A2): cites CO₂ data; ${speakers[1] ?? 'Speaker B'} (B2): concedes partial role of GHGs.`}
        </ThemedText>
      </View>

      <View style={styles.panel}>
        <ThemedText style={styles.panelTitle}>Summary</ThemedText>
        <ThemedText>
          The discussion focused on the climate question. Consensus moved toward acknowledging a dominant human influence, while noting uncertainties in local impacts and timelines.
        </ThemedText>
      </View>
      <View style={styles.actions}>
        <ThemedText style={styles.link} onPress={() => router.replace('/')}>Done</ThemedText>
      </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 56,
    paddingHorizontal: 20,
    gap: 12,
  },
  topBar: {
    alignItems: 'center',
    marginBottom: 8,
  },
  header: {
    fontFamily: 'DMSans_700Bold',
    color: Palette.blueDeep,
    fontSize: 22,
  },
  scrollContent: {
    paddingBottom: 24,
    gap: 12,
  },
  questionWrap: {
    marginBottom: 8,
    gap: 6,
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
    alignSelf: 'flex-start',
  },
  question: {
    color: Palette.blueDeep,
  },
  panel: {
    backgroundColor: 'rgba(23,86,118,0.10)',
    borderColor: 'rgba(23,86,118,0.18)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  claimBlock: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 10,
    padding: 10,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(23,86,118,0.16)',
  },
  claimBlockTrue: {
    backgroundColor: VERDICT_COLORS.trueBg,
    borderColor: VERDICT_COLORS.trueBorder,
  },
  claimBlockFalse: {
    backgroundColor: VERDICT_COLORS.falseBg,
    borderColor: VERDICT_COLORS.falseBorder,
  },
  claimBlockUnverified: {
    backgroundColor: VERDICT_COLORS.unverifiedBg,
    borderColor: VERDICT_COLORS.unverifiedBorder,
  },
  verdictPill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 2,
  },
  truePill: {
    backgroundColor: 'rgba(34,197,94,0.18)',
  },
  falsePill: {
    backgroundColor: 'rgba(239,68,68,0.18)',
  },
  unverifiedPill: {
    backgroundColor: 'rgba(234,179,8,0.18)',
  },
  verdictText: {
    fontFamily: 'DMSans_700Bold',
    color: Palette.blueDeep,
  },
  trueText: { color: VERDICT_COLORS.trueText },
  falseText: { color: VERDICT_COLORS.falseText },
  unverifiedText: { color: VERDICT_COLORS.unverifiedText },
  verdictRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  claimText: {
    color: Palette.blueDeep,
  },
  claimNote: {
    fontSize: 14,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  personCol: {
    gap: 2,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  personName: {
    fontFamily: 'DMSans_700Bold',
    color: Palette.blueDeep,
  },
  personDetail: {
    fontSize: 14,
  },
  panelTitle: {
    fontFamily: 'DMSans_700Bold',
    color: Palette.blueDeep,
    marginBottom: 2,
  },
  actions: {
    alignItems: 'center',
    marginTop: 8,
  },
  link: {
    color: Palette.redPrimary,
    fontFamily: 'DMSans_700Bold',
  },
});



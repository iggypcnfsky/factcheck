import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, Share, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CheckCircle2, GitBranch, FileText, Copy as CopyIcon } from 'lucide-react-native';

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
  const [activeTab, setActiveTab] = useState<'fact' | 'map' | 'summary'>('fact');
  const [activeSpeaker, setActiveSpeaker] = useState<number>(0);
  const handleCopy = async () => {
    const header = `Analysis — ${q ?? 'Conversation'}`;
    const tab = activeTab === 'fact' ? 'Fact Check' : activeTab === 'map' ? 'Argument Map' : 'Summary';
    const text = `${header}\nSection: ${tab}`;
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && (navigator as any).clipboard?.writeText) {
        await (navigator as any).clipboard.writeText(text);
        return;
      }
    } catch {}
    try {
      await Share.share({ message: text });
    } catch {}
  };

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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabBarScroll}
        contentContainerStyle={styles.tabBar}
      >
        <Pressable
          onPress={() => setActiveTab('fact')}
          style={[styles.tabPill, styles.tabPillFact, activeTab === 'fact' && styles.tabPillActiveFact]}
          accessibilityRole="button"
          accessibilityLabel="Show Fact Check"
        >
          <View style={styles.tabRow}>
            <CheckCircle2 size={16} color={Palette.redPrimary} />
            <ThemedText style={[styles.tabLabel, styles.tabLabelFact]}>Fact Check</ThemedText>
          </View>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('map')}
          style={[styles.tabPill, styles.tabPillMap, activeTab === 'map' && styles.tabPillActiveMap]}
          accessibilityRole="button"
          accessibilityLabel="Show Argument Map"
        >
          <View style={styles.tabRow}>
            <GitBranch size={16} color={Palette.blueDeep} />
            <ThemedText style={[styles.tabLabel, styles.tabLabelMap]}>Argument Map</ThemedText>
          </View>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('summary')}
          style={[styles.tabPill, styles.tabPillSummary, activeTab === 'summary' && styles.tabPillActiveSummary]}
          accessibilityRole="button"
          accessibilityLabel="Show Summary"
        >
          <View style={styles.tabRow}>
            <FileText size={16} color={Palette.blueLight} />
            <ThemedText style={[styles.tabLabel, styles.tabLabelSummary]}>Summary</ThemedText>
          </View>
        </Pressable>
      </ScrollView>

      {activeTab === 'fact' && (
        <View style={styles.subTabBar}>
          {[0, 1].map((idx) => (
            <Pressable
              key={idx}
              onPress={() => setActiveSpeaker(idx)}
              style={[styles.tabPill, activeSpeaker === idx && styles.tabPillActive]}
              accessibilityRole="button"
              accessibilityLabel={`Show ${speakers[idx] ?? `Speaker ${idx + 1}`}`}
            >
              <ThemedText style={[styles.tabLabel, activeSpeaker === idx && styles.tabLabelActive]}>
                {speakers[idx] ?? `Speaker ${idx + 1}`}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      )}

      {activeTab === 'fact' && (
      <View style={styles.factSection}>

        {activeSpeaker === 0 && (
          <>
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
          </>
        )}

        {activeSpeaker === 1 && (
          <>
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
          </>
        )}
      </View>
      )}

      {activeTab === 'map' && (
      <View style={[styles.panel, styles.panelSpacious]}>
        <ThemedText style={styles.panelTitle}>Argument Map</ThemedText>
        <ThemedText>
          {`${speakers[0] ?? 'Speaker A'} (A1): Human-driven warming; ${speakers[1] ?? 'Speaker B'} (B1): natural cycles; ${
            speakers[0] ?? 'Speaker A'
          } (A2): cites CO₂ data; ${speakers[1] ?? 'Speaker B'} (B2): concedes partial role of GHGs.`}
        </ThemedText>
      </View>
      )}

      {activeTab === 'summary' && (
      <View style={[styles.panel, styles.panelSpacious]}>
        <ThemedText style={styles.panelTitle}>Summary</ThemedText>
        <ThemedText>
          The discussion focused on the climate question. Consensus moved toward acknowledging a dominant human influence, while noting uncertainties in local impacts and timelines.
        </ThemedText>
      </View>
      )}
      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [styles.outlineButton, pressed && { opacity: 0.9 }]}
          onPress={() => router.replace('/')}
          accessibilityRole="button"
          accessibilityLabel="Done"
        >
          <View style={styles.buttonRow}>
            <CheckCircle2 size={18} color={Palette.blueDeep} />
            <ThemedText style={styles.outlineLabel}>Done</ThemedText>
          </View>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.outlineButton, pressed && { opacity: 0.9 }]}
          onPress={handleCopy}
          accessibilityRole="button"
          accessibilityLabel="Copy"
        >
          <View style={styles.buttonRow}>
            <CopyIcon size={18} color={Palette.blueDeep} />
            <ThemedText style={styles.outlineLabel}>Copy</ThemedText>
          </View>
        </Pressable>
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
  tabBarScroll: {
    marginHorizontal: -20,
  },
  tabBar: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  factSection: {
    marginTop: 6,
  },
  tabPill: {
    backgroundColor: 'transparent',
    borderColor: Palette.blueDeep,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  tabPillActive: {
    backgroundColor: 'rgba(23,86,118,0.10)',
  },
  tabPillFact: { borderColor: Palette.redPrimary },
  tabPillActiveFact: { backgroundColor: 'rgba(214,40,57,0.10)' },
  tabPillMap: { borderColor: Palette.blueDeep },
  tabPillActiveMap: { backgroundColor: 'rgba(23,86,118,0.10)' },
  tabPillSummary: { borderColor: Palette.blueLight },
  tabPillActiveSummary: { backgroundColor: 'rgba(75,163,195,0.10)' },
  tabLabel: {
    color: Palette.blueDeep,
    fontFamily: 'DMSans_700Bold',
  },
  tabLabelActive: { color: Palette.blueDeep },
  tabLabelFact: { color: Palette.redPrimary },
  tabLabelMap: { color: Palette.blueDeep },
  tabLabelSummary: { color: Palette.blueLight },
  tabRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  subTabBar: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
    marginBottom: 6,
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
    padding: 16,
    gap: 10,
  },
  panelSpacious: {
    marginTop: 8,
  },
  claimBlock: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(23,86,118,0.16)',
    marginTop: 12,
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
    alignItems: 'stretch',
    marginTop: 16,
    gap: 10,
    paddingHorizontal: 4,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: Palette.blueDeep,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  outlineLabel: {
    color: Palette.blueDeep,
    fontSize: 16,
    fontFamily: 'DMSans_700Bold',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});



import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Palette } from '@/constants/Colors';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

type Participant = { id: string; name: string };

const SPEAKER_COLORS = ['#D62839', '#BA324F', '#175676', '#4BA3C3', '#CCE6F4'];

export default function ConversationScreen() {
  const router = useRouter();
  const { q, t } = useLocalSearchParams<{ q?: string; t?: string }>();
  const [isRecording, setIsRecording] = useState(false);
  const [activeSpeakerId, setActiveSpeakerId] = useState<string | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([
    { id: 'p1', name: 'Speaker 1' },
    { id: 'p2', name: 'Speaker 2' },
  ]);
  const [transcriptLines, setTranscriptLines] = useState<string[]>([]);
  const [selectedColorIndexById, setSelectedColorIndexById] = useState<Record<string, number>>({ p1: 2, p2: 3 });

  const conversationBg = useMemo(() => {
    const key = activeSpeakerId ?? participants[0]?.id;
    const color = key ? SPEAKER_COLORS[selectedColorIndexById[key] ?? 2] : Palette.ice;
    return `${color}20`;
  }, [participants, selectedColorIndexById, activeSpeakerId]);

  const addParticipant = () => {
    const nextIndex = participants.length + 1;
    setParticipants((prev) => [...prev, { id: `p${nextIndex}`, name: `Speaker ${nextIndex}` }]);
    setSelectedColorIndexById((prev) => ({ ...prev, [`p${nextIndex}`]: nextIndex % SPEAKER_COLORS.length }));
  };

  const updateName = (id: string, name: string) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const removeParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
    setSelectedColorIndexById((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const cycleColor = (id: string) => {
    setSelectedColorIndexById((prev) => {
      const idx = prev[id] ?? 0;
      return { ...prev, [id]: (idx + 1) % SPEAKER_COLORS.length };
    });
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: conversationBg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Go back" style={styles.backBtn}>
            <ThemedText style={styles.backLabel}>{'<'} Back</ThemedText>
          </Pressable>
          <Pressable
            style={styles.finishBtn}
            accessibilityLabel="Finish conversation"
            onPress={() =>
              router.push({
                pathname: '/analysis-loading',
                params: { q, t, names: JSON.stringify(participants.map((p) => p.name)) },
              })
            }>
          <ThemedText style={styles.finishLabel}>Finish Conversation</ThemedText>
          </Pressable>
        </View>
        {!!q && (
          <View style={styles.questionWrap}>
            {t ? <ThemedText style={styles.badge}>{String(t).toUpperCase()}</ThemedText> : null}
            <ThemedText type="subtitle" style={styles.question}>{q}</ThemedText>
          </View>
        )}

        <View style={styles.participants}>
          <ThemedText style={styles.sectionLabel}>Participants</ThemedText>
          {participants.map((p) => {
            const color = SPEAKER_COLORS[selectedColorIndexById[p.id] ?? 0];
            return (
              <View key={p.id} style={styles.participantRow}>
                <Pressable onPress={() => cycleColor(p.id)} style={[styles.colorDot, { backgroundColor: color }]} accessibilityLabel={`Change color for ${p.name}`} />
                <TextInput
                  style={styles.nameInput}
                  value={p.name}
                  onChangeText={(t) => updateName(p.id, t)}
                  placeholder="Speaker name"
                  placeholderTextColor="#7A8C98"
                />
                <Pressable onPress={() => removeParticipant(p.id)} style={styles.removeBtn} accessibilityLabel={`Remove ${p.name}`}>
                  <ThemedText style={styles.removeIcon}>✕</ThemedText>
                </Pressable>
              </View>
            );
          })}
          <Pressable style={styles.addButton} onPress={addParticipant} accessibilityLabel="Add participant">
            <ThemedText style={styles.addButtonLabel}>+ Add Speaker</ThemedText>
          </Pressable>
        </View>

        <View style={styles.transcript}>
          <ThemedText style={styles.sectionLabel}>Live Transcript</ThemedText>
          {transcriptLines.length === 0 ? (
            <ThemedText style={styles.placeholder}>Transcript will appear here…</ThemedText>
          ) : (
            <FlatList
              data={transcriptLines}
              keyExtractor={(item, idx) => `${idx}`}
              renderItem={({ item }) => <ThemedText>{item}</ThemedText>}
            />
          )}
        </View>

        <View style={styles.speakerControls}>
          {participants.map((p) => {
            const color = SPEAKER_COLORS[selectedColorIndexById[p.id] ?? 0];
            const isActive = activeSpeakerId === p.id && isRecording;
            return (
              <Pressable
                key={p.id}
                style={({ pressed }) => [
                  styles.speakerBtn,
                  isActive ? { backgroundColor: color, borderColor: color } : { backgroundColor: 'transparent', borderColor: color },
                  pressed && { transform: [{ scale: 0.98 }] },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`${isActive ? 'Stop' : 'Start'} for ${p.name}`}
                onPress={() => {
                  if (activeSpeakerId === p.id) {
                    setIsRecording((v) => !v);
                  } else {
                    setActiveSpeakerId(p.id);
                    setIsRecording(true);
                  }
                }}
              >
                <ThemedText style={[styles.speakerBtnIcon, isActive ? { color: '#FFFFFF' } : { color }]}>
                  {isActive ? '■' : '🎤'}
                </ThemedText>
                <ThemedText style={[styles.speakerBtnLabel, isActive ? { color: '#FFFFFF' } : { color }]}>
                  {isActive ? 'Stop' : 'Start'}
                </ThemedText>
                <ThemedText style={[styles.speakerBtnName, isActive ? { color: '#FFFFFF' } : { color }]} numberOfLines={1}>
                  {p.name}
                </ThemedText>
              </Pressable>
            );
          })}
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
    gap: 16,
  },
  scrollContent: {
    paddingBottom: 24,
    gap: 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backLabel: {
    color: Palette.blueDeep,
    fontFamily: 'DMSans_700Bold',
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
  finishBtn: {
    backgroundColor: Palette.redPrimary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 999,
  },
  finishLabel: {
    color: '#FFFFFF',
    fontFamily: 'DMSans_700Bold',
  },
  participants: {
    backgroundColor: 'rgba(23,86,118,0.12)',
    borderRadius: 12,
    padding: 12,
    borderColor: 'rgba(23,86,118,0.16)',
    borderWidth: 1,
  },
  sectionLabel: {
    fontFamily: 'DMSans_700Bold',
    color: Palette.blueDeep,
    marginBottom: 8,
  },
  participantRow: {
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  nameInput: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderColor: 'rgba(23,86,118,0.4)',
    borderWidth: 2,
    fontSize: 16,
    color: Palette.blueDeep,
    fontFamily: 'DMSans_400Regular',
    flex: 1,
  },
  removeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  removeIcon: {
    color: Palette.redPrimary,
    fontFamily: 'DMSans_700Bold',
    fontSize: 18,
    lineHeight: 18,
  },
  addButton: {
    alignSelf: 'flex-start',
    backgroundColor: 'transparent',
    borderColor: Palette.blueDeep,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    marginTop: 4,
  },
  addButtonLabel: {
    color: Palette.blueDeep,
    fontFamily: 'DMSans_700Bold',
  },
  transcript: {
    height: 160,
    backgroundColor: 'rgba(23,86,118,0.12)',
    borderRadius: 12,
    padding: 12,
    borderColor: 'rgba(23,86,118,0.16)',
    borderWidth: 1,
  },
  placeholder: {
    color: '#64748B',
  },
  speakerControls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  speakerBtn: {
    flexGrow: 1,
    flexBasis: '48%',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  speakerBtnIcon: {
    fontSize: 20,
    fontFamily: 'DMSans_700Bold',
  },
  speakerBtnLabel: {
    fontSize: 16,
    fontFamily: 'DMSans_700Bold',
  },
  speakerBtnName: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: 'DMSans_500Medium',
  },
});



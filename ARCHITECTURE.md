## FACTCHECK — Architecture

FACTCHECK is a mobile game that helps people have better conversations around contentious statements. Players select or shuffle a statement (e.g., “The earth is flat”), set participants, then pass the phone like a microphone. The app records and transcribes speech in real-time, attributes utterances to the current holder, and sends the conversation to an AI analysis service for per-person fact checks, argument maps, conversation evolution, and bias summaries.

This document outlines the system architecture, flows, data model, and integration points for an MVP and near-term evolutions.

### Goals
- Provide a playful, structured way to discuss statements.
- Low-friction setup: pick statement → set participants → talk.
- Real-time transcription and clear attribution of who said what.
- Post-conversation analysis: fact-check per participant, argument mapping, evolution timeline, and a summary with biases.

### Non-Goals (MVP)
- No automatic speaker diarization; attribution is manual via a “Pass the mic” action.
- No multi-device session; a single phone is used as the “mic”.
- Demo content is local; AI-sourced statements can be added later.
- Server-side transcription and analysis (on-device Whisper can be a future option).

---

## High-Level System

```mermaid
flowchart LR
  subgraph Mobile App (Expo React Native)
    A[Statement Select/Shuffle] --> B[Participants Setup]
    B --> C[Game/Recorder Screen]
    C -->|Real-time partials| D[Transcript View]
    C -->|End Conversation| E[Submit for Analysis]
    E --> F[Results/Report]
    F --> G[History]
  end

  subgraph Backend Services
    H[(Storage: Audio/Reports)]
    I[Transcription Service\n(Whisper/3rd-party)]
    J[Analysis Orchestrator\n(LLM + Fact Checker)]
    K[Fact-Checking Engine\n(Search/Retrieval)]
  end

  C -. stream/chunks .-> I
  I -->|partials/finals| D
  I -->|final transcript| J
  E -->|transcript + metadata| J
  J -->|queries| K
  K -->|citations/scores| J
  J -->|report| F
  J --> H
  C --> H
```

---

## Mobile App Architecture (Expo React Native)

Project skeleton (this repo):
- `app/` — screens/navigation (Expo Router). Currently includes tabs and example screens.
- `components/` — shared UI.
- `hooks/` — theming and utilities.

Screens (current MVP UI):
- `app/(tabs)/index.tsx`: Home – shuffle a statement from demo content; press Start to begin with the currently displayed statement (no re-selection mid-flow).
- `app/conversation.tsx`: Conversation – participant management (add/remove, rename, color), exclusive per-speaker Start/Stop controls, smaller live transcript, Finish Conversation.
- `app/analysis-loading.tsx`: Loading/analysis progress (shows steps and progress bar), then routes to results.
- `app/analysis-results.tsx`: Results/Report with per-speaker fact checks, argument map text, and a summary. Scrollable layout.
- `app/select-question.tsx`: Optional browse/search screen (not used in the default Start flow; retained for future AI/browse flows).

State management:
- Lightweight React state for UI-only MVP. Future: Context + persistence (`expo-sqlite` or `AsyncStorage`).
- Explicit active speaker selection via per-speaker Start/Stop controls (only one speaker can be active at a time).

Audio capture & transcription:
- MVP UI only (no audio wired yet). Future: `expo-av` to record PCM/Opus, stream to server (WebSocket/HTTP).
- Display partial transcripts inline; store “final” segments when server confirms.

Attribution model (MVP):
- Exclusive Start/Stop buttons per speaker. Activating one speaker automatically deactivates others; segments are attributed to the active speaker.
- This avoids diarization and simplifies correctness.

Offline behavior (MVP):
- If offline, record locally; once online, upload audio/transcript for analysis. Disable “live” partials if no connection.

Permissions & UX:
- Request microphone access before recording; show clear cues for active speaker and recording status.

UI/UX notes (current):
- DM Sans font loaded via remote TTFs (Google Fonts) using `expo-font`.
- Palette uses: primary reds `#D62839`, `#BA324F`; blues `#1E6F93` (brighter deep blue), `#4BA3C3`; light `#CCE6F4`.
- Conversation is scrollable; participant rows have color dots (tap to cycle), outlined name inputs, and a remove icon. Per-speaker Start/Stop buttons are outlined by default and fill with the speaker color when active. Background subtly tints with the active speaker color.
- Tabs are hidden; custom minimal headers/back buttons on detail screens.

---

## Backend Services (Reference Implementation)

While this repo currently ships only the mobile client, the following backend is assumed for MVP. You can implement a thin node service or leverage managed APIs.

API Gateway (HTTPS):
- POST `/transcriptions/stream` (WebSocket): accepts audio chunks; returns partial/final transcripts.
- POST `/transcriptions/upload` (HTTP): accepts a file/segments; returns transcript.
- POST `/analysis` (HTTP): accepts transcript with speaker turns + statement and participant metadata (names/colors); returns job id.
- GET `/analysis/:jobId` (HTTP): returns analysis status and final report when ready.

Transcription Service:
- Provider abstraction for Whisper/OpenAI/Deepgram/AssemblyAI.
- Emits partials with timestamps and participant attribution (echoed back from client) and final segments.

Analysis Orchestrator:
- Consumes final transcripts and context (question text/type, participant names/colors).
- Normalizes structure; runs LLM prompts to:
  - Fact-check claims per participant, grounded in the given question/topic (not generic facts).
  - Build argument maps per participant and a cross-participant map.
  - Trace conversation evolution (who responded to what, where claims were challenged).
  - Summarize outcomes and biases.
- Outputs structured JSON with citations.

Fact-Checking Engine:
- Uses web search/retrieval (e.g., Wikipedia, SERP APIs, Perplexity) to source evidence.
- Normalizes sources and provides confidence scores and links.

Storage:
- Object storage (audio, artifacts), SQL DB (sessions, transcripts, reports).
- For privacy, audio retention is configurable (e.g., delete original audio after analysis).

---

## Data Model (MVP)

Key entities:
- Statement
  - `id`, `text`, `type` (fact | opinion), `source` (demo | ai), `tags[]`
- Participant
  - `id`, `name`, `color`, `order`
- GameSession
  - `id`, `statementId`, `participants[]`, `status` (draft | recording | analyzing | complete | failed), `startedAt`, `endedAt`
- Utterance
  - `id`, `sessionId`, `participantId`, `startedAt`, `endedAt`, `text`, `isFinal`
- AnalysisReport
  - `id`, `sessionId`, `summary`, `biases[]`, `citations[]`, `perParticipant[]`, `argumentGraph`, `timeline`

Example AnalysisReport (abridged):

```json
{
  "id": "rep_123",
  "sessionId": "sess_123",
  "summary": "Conversation focused on X; consensus on Y.",
  "biases": [
    { "participantId": "p1", "type": "confirmation", "evidence": "..." }
  ],
  "citations": [
    { "claimId": "c45", "url": "https://example.org", "title": "...", "confidence": 0.82 }
  ],
  "perParticipant": [
    {
      "participantId": "p1",
      "claims": [
        {
          "id": "c45",
          "text": "Sea levels have risen ~20 cm since 1900",
          "verdict": "true",
          "explanation": "Supported by tide gauge and satellite altimetry records",
          "citations": [
            { "url": "https://climate.nasa.gov/", "title": "NASA Climate" }
          ]
        }
      ],
      "argumentMap": { "nodes": [], "edges": [] }
    }
  ],
  "argumentGraph": { "nodes": [], "edges": [] },
  "timeline": [
    { "utteranceId": "u1", "participantId": "p1", "events": ["claim:c45"] }
  ]
}
```

---

## Core Flows

### 1) Statement Selection
1. User opens home screen.
2. Tap “Shuffle” to pick a random statement.
   - MVP source: in-app demo list.
   - Future: fetch from AI suggestion endpoint.

### 2) Participants Setup
1. Enter participant names and ordering; assign colors.
2. Continue to the Game screen.

### 3) Recording & Real-time Transcription
1. Start recording; `currentParticipantId` is set.
2. When the phone is passed, tap “Pass the mic” to switch `currentParticipantId`.
3. Audio is streamed; service returns partial/final segments.
4. UI displays partials; final segments replace partials.
5. End conversation → finalize transcription.

### 4) Analysis & Results
1. Submit final transcript + metadata to `/analysis`.
2. Poll or subscribe for job status.
3. Show report: per-person fact checks, argument maps, evolution, summary/biases.
4. Save session/report to local history.

Sequence (abridged):

```mermaid
sequenceDiagram
  participant User
  participant App
  participant Transcribe as Transcription
  participant Analyze as Analysis

  User->>App: Start Game (statement, participants)
  App->>Transcribe: Stream audio chunks (speakerId)
  Transcribe-->>App: Partial transcripts
  User->>App: Pass the mic (change speaker)
  App->>Transcribe: Continue stream (new speakerId)
  User->>App: End conversation
  App->>Transcribe: Finalize
  Transcribe-->>App: Final transcript
  App->>Analyze: Submit transcript + metadata
  Analyze-->>App: Job accepted (jobId)
  App->>Analyze: Poll status
  Analyze-->>App: Report ready (JSON)
  App->>User: Render Results
```

---

## Privacy, Security, and Consent
- Microphone permission is required; clearly inform users.
- Encrypt in transit (HTTPS/WSS). Avoid sending unnecessary PII.
- Configurable audio retention; option to delete audio after analysis.
- Store API keys server-side; mobile app should only talk to your backend.

---

## Error Handling & Resilience
- Microphone denied → disable recording with guidance.
- Network loss → buffer locally; resume streaming when online.
- Transcription timeouts → allow manual retry/continue from last segment.
- Analysis failures → keep transcript visible; allow resubmission.

---

## Observability
- Minimal analytics: session counts, duration, completion rate (privacy-conscious).
- Client logs (redacted) around audio start/stop, network reconnects, analysis job ids.

---

## Configuration
- Mobile: base API URL, feature flags (e.g., live partials), demo content toggle.
- Server: provider keys (Whisper/OpenAI/Deepgram), search API keys, storage buckets, retention policy.

---

## MVP Implementation Plan (Incremental)
1) Local demo content + participants + recording UI; store utterances locally without real-time server.
2) Add transcription streaming (managed provider) and render partial/final segments.
3) Add `/analysis` endpoint consuming the full transcript; return structured JSON; render Results.
4) Add history; configurable audio retention; basic citations.

---

## Appendix: Minimal API Contracts (MVP)

POST `/transcriptions/stream` (WebSocket)
- Client → Server messages:
  - `{ type: "start", sessionId, sampleRate }`
  - `{ type: "audio", speakerId, chunkBase64, startedAt, endedAt }`
  - `{ type: "stop" }`
- Server → Client messages:
  - `{ type: "partial", speakerId, text, startedAt, endedAt }`
  - `{ type: "final", speakerId, text, startedAt, endedAt, utteranceId }`

POST `/transcriptions/upload`
- Form-data: `file`, `sessionId`, `participants[]`
- Response: `{ transcript: Utterance[] }`

POST `/analysis`
- Body:
```json
{
  "sessionId": "sess_123",
  "statement": { "id": "st_1", "text": "The earth is flat", "type": "fact" },
  "participants": [ { "id": "p1", "name": "Alice" } ],
  "utterances": [
    { "id": "u1", "speakerId": "p1", "text": "...", "startedAt": 0, "endedAt": 4.2 }
  ]
}
```
- Response: `{ jobId: "job_123" }`

GET `/analysis/:jobId`
- Response (pending): `{ status: "running" }`
- Response (done): `{ status: "complete", report: AnalysisReport }`

---

## Future Enhancements
- On-device Whisper via `whisper.cpp` RN bridge for private/offline transcription.
- Automatic speaker diarization as a fallback when users forget to “Pass the mic”.
- AI statement generator with safety filters and topic selection.
- Multi-device mode: BLE token passing or network-based “mic token”.
- Rich argument visualization (per-person and cross-person) with interactive timelines.
- Multilingual transcription and translation.



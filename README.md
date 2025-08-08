# FACTCHECK

FACTCHECK is a mobile game that helps people have better conversations around contentious statements. Players pick a statement, set participants, then “pass the mic” while the app transcribes and later generates a per-person fact check, argument map, and summary.

For deeper technical details, see `ARCHITECTURE.md`.

## Concept & Approach
- **Problem**: Debates devolve quickly; people talk past each other, and facts get muddled.
- **Approach**: A playful, structured, single-device experience that encourages turn-taking, captures a transcript, and runs analysis to highlight claims, agreements, and disagreements.
- **MVP constraints**: Manual mic passing (no diarization), single device, demo statements, client UI only (server described as reference).

## Gameplay Flow (MVP)
1. Shuffle/select a statement on Home.
2. Add or rename participants and set their order/colors.
3. Conversation screen: one active speaker at a time (Start/Stop). Pass the phone to switch speakers.
4. Finish → analysis loading → results with per-speaker fact checks, argument map, and summary.

## Key Features
- **Per-speaker fact checks** with clear verdicts (True/False/Unverified) and darker, high-contrast colors for legibility.
- **Argument map** and **conversation summary** to reflect the debate’s shape and movement.
- **Simple mic-passing attribution** for correctness without diarization complexity.

## Tech Stack
- **Mobile app**: Expo (React Native, TypeScript), Expo Router, React 19
- **UI**: `DM Sans` font, custom palette in `constants/Colors.ts`, components in `components/`
- **Icons**: `lucide-react-native` (SVG via `react-native-svg`)
- **State**: Lightweight React state (MVP). Future: context + persistence
- **Transcription/Analysis (reference)**: External services/APIs (see Backend section)

## App Structure
- `app/` — screens & navigation (file-based routing)
  - `app/(tabs)/index.tsx` — Home (shuffle/select + Start)
  - `app/conversation.tsx` — Conversation (mic passing, live transcript UI stub)
  - `app/analysis-loading.tsx` — Analysis progress
  - `app/analysis-results.tsx` — Results report (fact checks, argument map, summary)
  - `app/select-question.tsx` — Optional statement browser (future)
- `components/` — shared UI (`ThemedText`, `ThemedView`, `Collapsible`, etc.)
- `hooks/` — theming utilities
- `constants/Colors.ts` — FACTCHECK palette and theme tokens

## Analysis Pipeline (Reference)
1. Record & stream audio to a transcription provider (e.g., Whisper/3rd-party) for partials and finals.
2. Submit final transcript + metadata to an analysis service (LLM + retrieval-based fact checker).
3. Receive a structured report (per participant claims, verdicts, citations, argument graph, summary).

Back-end reference endpoints are defined in `ARCHITECTURE.md` (e.g., `/transcriptions/stream`, `/analysis`).

## Installation
```bash
npm install
```

## Run
```bash
npx expo start
```

Open on an iOS Simulator, Android Emulator, or via Expo Go.

## Notes for Development
- Fonts are loaded via `expo-font`.
- Icons use `lucide-react-native`; ensure `react-native-svg` is installed (already included).
- Palette: reds `#D62839`, `#BA324F`; blues `#175676` (deep), `#4BA3C3`; light `#CCE6F4`.
- Results page emphasizes darker verdict colors and Lucide icons for clear fact-checking status.

## Roadmap (select)
- Real-time audio capture and streaming (`expo-av`) to a provider.
- `/analysis` backend returning structured JSON with citations.
- Local history, privacy controls (configurable audio retention).
- Optional AI statement generation and richer argument visualization.

## Privacy & Consent
- Clearly request microphone permission and inform users about recording.
- Send data over HTTPS/WSS only; keep secrets on the server.
- Allow configurable audio retention and easy data removal.

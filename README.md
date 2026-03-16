# Switchify — CALL Scotland Webinar Presentation

A web-based presentation app built for Owen McGirr's CALL Scotland webinar on March 18, 2026.

## About

This is a Next.js presentation app with ElevenLabs text-to-speech narration, built to be accessible and switch-control friendly. Slides auto-advance when narration finishes.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- TypeScript
- Tailwind CSS
- [ElevenLabs](https://elevenlabs.io/) TTS (Will voice)
- [qrcode.react](https://github.com/zpao/qrcode.react)

## Getting Started

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root:

```bash
cp .env.local.example .env.local
```

3. Add your ElevenLabs API key to `.env.local`:

```
NEXT_PUBLIC_ELEVENLABS_API_KEY=your_api_key_here
```

4. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- Slide navigation via Next/Previous buttons or arrow keys
- ElevenLabs narration auto-plays on each slide
- Auto-advances to the next slide when narration ends
- YouTube video slide with muted playback and narration overlay
- QR codes on relevant slides
- Fullscreen mode
- Accessible — large click targets, ARIA labels, keyboard navigation

## Adding Slides

Edit `src/lib/slides.ts`. Each slide supports:

| Field | Description |
|---|---|
| `type` | `title`, `content`, `video` |
| `heading` | Slide heading |
| `bullets` | Array of bullet point strings |
| `callout` | Highlighted quote at the bottom |
| `audioText` | Text sent to ElevenLabs for narration |
| `speakerNotes` | Private notes (hidden from audience) |
| `videoId` | YouTube video ID (for `type: 'video'`) |
| `qrUrl` | URL to generate a QR code from |

## About Switchify

Switchify is an Android accessibility app that lets switch users control their phone with physical switches, Bluetooth switches, or camera gestures.

- [Google Play Store](https://play.google.com/store/apps/details?id=com.enaboapps.switchify)
- [LinkedIn](https://www.linkedin.com/in/owenmcgirr)

# ConvertHub

> Free file converters & media downloaders. No signup. No limits.

**Live:** [converthub.vercel.app](https://converthub.vercel.app) *(deploy after setup)*

## Features

### Converters
- **MD → Word** — Markdown to DOCX
- **Word → PDF** — DOCX to PDF (print-to-PDF)
- **Image Converter** — PNG, JPG, WEBP, BMP with quality control
- **Audio Converter** — MP3, WAV, OGG, WEBM via Web Audio API
- **Video → Audio** — Extract audio from any video

### Downloaders
- **Video Downloader** — YouTube URL to MP4/MP3 *(requires backend proxy)*
- **Instagram** — Posts, Reels, Carousels *(requires API)*
- **Social Media** — TikTok, Snapchat, Twitter/X *(requires API)*

## Tech Stack
- Next.js 15 + TypeScript + Tailwind CSS
- `docx` for Word generation
- Canvas API for image conversion
- Web Audio API for audio conversion
- Google AdSense ready (replace `ca-pub-XXXXXXXXXXXXXXXX`)

## Monetization
Replace the AdSense client ID in `src/app/layout.tsx`:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID"
  crossOrigin="anonymous"></script>
```

## Getting Started
```bash
npm install
npm run dev
```

## Deploy
```bash
vercel --prod
```

## ⚠️ Legal Notice
Downloaders are for personal use only. Respect copyright and platform Terms of Service. Google AdSense may restrict ads on downloader pages — place ads primarily on converter pages.

---
Built by [Mohamed Ajmal Ifthikar](https://github.com/ajmaliifthikar-ux)

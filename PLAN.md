# fileforge. — Project Plan

## Vision
All-in-one file converter + media downloader suite. Free for community, monetized via Google AdSense.

## Architecture
- **Frontend:** Next.js 15 + Tailwind + TypeScript
- **Converters:** Client-side where possible (ffmpeg.wasm, Canvas, browser APIs)
- **Downloaders:** Serverless proxy functions + external APIs
- **Ads:** Google AdSense (compliant sections only)
- **Host:** Vercel + GitHub

## Feature Matrix

### Converters (Phase 1)
| Tool | Library | Status |
|------|---------|--------|
| MD → Word | `mammoth` + `docx` | ✅ |
| Word → PDF | `mammoth` + `jsPDF` | ✅ |
| Image (any → any) | Canvas API | ✅ |
| Audio (any → any) | `ffmpeg.wasm` | ✅ |
| Video → Audio | `ffmpeg.wasm` | ✅ |

### Downloaders (Phase 2)
| Tool | Method | Notes |
|------|--------|-------|
| Video → Audio (URL) | `youtube-dl` API proxy | YouTube TOS warning |
| Instagram carousel | External API | Rate limited |
| Snapchat | External API | Fragile |
| TikTok | External API | Fragile |

### Ads Strategy
- Place ads on converter pages (safe, compliant)
- Avoid ads on downloader pages (policy risk)
- Use 3 ad units: header banner, sidebar, between tools

## Monetization Warning
Google AdSense **prohibits** sites focused on:
- Copyright infringement (downloading from social media)
- Adult content, violence, hacking tools

**Recommendation:** Lead with converters (fully compliant). Keep downloaders as secondary with clear disclaimers.

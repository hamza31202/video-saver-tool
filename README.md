# Video Saver – Download Your Own Videos

A free, private browser tool to save videos **you own**: paste a direct video
file link (MP4, WebM, MOV or M4V) and download it, or upload your own video
and save a copy in original, 720p or 480p quality.

**Live demo:** https://video-saver-tool.netlify.app _(placeholder — update after deploy)_

> ⚖️ Video Saver only works with direct file links to your own videos. It does
> **not** rip content from Facebook, TikTok, Instagram, YouTube or any other
> social-media platform — page links are rejected with a clear message.

## Features

- **Direct link download** — paste an `.mp4` / `.webm` / `.mov` / `.m4v` URL,
  preview it, see format/duration/resolution, download with progress.
- **Honest CORS fallback** — if the hosting server blocks in-browser fetches,
  the direct link opens in a new tab with save instructions instead of failing.
- **Upload your video** — drag & drop, preview with name/size/duration/
  resolution, download an exact copy.
- **Quality conversion** — re-encode uploads to 720p or 480p WebM entirely
  in the browser via canvas + MediaRecorder (Chrome/Edge; real-time).
- **Recent links history** — last 8 links in `localStorage`, copy/reuse/clear.
- **Multi-page site** — Home (tool), How It Works, Formats, FAQ, Privacy, Terms.
- **SEO-ready** — unique titles/metadata, Open Graph, FAQ structured data,
  generated `sitemap.xml` and `robots.txt`, favicon, semantic headings.
- Fully responsive, scroll-reveal animations, reduced-motion support,
  keyboard-accessible controls, mobile menu.

## Tech stack

- Next.js 15 (App Router), React 19, JavaScript
- Hand-written CSS (no Tailwind/MUI), no TypeScript
- Pure logic in `lib/video.js` with Node test-runner unit tests

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # unit tests
npm run build   # production build
```

## Limitations (by design)

- **Rights:** only download videos you own or have permission to save.
- **No social-media ripping:** Facebook/TikTok/Instagram/YouTube page links
  are intentionally unsupported.
- **CORS:** some hosts block browser fetches from other sites; the tool then
  opens the direct link for manual saving.
- **Conversion:** 720p/480p re-encoding is real-time, needs MediaRecorder
  support (Chrome/Edge), and outputs WebM.
- **Privacy:** everything runs client-side; nothing is uploaded to a server.

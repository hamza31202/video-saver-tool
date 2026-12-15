// Pure helpers for Video Saver — URL validation, format detection and
// recent-links history. Kept framework-free so they can be unit tested.

export const SUPPORTED_EXTENSIONS = ["mp4", "webm", "mov", "m4v"];

export const FORMAT_INFO = {
  mp4: { label: "MP4", mime: "video/mp4", note: "Best compatibility — plays almost everywhere." },
  webm: { label: "WebM", mime: "video/webm", note: "Small files, great for the web and Chrome/Android." },
  mov: { label: "MOV", mime: "video/quicktime", note: "Apple QuickTime format from iPhone and Mac recordings." },
  m4v: { label: "M4V", mime: "video/x-m4v", note: "Apple variant of MP4, common in iTunes libraries." },
};

// Hosts whose *pages* are not direct video files. We never rip from social
// platforms; the user is told clearly instead of the tool failing silently.
const SOCIAL_PAGE_HOSTS = [
  "facebook.com", "www.facebook.com", "fb.watch", "m.facebook.com",
  "instagram.com", "www.instagram.com",
  "tiktok.com", "www.tiktok.com", "vm.tiktok.com",
  "youtube.com", "www.youtube.com", "youtu.be", "m.youtube.com",
  "twitter.com", "www.twitter.com", "x.com", "www.x.com",
];

export function detectFormat(urlString) {
  try {
    const url = new URL(urlString);
    const path = url.pathname.toLowerCase();
    const match = path.match(/\.([a-z0-9]+)$/);
    if (!match) return null;
    const ext = match[1];
    return SUPPORTED_EXTENSIONS.includes(ext) ? ext : null;
  } catch {
    return null;
  }
}

export function filenameFromUrl(urlString, fallbackExt = "mp4") {
  try {
    const url = new URL(urlString);
    const last = decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() || "");
    if (last && /\.[a-z0-9]+$/i.test(last)) return last;
    if (last) return `${last}.${fallbackExt}`;
  } catch { /* fall through */ }
  return `my-video.${fallbackExt}`;
}

/**
 * Validate a pasted link. Returns { ok, url, format, filename } or
 * { ok: false, error } with a user-facing explanation.
 */
export function validateVideoUrl(input) {
  const value = (input || "").trim();
  if (!value) return { ok: false, error: "Paste a direct video link first." };

  let url;
  try {
    url = new URL(value);
  } catch {
    return { ok: false, error: "That does not look like a valid link. Paste the full URL, starting with https://" };
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return { ok: false, error: "Only http:// or https:// links are supported." };
  }
  if (SOCIAL_PAGE_HOSTS.includes(url.hostname.toLowerCase())) {
    return {
      ok: false,
      error:
        "That is a social-media page link, not a direct video file. Video Saver only downloads your own videos from a direct file link (ending in .mp4, .webm, .mov or .m4v) — it does not rip videos from Facebook, TikTok, Instagram or YouTube.",
    };
  }
  const format = detectFormat(value);
  if (!format) {
    return {
      ok: false,
      error:
        "This link does not end in a supported video format (.mp4, .webm, .mov or .m4v). Open your video's direct file link — for example from your own website, cloud storage share, or camera backup — and paste that instead.",
    };
  }
  return { ok: true, url: url.href, format, filename: filenameFromUrl(value, format) };
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "Unknown";
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "Unknown";
  const total = Math.round(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (m >= 60) {
    const h = Math.floor(m / 60);
    return `${h}h ${m % 60}m ${String(s).padStart(2, "0")}s`;
  }
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ---- Recent links history (pure list logic; storage lives in the UI) ----

export const HISTORY_LIMIT = 8;

export function addToHistory(history, entry, limit = HISTORY_LIMIT) {
  const clean = (Array.isArray(history) ? history : []).filter(
    (item) => item && typeof item.url === "string" && item.url !== entry.url
  );
  return [{ url: entry.url, filename: entry.filename || filenameFromUrl(entry.url), format: entry.format || detectFormat(entry.url), at: entry.at || Date.now() }, ...clean].slice(0, limit);
}

export function parseHistory(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.url === "string").slice(0, HISTORY_LIMIT);
  } catch {
    return [];
  }
}

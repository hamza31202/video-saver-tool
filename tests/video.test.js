import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateVideoUrl, detectFormat, filenameFromUrl,
  formatBytes, formatDuration, addToHistory, parseHistory, HISTORY_LIMIT,
} from "../lib/video.js";

test("accepts direct MP4/WebM/MOV/M4V links", () => {
  for (const ext of ["mp4", "webm", "mov", "m4v"]) {
    const r = validateVideoUrl(`https://example.com/videos/my-clip.${ext}`);
    assert.equal(r.ok, true, ext);
    assert.equal(r.format, ext);
    assert.equal(r.filename, `my-clip.${ext}`);
  }
});

test("accepts links with query strings and uppercase extensions", () => {
  const r = validateVideoUrl("https://cdn.example.com/Clip.MP4?token=abc123");
  assert.equal(r.ok, true);
  assert.equal(r.format, "mp4");
});

test("rejects empty and malformed input", () => {
  assert.equal(validateVideoUrl("").ok, false);
  assert.equal(validateVideoUrl("   ").ok, false);
  assert.equal(validateVideoUrl("not a url").ok, false);
  assert.equal(validateVideoUrl("ftp://example.com/a.mp4").ok, false);
});

test("rejects social-media page links with a clear message", () => {
  for (const u of [
    "https://www.facebook.com/watch?v=123",
    "https://www.instagram.com/reel/abc/",
    "https://www.tiktok.com/@user/video/123",
    "https://youtu.be/abc123",
  ]) {
    const r = validateVideoUrl(u);
    assert.equal(r.ok, false, u);
    assert.match(r.error, /does not rip/i);
  }
});

test("rejects non-video file links", () => {
  assert.equal(validateVideoUrl("https://example.com/photo.jpg").ok, false);
  assert.equal(validateVideoUrl("https://example.com/page.html").ok, false);
  assert.equal(validateVideoUrl("https://example.com/video").ok, false);
});

test("detectFormat and filenameFromUrl", () => {
  assert.equal(detectFormat("https://x.com/a/b.webm"), "webm");
  assert.equal(detectFormat("https://x.com/a/b.avi"), null);
  assert.equal(detectFormat("garbage"), null);
  assert.equal(filenameFromUrl("https://x.com/my%20video.mp4"), "my video.mp4");
  assert.equal(filenameFromUrl("https://x.com/"), "my-video.mp4");
});

test("formatBytes and formatDuration", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(1048576), "1.0 MB");
  assert.equal(formatBytes(NaN), "Unknown");
  assert.equal(formatDuration(65), "1:05");
  assert.equal(formatDuration(3725), "1h 2m 05s");
  assert.equal(formatDuration(-1), "Unknown");
});

test("history adds, dedupes, limits and parses safely", () => {
  let h = [];
  h = addToHistory(h, { url: "https://x.com/a.mp4" });
  h = addToHistory(h, { url: "https://x.com/b.webm" });
  h = addToHistory(h, { url: "https://x.com/a.mp4" }); // dupe moves to top
  assert.equal(h.length, 2);
  assert.equal(h[0].url, "https://x.com/a.mp4");
  assert.equal(h[0].filename, "a.mp4");

  let big = [];
  for (let i = 0; i < HISTORY_LIMIT + 4; i++) big = addToHistory(big, { url: `https://x.com/${i}.mp4` });
  assert.equal(big.length, HISTORY_LIMIT);

  assert.deepEqual(parseHistory("not json"), []);
  assert.deepEqual(parseHistory('{"a":1}'), []);
  assert.equal(parseHistory(JSON.stringify(h)).length, 2);
});

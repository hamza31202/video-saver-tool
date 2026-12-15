"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  validateVideoUrl, FORMAT_INFO, formatBytes, formatDuration,
  addToHistory, parseHistory,
} from "@/lib/video";

const HISTORY_KEY = "video-saver-history";

function triggerDownload(href, filename) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function VideoTool() {
  const [tab, setTab] = useState("link");

  // --- Link mode ---
  const [input, setInput] = useState("");
  const [link, setLink] = useState(null); // {url, format, filename}
  const [linkError, setLinkError] = useState("");
  const [linkMeta, setLinkMeta] = useState(null); // {duration, width, height}
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(null); // 0-100 or null
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState("");

  // --- Upload mode ---
  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [fileMeta, setFileMeta] = useState(null);
  const [quality, setQuality] = useState("original");
  const [converting, setConverting] = useState(false);
  const [convertProgress, setConvertProgress] = useState(0);
  const [convertError, setConvertError] = useState("");
  const uploadVideoRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setHistory(parseHistory(window.localStorage.getItem(HISTORY_KEY)));
  }, []);

  useEffect(() => () => { if (fileUrl) URL.revokeObjectURL(fileUrl); }, [fileUrl]);

  const saveHistory = useCallback((next) => {
    setHistory(next);
    try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  }, []);

  function checkLink(value = input) {
    const result = validateVideoUrl(value);
    setNotice("");
    if (!result.ok) {
      setLink(null);
      setLinkMeta(null);
      setLinkError(result.error);
      return;
    }
    setLinkError("");
    setLink(result);
    setLinkMeta(null);
    saveHistory(addToHistory(history, result));
  }

  async function downloadFromLink() {
    if (!link || downloading) return;
    setDownloading(true);
    setProgress(null);
    setNotice("");
    try {
      const res = await fetch(link.url);
      if (!res.ok) throw new Error(`Server replied ${res.status}`);
      const total = Number(res.headers.get("content-length")) || 0;
      const reader = res.body?.getReader();
      let blob;
      if (reader && total > 0) {
        const chunks = [];
        let received = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          setProgress(Math.min(100, Math.round((received / total) * 100)));
        }
        blob = new Blob(chunks, { type: FORMAT_INFO[link.format].mime });
      } else {
        blob = await res.blob();
      }
      const objectUrl = URL.createObjectURL(blob);
      triggerDownload(objectUrl, link.filename);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
      setNotice(`Saved ${link.filename} (${formatBytes(blob.size)}). Check your downloads folder.`);
    } catch {
      // Almost always CORS: the hosting server does not allow other sites to
      // fetch the file. Fall back to opening the direct link honestly.
      window.open(link.url, "_blank", "noopener,noreferrer");
      setNotice(
        "That server blocks in-browser downloading (CORS), so we opened the direct link in a new tab. Right-click the video there and choose “Save video as” to download the same file."
      );
    } finally {
      setDownloading(false);
      setProgress(null);
    }
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setNotice("Copy failed — your browser blocked clipboard access. You can copy the link manually.");
    }
  }

  // --- Upload handling ---
  function onFileChosen(chosen) {
    if (!chosen) return;
    if (!chosen.type.startsWith("video/")) {
      setConvertError("Please choose a video file (MP4, WebM, MOV…).");
      return;
    }
    setConvertError("");
    setFile(chosen);
    setFileMeta(null);
    setFileUrl(URL.createObjectURL(chosen));
  }

  function downloadCopy() {
    if (!file || !fileUrl) return;
    triggerDownload(fileUrl, file.name);
    setNotice(`Saved a copy of ${file.name}.`);
  }

  async function convertAndDownload() {
    const video = uploadVideoRef.current;
    if (!file || !video || converting) return;
    if (typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
      setConvertError("Quality conversion is not supported in this browser. Try Chrome or Edge, or download the original copy instead.");
      return;
    }
    const targetHeight = quality === "720" ? 720 : 480;
    const scale = Math.min(1, targetHeight / (video.videoHeight || targetHeight));
    const width = Math.max(2, Math.round((video.videoWidth * scale) / 2) * 2);
    const height = Math.max(2, Math.round((video.videoHeight * scale) / 2) * 2);

    setConverting(true);
    setConvertProgress(0);
    setConvertError("");
    try {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      const stream = canvas.captureStream(30);
      // Include audio when the browser exposes it from the video element.
      try {
        const audioStream = video.captureStream ? video.captureStream() : null;
        audioStream?.getAudioTracks().forEach((track) => stream.addTrack(track));
      } catch { /* video-only output */ }

      const mimeType = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"]
        .find((m) => MediaRecorder.isTypeSupported(m)) || "";
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType, videoBitsPerSecond: quality === "720" ? 2_500_000 : 1_200_000 } : undefined);
      const chunks = [];
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      const stopped = new Promise((resolve) => { recorder.onstop = resolve; });

      video.pause();
      video.currentTime = 0;
      await new Promise((resolve) => { video.onseeked = resolve; setTimeout(resolve, 800); });
      recorder.start(250);
      let raf;
      const draw = () => {
        ctx.drawImage(video, 0, 0, width, height);
        if (video.duration) setConvertProgress(Math.min(100, Math.round((video.currentTime / video.duration) * 100)));
        if (!video.ended && !video.paused) raf = requestAnimationFrame(draw);
      };
      await video.play();
      draw();
      await new Promise((resolve) => { video.onended = resolve; });
      cancelAnimationFrame(raf);
      recorder.stop();
      await stopped;

      const blob = new Blob(chunks, { type: "video/webm" });
      const base = file.name.replace(/\.[^.]+$/, "");
      const objectUrl = URL.createObjectURL(blob);
      triggerDownload(objectUrl, `${base}-${quality}p.webm`);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
      setNotice(`Saved ${base}-${quality}p.webm (${formatBytes(blob.size)}).`);
    } catch {
      setConvertError("Conversion failed in this browser. You can still download the original copy.");
    } finally {
      setConverting(false);
      setConvertProgress(0);
    }
  }

  return (
    <div className="tool-card" id="tool">
      <div className="tool-tabs" role="tablist" aria-label="Video source">
        <button role="tab" aria-selected={tab === "link"} className={tab === "link" ? "active" : ""} onClick={() => setTab("link")}>
          🔗 Direct video link
        </button>
        <button role="tab" aria-selected={tab === "upload"} className={tab === "upload" ? "active" : ""} onClick={() => setTab("upload")}>
          📁 Upload my video
        </button>
      </div>

      {tab === "link" && (
        <div className="tool-panel">
          <label htmlFor="video-url">Paste your direct video link</label>
          <div className="tool-row">
            <input
              id="video-url"
              type="url"
              inputMode="url"
              placeholder="https://your-site.com/videos/my-clip.mp4"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checkLink()}
            />
            <button className="btn btn-primary" onClick={() => checkLink()}>Check link</button>
          </div>
          <p className="tool-hint">
            The link must point straight to your own video file (.mp4, .webm, .mov or .m4v) —
            for example from your website or cloud storage. Social-media page links are not supported.
          </p>
          {linkError && <p className="alert alert-error" role="alert">{linkError}</p>}

          {link && (
            <div className="preview-box">
              <video
                src={link.url}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => setLinkMeta({
                  duration: e.currentTarget.duration,
                  width: e.currentTarget.videoWidth,
                  height: e.currentTarget.videoHeight,
                })}
              />
              <dl className="meta-grid">
                <div><dt>File</dt><dd>{link.filename}</dd></div>
                <div><dt>Format</dt><dd>{FORMAT_INFO[link.format].label}</dd></div>
                <div><dt>Duration</dt><dd>{linkMeta ? formatDuration(linkMeta.duration) : "Loading…"}</dd></div>
                <div><dt>Resolution</dt><dd>{linkMeta?.width ? `${linkMeta.width} × ${linkMeta.height}` : "Loading…"}</dd></div>
              </dl>
              <div className="tool-actions">
                <button className="btn btn-primary btn-lg" onClick={downloadFromLink} disabled={downloading}>
                  {downloading ? (progress !== null ? `Downloading… ${progress}%` : "Downloading…") : `⬇ Download ${FORMAT_INFO[link.format].label}`}
                </button>
                <button className="btn btn-ghost" onClick={() => copyText(link.url, "link")}>
                  {copied === "link" ? "Copied ✓" : "Copy link"}
                </button>
              </div>
              {downloading && progress !== null && (
                <div className="progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
              )}
            </div>
          )}

          {history.length > 0 && (
            <div className="history-box">
              <div className="history-head">
                <h3>Recent links</h3>
                <button className="link-btn" onClick={() => saveHistory([])}>Clear history</button>
              </div>
              <ul>
                {history.map((item) => (
                  <li key={item.url}>
                    <button className="history-item" onClick={() => { setInput(item.url); checkLink(item.url); }}>
                      <span className="history-name">{item.filename}</span>
                      <span className="history-url">{item.url}</span>
                    </button>
                    <button className="link-btn" onClick={() => copyText(item.url, item.url)}>
                      {copied === item.url ? "Copied ✓" : "Copy"}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="tool-hint">Stored only in this browser. Clearing history removes it completely.</p>
            </div>
          )}
        </div>
      )}

      {tab === "upload" && (
        <div className="tool-panel">
          <div
            className="dropzone"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); onFileChosen(e.dataTransfer.files?.[0]); }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
            aria-label="Upload your video file"
          >
            <span className="dropzone-icon" aria-hidden="true">🎬</span>
            <strong>{file ? file.name : "Drop your video here or click to choose"}</strong>
            <span>MP4, WebM, MOV and more — the file never leaves your device</span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            hidden
            onChange={(e) => onFileChosen(e.target.files?.[0])}
          />
          {convertError && <p className="alert alert-error" role="alert">{convertError}</p>}

          {file && fileUrl && (
            <div className="preview-box">
              <video
                ref={uploadVideoRef}
                src={fileUrl}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => setFileMeta({
                  duration: e.currentTarget.duration,
                  width: e.currentTarget.videoWidth,
                  height: e.currentTarget.videoHeight,
                })}
              />
              <dl className="meta-grid">
                <div><dt>File</dt><dd>{file.name}</dd></div>
                <div><dt>Size</dt><dd>{formatBytes(file.size)}</dd></div>
                <div><dt>Duration</dt><dd>{fileMeta ? formatDuration(fileMeta.duration) : "Loading…"}</dd></div>
                <div><dt>Resolution</dt><dd>{fileMeta?.width ? `${fileMeta.width} × ${fileMeta.height}` : "Loading…"}</dd></div>
              </dl>

              <fieldset className="quality-picker">
                <legend>Download quality</legend>
                {[
                  ["original", "Original", "Exact copy, same file and quality"],
                  ["720", "720p WebM", "Smaller file, still sharp for sharing"],
                  ["480", "480p WebM", "Smallest file for slow connections"],
                ].map(([value, label, note]) => (
                  <label key={value} className={quality === value ? "selected" : ""}>
                    <input type="radio" name="quality" value={value} checked={quality === value} onChange={() => setQuality(value)} />
                    <strong>{label}</strong>
                    <span>{note}</span>
                  </label>
                ))}
              </fieldset>
              <p className="tool-hint">
                720p/480p conversion runs in real time inside your browser (a 1-minute video takes
                about 1 minute) and needs Chrome/Edge-style MediaRecorder support. Keep this tab open
                while it converts.
              </p>
              <div className="tool-actions">
                <button
                  className="btn btn-primary btn-lg"
                  disabled={converting}
                  onClick={() => (quality === "original" ? downloadCopy() : convertAndDownload())}
                >
                  {converting ? `Converting… ${convertProgress}%` : quality === "original" ? "⬇ Download original copy" : `⬇ Convert & download ${quality}p`}
                </button>
              </div>
              {converting && (
                <div className="progress" aria-hidden="true"><span style={{ width: `${convertProgress}%` }} /></div>
              )}
            </div>
          )}
        </div>
      )}

      {notice && <p className="alert alert-ok" role="status">{notice}</p>}
      <p className="rights-note">
        ⚖️ Only save videos you own or have the rights to download. Video Saver does not rip
        content from Facebook, TikTok, Instagram, YouTube or other platforms.
      </p>
    </div>
  );
}

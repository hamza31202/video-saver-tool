import Link from "next/link";
import VideoTool from "@/components/VideoTool";
import Reveal from "@/components/Reveal";
import { FAQS } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <span className="eyebrow">Free · Private · No sign-up</span>
          <h1>Download <span className="grad">your own videos</span>, straight from a direct link</h1>
          <p className="lead">
            Paste a direct MP4, WebM or MOV link to your own video and save it in one click —
            or upload a video from your device and download a copy in original, 720p or 480p
            quality. Everything runs in your browser; nothing is uploaded anywhere.
          </p>
          <VideoTool />
          <div className="trust-strip" aria-label="Highlights">
            <span>🔒 Files never leave your browser</span>
            <span>⚡ No account or watermark</span>
            <span>📱 Works on phone &amp; computer</span>
            <span>🎬 MP4 · WebM · MOV · M4V</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2>Why people use Video Saver</h2>
              <p>Built for creators, students and families who keep their own videos in more than one place.</p>
            </div>
          </Reveal>
          <div className="grid grid-3">
            {[
              ["🎥", "Your own recordings", "Save a backup of videos hosted on your website, portfolio or cloud storage before links expire or hosting changes."],
              ["🗜️", "Smaller files for sharing", "Upload a big camera file and download a 720p or 480p WebM copy that sends easily over chat and email."],
              ["🛡️", "Private by design", "No uploads, no tracking, no account. Recent links live only in your browser and can be cleared any time."],
            ].map(([icon, title, text], i) => (
              <Reveal key={title} delay={i * 90}>
                <article className="card"><span className="icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2>Save a video in three steps</h2>
              <p>No software to install and no settings to learn.</p>
            </div>
          </Reveal>
          <div className="grid grid-3">
            {[
              ["Paste or upload", "Add a direct link to your video file, or drop the file from your device."],
              ["Preview & check", "Watch the preview and confirm the format, duration and resolution."],
              ["Download", "Save the original file, or a smaller 720p/480p copy for uploaded videos."],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={i * 90}>
                <article className="card"><span className="step-num">{i + 1}</span><h3>{title}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link href="/how-it-works">Read the full guide →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2>Supported formats</h2>
              <p>Direct links ending in one of these formats work with the link tool.</p>
            </div>
          </Reveal>
          <div className="grid grid-2">
            {[
              ["MP4", "The universal format. Plays on virtually every phone, TV and computer."],
              ["WebM", "Compact, web-friendly files — also the format used for 720p/480p conversions."],
              ["MOV", "Apple QuickTime files straight from iPhone and Mac screen recordings."],
              ["M4V", "Apple's MP4 variant, common in iTunes and older iPod libraries."],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={i * 70}>
                <article className="card"><h3>{title}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link href="/formats">Compare formats in detail →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid grid-2">
            <Reveal>
              <article className="card">
                <span className="icon" aria-hidden="true">⚖️</span>
                <h3>Only your own videos</h3>
                <p>
                  Video Saver is for videos you own or have permission to save. It does not rip
                  content from Facebook, TikTok, Instagram, YouTube or other platforms, and social
                  page links are rejected with a clear message.
                </p>
              </article>
            </Reveal>
            <Reveal delay={90}>
              <article className="card">
                <span className="icon" aria-hidden="true">🌐</span>
                <h3>Honest about limits</h3>
                <p>
                  If a server blocks in-browser downloads (CORS), we open the direct link so you can
                  still save the same file manually — no fake progress bars, no silent failures.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head"><h2>Common questions</h2></div>
          </Reveal>
          <div className="faq-list">
            {FAQS.slice(0, 3).map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link href="/faq">See all FAQs →</Link></p>

          <Reveal>
            <div className="cta-band">
              <h2>Ready to save your video?</h2>
              <p>Paste your direct link or upload your file — it takes less than a minute and stays completely private.</p>
              <Link href="/#tool" className="btn btn-light btn-lg">Open the tool</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

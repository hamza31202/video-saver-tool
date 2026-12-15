import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "How It Works",
  description: "How to download your own video from a direct MP4/WebM/MOV link or save a smaller 720p/480p copy of an uploaded video with Video Saver.",
};

const LINK_STEPS = [
  ["Find your direct link", "Open the place your video is hosted — your website media library, cloud storage or camera backup — and copy the link that points straight to the file. It should end in .mp4, .webm, .mov or .m4v."],
  ["Paste and check", "Paste the link into the tool and press Check link. We validate the format, load a preview and show the duration and resolution so you know it is the right video."],
  ["Download", "Press Download. The file is fetched in your browser with a progress bar and saved to your downloads folder with its original filename."],
  ["If the server blocks it", "Some hosts prevent other websites from fetching their files (CORS). In that case we open the direct link in a new tab — right-click the video and choose “Save video as” to get the identical file."],
];

const UPLOAD_STEPS = [
  ["Choose your file", "Drag your video onto the upload area or click to browse. The file is read locally — it is never sent to a server."],
  ["Check the details", "Preview the video and confirm its size, duration and resolution before deciding on quality."],
  ["Pick a quality", "Original keeps the exact file. 720p and 480p re-encode to WebM in your browser for a much smaller file that is easier to share."],
  ["Convert and save", "Conversion runs in real time while the video plays in the tab. Keep the tab open until the download starts automatically."],
];

function Steps({ title, intro, steps }) {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal><div className="section-head"><h2>{title}</h2><p>{intro}</p></div></Reveal>
        <div className="grid grid-2">
          {steps.map(([t, text], i) => (
            <Reveal key={t} delay={i * 70}>
              <article className="card"><span className="step-num">{i + 1}</span><h3>{t}</h3><p>{text}</p></article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Guide</span>
          <h1>How Video Saver works</h1>
          <p>Two ways to save your own videos — from a direct file link, or from a file on your device. Both run entirely in your browser.</p>
        </div>
      </section>

      <Steps title="Option 1 — Direct video link" intro="Best for videos hosted on your own website, portfolio or cloud storage." steps={LINK_STEPS} />
      <Steps title="Option 2 — Upload your video" intro="Best for camera files you want to copy or shrink before sharing." steps={UPLOAD_STEPS} />

      <section className="section">
        <div className="wrap">
          <div className="grid grid-3">
            {[
              ["🔒", "Nothing is uploaded", "Link downloads go from the hosting server straight to your browser. Uploaded files and conversions never leave your device."],
              ["🕘", "Recent links", "The last few links you checked are remembered in your browser only, so re-downloading a backup is one click. Clear them any time."],
              ["⚖️", "Rights first", "Only save videos you own or have permission to download. Social-media page links are rejected — this tool does not rip platform content."],
            ].map(([icon, t, text], i) => (
              <Reveal key={t} delay={i * 80}>
                <article className="card"><span className="icon" aria-hidden="true">{icon}</span><h3>{t}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="cta-band">
              <h2>Try it with your video</h2>
              <p>Paste a direct link or upload a file and save your copy in under a minute.</p>
              <Link href="/#tool" className="btn btn-light btn-lg">Open the tool</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

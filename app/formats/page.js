import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Supported Formats",
  description: "MP4, WebM, MOV and M4V direct links supported by Video Saver, plus 720p and 480p WebM quality conversion for uploaded videos.",
};

const ROWS = [
  ["MP4 (.mp4)", "Direct link + upload", "Best compatibility — plays on almost every phone, TV and computer. The safest choice for backups."],
  ["WebM (.webm)", "Direct link + upload + conversion output", "Small files with great quality. Ideal for websites and sharing; plays natively in Chrome, Edge, Firefox and Android."],
  ["MOV (.mov)", "Direct link + upload", "Apple QuickTime format from iPhone recordings and Mac screen captures. Plays best on Apple devices and modern browsers."],
  ["M4V (.m4v)", "Direct link + upload", "Apple's MP4 variant from iTunes libraries. Behaves like MP4 on most modern players."],
];

export default function FormatsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Formats &amp; quality</span>
          <h1>Supported video formats</h1>
          <p>Video Saver accepts direct links to MP4, WebM, MOV and M4V files, and can re-encode uploaded videos to smaller 720p or 480p WebM copies.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <table className="format-table">
              <thead><tr><th>Format</th><th>How it works here</th><th>Good to know</th></tr></thead>
              <tbody>
                {ROWS.map(([f, how, note]) => (
                  <tr key={f}><td><strong>{f}</strong></td><td>{how}</td><td>{note}</td></tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal><div className="section-head"><h2>Quality options for uploads</h2><p>Choose based on where the copy is going.</p></div></Reveal>
          <div className="grid grid-3">
            {[
              ["Original", "An exact copy of your file — same format, same quality, same size. Best for backups and archives."],
              ["720p WebM", "HD quality at a fraction of the size. Sharp on phones and laptops, easy to send over chat or email."],
              ["480p WebM", "The smallest option. Great for slow connections, long recordings and quick previews."],
            ].map(([t, text], i) => (
              <Reveal key={t} delay={i * 80}>
                <article className="card"><h3>{t}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose">
          <Reveal>
            <h2>What about other formats?</h2>
            <p>
              Formats such as AVI, MKV or WMV are not accepted as direct links because browsers
              cannot reliably preview or save them. If your own video is in one of those formats,
              convert it to MP4 first with your usual editor, host the MP4, and use its direct link here.
            </p>
            <h2>Why WebM for converted copies?</h2>
            <p>
              Browsers can record WebM natively without extra software, which keeps conversion fully
              private and free. WebM files play in Chrome, Edge, Firefox and on Android; for maximum
              compatibility with older devices, keep the original MP4 copy as well.
            </p>
          </Reveal>
          <Reveal>
            <div className="cta-band">
              <h2>Save your video now</h2>
              <p>Paste a direct link or upload your file — original quality or a smaller copy.</p>
              <Link href="/#tool" className="btn btn-light btn-lg">Open the tool</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
